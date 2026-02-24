<?php
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

switch ($action) {
    case 'create': handleCreateOrder(); break;
    case 'list': handleListOrders(); break;
    case 'get': handleGetOrder(); break;
    case 'update-status': handleUpdateOrderStatus(); break;
    default: jsonResponse(['error' => 'Not found'], 404);
}

function handleCreateOrder() {
    $authUser = requireAuth(['buyer','admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    if (empty($data['items'])) jsonResponse(['error' => 'Items required'], 400);
    $db->beginTransaction();
    try {
        foreach ($data['items'] as $item) {
            $pStmt = $db->prepare("SELECT * FROM products WHERE id = ? AND status = 'active'");
            $pStmt->execute([$item['product_id']]);
            $product = $pStmt->fetch();
            if (!$product) throw new Exception("Product not found");
            $sellerId = $product['seller_id'];
            $unitPrice = isset($item['offer_price']) ? floatval($item['offer_price']) : floatval($product['price']);
            $totalPrice = $unitPrice * floatval($item['quantity']);
            $shippingCost = floatval($product['shipping_cost'] ?? 0);
            $feeStmt = $db->prepare("SELECT setting_value FROM platform_settings WHERE setting_key = 'platform_fee_percent'");
            $feeStmt->execute();
            $feePercent = floatval($feeStmt->fetchColumn() ?: PLATFORM_FEE_PERCENT);
            $platformFee = round($totalPrice * ($feePercent / 100), 2);
            $orderTotal = $totalPrice + $shippingCost;
            $orderNumber = generateOrderNumber();
            $orderUuid = generateUUID();
            $oStmt = $db->prepare("INSERT INTO orders (uuid,order_number,buyer_id,seller_id,subtotal,shipping_cost,platform_fee,platform_fee_percent,total,currency,shipping_address,notes) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
            $oStmt->execute([$orderUuid,$orderNumber,$authUser['user_id'],$sellerId,$totalPrice,$shippingCost,$platformFee,$feePercent,$orderTotal,$product['currency'] ?? 'MWK',sanitizeInput($data['shipping_address'] ?? ''),sanitizeInput($data['notes'] ?? '')]);
            $orderId = $db->lastInsertId();
            $db->prepare("INSERT INTO order_items (order_id,product_id,quantity,unit_price,total_price,offer_id) VALUES (?,?,?,?,?,?)")->execute([$orderId,$item['product_id'],$item['quantity'],$unitPrice,$totalPrice,$item['offer_id'] ?? null]);
            $db->prepare("UPDATE products SET quantity_available = quantity_available - ? WHERE id = ?")->execute([$item['quantity'],$item['product_id']]);
        }
        $db->commit();
        jsonResponse(['success' => true, 'order' => ['uuid' => $orderUuid, 'order_number' => $orderNumber, 'total' => $orderTotal]], 201);
    } catch (Exception $e) {
        $db->rollBack();
        jsonResponse(['error' => $e->getMessage()], 400);
    }
}

function handleListOrders() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = 20;
    $offset = ($page - 1) * $limit;
    if ($authUser['role'] === 'admin') { $where = "1=1"; $params = []; }
    elseif ($authUser['role'] === 'seller') { $where = "o.seller_id = ?"; $params = [$authUser['user_id']]; }
    else { $where = "o.buyer_id = ?"; $params = [$authUser['user_id']]; }
    $params[] = $limit; $params[] = $offset;
    $stmt = $db->prepare("SELECT o.*, buyer.first_name as buyer_name, seller.first_name as seller_name FROM orders o JOIN users buyer ON o.buyer_id = buyer.id JOIN users seller ON o.seller_id = seller.id WHERE $where ORDER BY o.created_at DESC LIMIT ? OFFSET ?");
    $stmt->execute($params);
    jsonResponse(['success' => true, 'orders' => $stmt->fetchAll()]);
}

function handleGetOrder() {
    $authUser = requireAuth();
    $db = Database::getInstance()->getConnection();
    $uuid = $_GET['uuid'] ?? '';
    $stmt = $db->prepare("SELECT o.*, buyer.first_name as buyer_first_name, buyer.last_name as buyer_last_name, seller.first_name as seller_first_name, seller.last_name as seller_last_name FROM orders o JOIN users buyer ON o.buyer_id = buyer.id JOIN users seller ON o.seller_id = seller.id WHERE o.uuid = ?");
    $stmt->execute([$uuid]);
    $order = $stmt->fetch();
    if (!$order) jsonResponse(['error' => 'Order not found'], 404);
    $items = $db->prepare("SELECT oi.*, p.title, p.unit FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?");
    $items->execute([$order['id']]);
    $order['items'] = $items->fetchAll();
    jsonResponse(['success' => true, 'order' => $order]);
}

function handleUpdateOrderStatus() {
    $authUser = requireAuth(['seller','admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $uuid = $_GET['uuid'] ?? '';
    $newStatus = $data['status'] ?? '';
    $db->prepare("UPDATE orders SET status = ? WHERE uuid = ?")->execute([$newStatus, $uuid]);
    jsonResponse(['success' => true, 'message' => 'Order updated']);
}
