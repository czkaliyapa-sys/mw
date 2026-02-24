<?php
require_once __DIR__ . '/../config.php';
$action = $_GET['action'] ?? '';
switch ($action) {
    case 'send': handleSend(); break;
    case 'inbox': handleInbox(); break;
    case 'conversation': handleConversation(); break;
    case 'notifications': handleNotifications(); break;
    case 'mark-read': handleMarkRead(); break;
    default: jsonResponse(['error' => 'Not found'], 404);
}

function handleSend() {
    $authUser = requireAuth();
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    if (empty($data['receiver_id']) || empty($data['body'])) jsonResponse(['error' => 'Receiver and message required'], 400);
    $db->prepare("INSERT INTO messages (sender_id,receiver_id,product_id,offer_id,subject,body) VALUES (?,?,?,?,?,?)")
        ->execute([$authUser['user_id'],$data['receiver_id'],$data['product_id'] ?? null,$data['offer_id'] ?? null,sanitizeInput($data['subject'] ?? ''),sanitizeInput($data['body'])]);
    jsonResponse(['success' => true, 'message' => 'Message sent'], 201);
}

function handleInbox() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $stmt = $db->prepare("SELECT m.*, u.first_name as sender_name, u.avatar_url as sender_avatar FROM messages m JOIN users u ON m.sender_id = u.id WHERE m.receiver_id = ? ORDER BY m.created_at DESC LIMIT 50");
    $stmt->execute([$authUser['user_id']]);
    jsonResponse(['success' => true, 'messages' => $stmt->fetchAll()]);
}

function handleConversation() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $otherId = $_GET['user_id'] ?? '';
    $stmt = $db->prepare("SELECT m.*, u.first_name as sender_name FROM messages m JOIN users u ON m.sender_id = u.id WHERE (m.sender_id = ? AND m.receiver_id = ?) OR (m.sender_id = ? AND m.receiver_id = ?) ORDER BY m.created_at ASC");
    $stmt->execute([$authUser['user_id'],$otherId,$otherId,$authUser['user_id']]);
    $db->prepare("UPDATE messages SET is_read = 1 WHERE sender_id = ? AND receiver_id = ?")->execute([$otherId,$authUser['user_id']]);
    jsonResponse(['success' => true, 'messages' => $stmt->fetchAll()]);
}

function handleNotifications() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $stmt = $db->prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 30");
    $stmt->execute([$authUser['user_id']]);
    $unread = $db->prepare("SELECT COUNT(*) FROM notifications WHERE user_id = ? AND is_read = 0");
    $unread->execute([$authUser['user_id']]);
    jsonResponse(['success' => true, 'notifications' => $stmt->fetchAll(), 'unread_count' => intval($unread->fetchColumn())]);
}

function handleMarkRead() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $data = json_decode(file_get_contents('php://input'), true);
    if (!empty($data['notification_id'])) {
        $db->prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?")->execute([$data['notification_id'],$authUser['user_id']]);
    } else {
        $db->prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?")->execute([$authUser['user_id']]);
    }
    jsonResponse(['success' => true]);
}
