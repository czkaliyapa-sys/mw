<?php
/**
 * Password Reset Utility
 * URL: https://sparkle-pro.co.uk/mwproduce/reset-password.php
 * 
 * Usage: Add ?email=admin@malawiproduce.com&newpass=YourNewPassword
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/config.php';

// Get parameters
$email = $_GET['email'] ?? '';
$newPassword = $_GET['newpass'] ?? '';

if (empty($email) || empty($newPassword)) {
    echo json_encode([
        'error' => 'Missing parameters',
        'usage' => 'Add ?email=USER_EMAIL&newpass=NEW_PASSWORD to the URL',
        'example' => 'reset-password.php?email=admin@malawiproduce.com&newpass=Admin123456'
    ], JSON_PRETTY_PRINT);
    exit;
}

if (strlen($newPassword) < 8) {
    echo json_encode([
        'error' => 'Password must be at least 8 characters'
    ], JSON_PRETTY_PRINT);
    exit;
}

try {
    $db = Database::getInstance()->getConnection();
    
    // Check if user exists
    $stmt = $db->prepare("SELECT id, email, first_name, last_name, role FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        echo json_encode([
            'error' => 'User not found',
            'email' => $email
        ], JSON_PRETTY_PRINT);
        exit;
    }
    
    // Hash new password
    $passwordHash = password_hash($newPassword, PASSWORD_BCRYPT, ['cost' => 12]);
    
    // Update password
    $stmt = $db->prepare("UPDATE users SET password_hash = ?, updated_at = NOW() WHERE email = ?");
    $stmt->execute([$passwordHash, $email]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Password updated successfully',
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'name' => $user['first_name'] . ' ' . $user['last_name'],
            'role' => $user['role']
        ],
        'new_password' => $newPassword,
        'note' => 'You can now login with this email and password. DELETE THIS FILE after use for security!'
    ], JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    echo json_encode([
        'error' => 'Database error',
        'details' => $e->getMessage()
    ], JSON_PRETTY_PRINT);
}
