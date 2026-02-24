<?php
/**
 * Malawi Produce - Authentication API
 * Endpoints: register, login, profile, update-profile
 */
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$path = $_GET['action'] ?? '';

switch ($path) {
    case 'register':
        if ($method !== 'POST') jsonResponse(['error' => 'Method not allowed'], 405);
        handleRegister();
        break;
    case 'login':
        if ($method !== 'POST') jsonResponse(['error' => 'Method not allowed'], 405);
        handleLogin();
        break;
    case 'profile':
        if ($method === 'GET') handleGetProfile();
        elseif ($method === 'PUT') handleUpdateProfile();
        else jsonResponse(['error' => 'Method not allowed'], 405);
        break;
    default:
        jsonResponse(['error' => 'Not found'], 404);
}

function handleRegister() {
    $data = json_decode(file_get_contents('php://input'), true);

    $required = ['first_name', 'last_name', 'email', 'password', 'role'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }

    if (!in_array($data['role'], ['buyer', 'seller'])) {
        jsonResponse(['error' => 'Invalid role. Must be buyer or seller'], 400);
    }

    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        jsonResponse(['error' => 'Invalid email address'], 400);
    }

    if (strlen($data['password']) < 8) {
        jsonResponse(['error' => 'Password must be at least 8 characters'], 400);
    }

    $db = Database::getInstance()->getConnection();

    // Check existing email
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$data['email']]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Email already registered'], 409);
    }

    $uuid = generateUUID();
    $passwordHash = password_hash($data['password'], PASSWORD_BCRYPT, ['cost' => 12]);

    $stmt = $db->prepare("
        INSERT INTO users (uuid, first_name, last_name, email, phone, password_hash, role, company_name, business_type, city, district)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $uuid,
        sanitizeInput($data['first_name']),
        sanitizeInput($data['last_name']),
        $data['email'],
        sanitizeInput($data['phone'] ?? ''),
        $passwordHash,
        $data['role'],
        sanitizeInput($data['company_name'] ?? ''),
        sanitizeInput($data['business_type'] ?? 'individual'),
        sanitizeInput($data['city'] ?? ''),
        sanitizeInput($data['district'] ?? '')
    ]);

    $userId = $db->lastInsertId();

    $token = generateJWT([
        'user_id' => $userId,
        'uuid' => $uuid,
        'email' => $data['email'],
        'role' => $data['role'],
        'name' => $data['first_name'] . ' ' . $data['last_name']
    ]);

    jsonResponse([
        'success' => true,
        'message' => 'Registration successful',
        'token' => $token,
        'user' => [
            'id' => $userId,
            'uuid' => $uuid,
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'email' => $data['email'],
            'role' => $data['role']
        ]
    ], 201);
}

function handleLogin() {
    $data = json_decode(file_get_contents('php://input'), true);

    if (empty($data['email']) || empty($data['password'])) {
        jsonResponse(['error' => 'Email and password are required'], 400);
    }

    $db = Database::getInstance()->getConnection();

    $stmt = $db->prepare("SELECT * FROM users WHERE email = ? AND is_active = 1");
    $stmt->execute([$data['email']]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($data['password'], $user['password_hash'])) {
        jsonResponse(['error' => 'Invalid email or password'], 401);
    }

    // Update last login
    $stmt = $db->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);

    $token = generateJWT([
        'user_id' => $user['id'],
        'uuid' => $user['uuid'],
        'email' => $user['email'],
        'role' => $user['role'],
        'name' => $user['first_name'] . ' ' . $user['last_name']
    ]);

    jsonResponse([
        'success' => true,
        'token' => $token,
        'user' => [
            'id' => $user['id'],
            'uuid' => $user['uuid'],
            'first_name' => $user['first_name'],
            'last_name' => $user['last_name'],
            'email' => $user['email'],
            'role' => $user['role'],
            'company_name' => $user['company_name'],
            'is_verified' => (bool)$user['is_verified'],
            'avatar_url' => $user['avatar_url']
        ]
    ]);
}

function handleGetProfile() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();

    $stmt = $db->prepare("SELECT id, uuid, first_name, last_name, email, phone, role, company_name, company_reg_number, business_type, address_line1, address_line2, city, district, country, avatar_url, bio, is_verified, created_at FROM users WHERE id = ?");
    $stmt->execute([$authUser['user_id']]);
    $user = $stmt->fetch();

    if (!$user) jsonResponse(['error' => 'User not found'], 404);

    jsonResponse(['success' => true, 'user' => $user]);
}

function handleUpdateProfile() {
    $authUser = requireAuth();
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();

    $allowed = ['first_name', 'last_name', 'phone', 'company_name', 'company_reg_number', 'business_type', 'address_line1', 'address_line2', 'city', 'district', 'bio'];
    $updates = [];
    $values = [];

    foreach ($allowed as $field) {
        if (isset($data[$field])) {
            $updates[] = "$field = ?";
            $values[] = sanitizeInput($data[$field]);
        }
    }

    if (empty($updates)) jsonResponse(['error' => 'No fields to update'], 400);

    $values[] = $authUser['user_id'];
    $sql = "UPDATE users SET " . implode(', ', $updates) . " WHERE id = ?";
    $stmt = $db->prepare($sql);
    $stmt->execute($values);

    jsonResponse(['success' => true, 'message' => 'Profile updated successfully']);
}
