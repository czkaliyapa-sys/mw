<?php
/**
 * Database Connection Test
 * URL: https://sparkle-pro.co.uk/mwproduce/test-connection.php
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Database Configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'mwproduce');
define('DB_USER', 'mwuser');
define('DB_PASS', 'MWproduce26');

$response = [
    'timestamp' => date('Y-m-d H:i:s'),
    'tests' => []
];

// Test 1: PHP Version
$response['tests']['php_version'] = [
    'status' => 'pass',
    'value' => phpversion()
];

// Test 2: Database Connection
try {
    $dsn = "mysql:host=" . DB_HOST . ";charset=utf8mb4";
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
    $response['tests']['db_connection'] = [
        'status' => 'pass',
        'message' => 'Connected to MySQL server'
    ];
    
    // Test 3: Database Exists
    try {
        $pdo->exec("USE " . DB_NAME);
        $response['tests']['database_exists'] = [
            'status' => 'pass',
            'message' => 'Database "' . DB_NAME . '" exists'
        ];
        
        // Test 4: Users Table
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
        $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        $response['tests']['users_table'] = [
            'status' => 'pass',
            'message' => "Users table exists with {$count} users"
        ];
        
        // Test 5: Get a sample user (first user)
        $stmt = $pdo->query("SELECT id, uuid, email, role, first_name, last_name, is_active FROM users LIMIT 1");
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user) {
            $response['tests']['sample_user'] = [
                'status' => 'pass',
                'data' => $user
            ];
        } else {
            $response['tests']['sample_user'] = [
                'status' => 'warning',
                'message' => 'No users found in database'
            ];
        }
        
    } catch (PDOException $e) {
        $response['tests']['database_exists'] = [
            'status' => 'fail',
            'error' => 'Database does not exist or cannot be accessed',
            'details' => $e->getMessage()
        ];
    }
    
} catch (PDOException $e) {
    $response['tests']['db_connection'] = [
        'status' => 'fail',
        'error' => 'Cannot connect to MySQL',
        'details' => $e->getMessage()
    ];
}

// Test 6: Check if config.php exists
$configPath = __DIR__ . '/config.php';
$response['tests']['config_file'] = [
    'status' => file_exists($configPath) ? 'pass' : 'fail',
    'message' => file_exists($configPath) ? 'config.php found' : 'config.php not found',
    'path' => $configPath
];

// Test 7: Check if auth.php exists
$authPath = __DIR__ . '/api/auth.php';
$response['tests']['auth_api'] = [
    'status' => file_exists($authPath) ? 'pass' : 'fail',
    'message' => file_exists($authPath) ? 'auth.php found' : 'auth.php not found',
    'path' => $authPath
];

echo json_encode($response, JSON_PRETTY_PRINT);
