<?php
require_once __DIR__ . '/../config.php';
$action = $_GET['action'] ?? '';
switch ($action) {
    case 'dashboard': handleDashboard(); break;
    case 'users': handleUsers(); break;
    case 'products': handleAdminProducts(); break;
    case 'approve-product': handleApproveProduct(); break;
    case 'reject-product': handleRejectProduct(); break;
    case 'settings': handleSettings(); break;
    case 'update-settings': handleUpdateSettings(); break;
    case 'reports': handleReports(); break;
    case 'revenue': handleRevenue(); break;
    default: jsonResponse(['error' => 'Not found'], 404);
}

function handleDashboard() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $stats = [];
    $stats['total_users'] = $db->query("SELECT COUNT(*) FROM users")->fetchColumn();
    $stats['total_sellers'] = $db->query("SELECT COUNT(*) FROM users WHERE role='seller'")->fetchColumn();
    $stats['total_buyers'] = $db->query("SELECT COUNT(*) FROM users WHERE role='buyer'")->fetchColumn();
    $stats['total_products'] = $db->query("SELECT COUNT(*) FROM products WHERE status='active'")->fetchColumn();
    $stats['pending_products'] = $db->query("SELECT COUNT(*) FROM products WHERE status='pending'")->fetchColumn();
    $stats['total_orders'] = $db->query("SELECT COUNT(*) FROM orders")->fetchColumn();
    $stats['total_revenue'] = $db->query("SELECT COALESCE(SUM(total),0) FROM orders WHERE payment_status='paid'")->fetchColumn();
    $stats['platform_earnings'] = $db->query("SELECT COALESCE(SUM(platform_fee),0) FROM orders WHERE payment_status='paid'")->fetchColumn();
    $stats['pending_orders'] = $db->query("SELECT COUNT(*) FROM orders WHERE status='pending'")->fetchColumn();
    $stats['open_reports'] = $db->query("SELECT COUNT(*) FROM reports WHERE status='open'")->fetchColumn();
    // Recent orders
    $recent = $db->query("SELECT o.*, buyer.first_name as buyer_name, seller.first_name as seller_name FROM orders o JOIN users buyer ON o.buyer_id = buyer.id JOIN users seller ON o.seller_id = seller.id ORDER BY o.created_at DESC LIMIT 10")->fetchAll();
    $stats['recent_orders'] = $recent;
    // Monthly revenue
    $monthly = $db->query("SELECT DATE_FORMAT(created_at, '%Y-%m') as month, SUM(total) as revenue, SUM(platform_fee) as fees, COUNT(*) as orders FROM orders WHERE payment_status='paid' GROUP BY month ORDER BY month DESC LIMIT 12")->fetchAll();
    $stats['monthly_revenue'] = $monthly;
    jsonResponse(['success' => true, 'stats' => $stats]);
}

function handleUsers() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $role = $_GET['role'] ?? '';
    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = 20; $offset = ($page - 1) * $limit;
    $where = "1=1"; $params = [];
    if ($role) { $where .= " AND role = ?"; $params[] = $role; }
    $search = $_GET['search'] ?? '';
    if ($search) { $where .= " AND (first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR company_name LIKE ?)"; $s = "%$search%"; $params = array_merge($params, [$s,$s,$s,$s]); }
    $params[] = $limit; $params[] = $offset;
    $stmt = $db->prepare("SELECT id,uuid,first_name,last_name,email,phone,role,company_name,business_type,is_verified,is_active,created_at,last_login FROM users WHERE $where ORDER BY created_at DESC LIMIT ? OFFSET ?");
    $stmt->execute($params);
    $countParams = array_slice($params, 0, -2);
    $countStmt = $db->prepare("SELECT COUNT(*) FROM users WHERE $where");
    $countStmt->execute($countParams);
    jsonResponse(['success' => true, 'users' => $stmt->fetchAll(), 'total' => intval($countStmt->fetchColumn())]);
}

function handleAdminProducts() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $status = $_GET['status'] ?? 'pending';
    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = 20; $offset = ($page - 1) * $limit;
    $stmt = $db->prepare("SELECT p.*, c.name as category_name, u.first_name as seller_name, u.company_name as seller_company, (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image FROM products p JOIN categories c ON p.category_id = c.id JOIN users u ON p.seller_id = u.id WHERE p.status = ? ORDER BY p.created_at DESC LIMIT ? OFFSET ?");
    $stmt->execute([$status, $limit, $offset]);
    jsonResponse(['success' => true, 'products' => $stmt->fetchAll()]);
}

function handleApproveProduct() {
    $authUser = requireAuth(['admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $uuid = $data['uuid'] ?? '';
    $db->prepare("UPDATE products SET status = 'active' WHERE uuid = ?")->execute([$uuid]);
    $product = $db->prepare("SELECT seller_id, title FROM products WHERE uuid = ?");
    $product->execute([$uuid]);
    $p = $product->fetch();
    if ($p) {
        $db->prepare("INSERT INTO notifications (user_id,type,title,message) VALUES (?,?,?,?)")
            ->execute([$p['seller_id'],'product_approved','Product Approved',"Your listing \"{$p['title']}\" has been approved and is now live"]);
    }
    jsonResponse(['success' => true, 'message' => 'Product approved']);
}

function handleRejectProduct() {
    $authUser = requireAuth(['admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $uuid = $data['uuid'] ?? '';
    $reason = sanitizeInput($data['reason'] ?? 'Does not meet listing requirements');
    $db->prepare("UPDATE products SET status = 'rejected', rejection_reason = ? WHERE uuid = ?")->execute([$reason, $uuid]);
    $product = $db->prepare("SELECT seller_id, title FROM products WHERE uuid = ?");
    $product->execute([$uuid]);
    $p = $product->fetch();
    if ($p) {
        $db->prepare("INSERT INTO notifications (user_id,type,title,message) VALUES (?,?,?,?)")
            ->execute([$p['seller_id'],'product_rejected','Product Rejected',"Your listing \"{$p['title']}\" was rejected: $reason"]);
    }
    jsonResponse(['success' => true, 'message' => 'Product rejected']);
}

function handleSettings() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $stmt = $db->query("SELECT * FROM platform_settings ORDER BY setting_key");
    jsonResponse(['success' => true, 'settings' => $stmt->fetchAll()]);
}

function handleUpdateSettings() {
    $authUser = requireAuth(['admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    foreach ($data as $key => $value) {
        $db->prepare("UPDATE platform_settings SET setting_value = ? WHERE setting_key = ?")->execute([sanitizeInput($value), sanitizeInput($key)]);
    }
    jsonResponse(['success' => true, 'message' => 'Settings updated']);
}

function handleReports() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $stmt = $db->query("SELECT r.*, u.first_name as reporter_name, u.email as reporter_email FROM reports r JOIN users u ON r.reporter_id = u.id ORDER BY r.created_at DESC");
    jsonResponse(['success' => true, 'reports' => $stmt->fetchAll()]);
}

function handleRevenue() {
    $authUser = requireAuth(['admin']);
    $db = Database::getInstance()->getConnection();
    $period = $_GET['period'] ?? 'monthly';
    $format = $period === 'daily' ? '%Y-%m-%d' : '%Y-%m';
    $stmt = $db->prepare("SELECT DATE_FORMAT(paid_at, ?) as period, SUM(total) as revenue, SUM(platform_fee) as platform_earnings, COUNT(*) as order_count FROM orders WHERE payment_status = 'paid' GROUP BY period ORDER BY period DESC LIMIT 30");
    $stmt->execute([$format]);
    jsonResponse(['success' => true, 'revenue' => $stmt->fetchAll()]);
}
