<?php
require_once __DIR__ . '/../config.php';
$action = $_GET['action'] ?? '';
switch ($action) {
    case 'create': handleCreateOffer(); break;
    case 'list': handleListOffers(); break;
    case 'respond': handleRespondOffer(); break;
    case 'my-offers': handleMyOffers(); break;
    default: jsonResponse(['error' => 'Not found'], 404);
}

function handleCreateOffer() {
    $authUser = requireAuth(['buyer']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $required = ['product_id','offer_price','quantity'];
    foreach ($required as $f) { if (empty($data[$f])) jsonResponse(['error' => "$f required"], 400); }
    $pStmt = $db->prepare("SELECT * FROM products WHERE id = ? AND status = 'active' AND allows_offers = 1");
    $pStmt->execute([$data['product_id']]);
    $product = $pStmt->fetch();
    if (!$product) jsonResponse(['error' => 'Product not found or does not accept offers'], 404);
    if ($product['minimum_offer_price'] > 0 && $data['offer_price'] < $product['minimum_offer_price']) {
        jsonResponse(['error' => 'Offer below minimum accepted price'], 400);
    }
    $uuid = generateUUID();
    $db->prepare("INSERT INTO offers (uuid,product_id,buyer_id,seller_id,offer_price,quantity,currency,message,expires_at) VALUES (?,?,?,?,?,?,?,?,DATE_ADD(NOW(), INTERVAL 48 HOUR))")
        ->execute([$uuid,$data['product_id'],$authUser['user_id'],$product['seller_id'],floatval($data['offer_price']),floatval($data['quantity']),$product['currency'] ?? 'MWK',sanitizeInput($data['message'] ?? '')]);
    $db->prepare("INSERT INTO notifications (user_id,type,title,message,link) VALUES (?,?,?,?,?)")
        ->execute([$product['seller_id'],'new_offer','New Offer Received',"New offer of ".number_format($data['offer_price'],2)." MWK on {$product['title']}","/seller/offers"]);
    jsonResponse(['success' => true, 'offer_uuid' => $uuid], 201);
}

function handleListOffers() {
    $authUser = requireAuth(['seller','admin']);
    $db = Database::getInstance()->getConnection();
    $productId = $_GET['product_id'] ?? '';
    $where = $authUser['role'] === 'admin' ? "1=1" : "o.seller_id = ?";
    $params = $authUser['role'] === 'admin' ? [] : [$authUser['user_id']];
    if ($productId) { $where .= " AND o.product_id = ?"; $params[] = $productId; }
    $stmt = $db->prepare("SELECT o.*, p.title as product_title, p.price as product_price, b.first_name as buyer_name, b.company_name as buyer_company FROM offers o JOIN products p ON o.product_id = p.id JOIN users b ON o.buyer_id = b.id WHERE $where ORDER BY o.created_at DESC");
    $stmt->execute($params);
    jsonResponse(['success' => true, 'offers' => $stmt->fetchAll()]);
}

function handleRespondOffer() {
    $authUser = requireAuth(['seller','admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $uuid = $_GET['uuid'] ?? '';
    $response = $data['response'] ?? '';
    if (!in_array($response, ['accepted','rejected','countered'])) jsonResponse(['error' => 'Invalid response'], 400);
    $stmt = $db->prepare("SELECT * FROM offers WHERE uuid = ? AND seller_id = ?");
    $stmt->execute([$uuid, $authUser['user_id']]);
    $offer = $stmt->fetch();
    if (!$offer) jsonResponse(['error' => 'Offer not found'], 404);
    $updates = "status = ?, responded_at = NOW()";
    $params = [$response];
    if ($response === 'countered' && isset($data['counter_price'])) {
        $updates .= ", counter_price = ?, counter_message = ?";
        $params[] = floatval($data['counter_price']);
        $params[] = sanitizeInput($data['counter_message'] ?? '');
    }
    $params[] = $uuid;
    $db->prepare("UPDATE offers SET $updates WHERE uuid = ?")->execute($params);
    $db->prepare("INSERT INTO notifications (user_id,type,title,message,link) VALUES (?,?,?,?,?)")
        ->execute([$offer['buyer_id'],'offer_response',"Offer $response","Your offer has been $response","/buyer/offers"]);
    jsonResponse(['success' => true, 'message' => "Offer $response"]);
}

function handleMyOffers() {
    $authUser = requireAuth(['buyer']);
    $db = Database::getInstance()->getConnection();
    $stmt = $db->prepare("SELECT o.*, p.title as product_title, p.price as product_price, s.first_name as seller_name, s.company_name as seller_company, (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as product_image FROM offers o JOIN products p ON o.product_id = p.id JOIN users s ON o.seller_id = s.id WHERE o.buyer_id = ? ORDER BY o.created_at DESC");
    $stmt->execute([$authUser['user_id']]);
    jsonResponse(['success' => true, 'offers' => $stmt->fetchAll()]);
}
