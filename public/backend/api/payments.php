<?php
/**
 * Malawi Produce - PayChangu Payment Integration
 * Docs: https://developer.paychangu.com
 */
require_once __DIR__ . '/../config.php';
$action = $_GET['action'] ?? '';
switch ($action) {
    case 'initiate': handleInitiatePayment(); break;
    case 'verify': handleVerifyPayment(); break;
    case 'callback': handlePaymentCallback(); break;
    default: jsonResponse(['error' => 'Not found'], 404);
}

function handleInitiatePayment() {
    $authUser = requireAuth(['buyer','admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();
    $orderUuid = $data['order_uuid'] ?? '';
    if (!$orderUuid) jsonResponse(['error' => 'Order UUID required'], 400);
    $stmt = $db->prepare("SELECT o.*, buyer.email as buyer_email, buyer.first_name as buyer_name, buyer.phone as buyer_phone FROM orders o JOIN users buyer ON o.buyer_id = buyer.id WHERE o.uuid = ? AND o.buyer_id = ?");
    $stmt->execute([$orderUuid, $authUser['user_id']]);
    $order = $stmt->fetch();
    if (!$order) jsonResponse(['error' => 'Order not found'], 404);
    if ($order['payment_status'] === 'paid') jsonResponse(['error' => 'Order already paid'], 400);

    $txRef = 'MWP-' . time() . '-' . strtoupper(substr(uniqid(), -6));

    $paychanguPayload = [
        'amount' => number_format($order['total'], 2, '.', ''),
        'currency' => $order['currency'] ?: 'MWK',
        'email' => $order['buyer_email'],
        'first_name' => $order['buyer_name'],
        'last_name' => '',
        'callback_url' => BACKEND_URL . '/api/payments.php?action=callback',
        'return_url' => PLATFORM_URL . '/buyer/orders/' . $orderUuid . '?payment=success',
        'tx_ref' => $txRef,
        'customization' => [
            'title' => 'Malawi Produce',
            'description' => 'Payment for order ' . $order['order_number']
        ]
    ];

    $ch = curl_init(PAYCHANGU_BASE_URL . '/payment');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($paychanguPayload),
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Accept: application/json',
            'Authorization: Bearer ' . PAYCHANGU_SECRET_KEY
        ]
    ]);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $result = json_decode($response, true);

    if ($httpCode >= 200 && $httpCode < 300 && !empty($result['data']['checkout_url'])) {
        $db->prepare("UPDATE orders SET paychangu_tx_ref = ?, payment_method = 'paychangu' WHERE uuid = ?")
            ->execute([$txRef, $orderUuid]);
        $db->prepare("INSERT INTO transactions (uuid,order_id,type,amount,currency,from_user_id,status,payment_provider,provider_reference,description) VALUES (?,?,?,?,?,?,?,?,?,?)")
            ->execute([generateUUID(),$order['id'],'payment',$order['total'],$order['currency'],$authUser['user_id'],'pending','paychangu',$txRef,'Payment for order '.$order['order_number']]);
        jsonResponse(['success' => true, 'checkout_url' => $result['data']['checkout_url'], 'tx_ref' => $txRef]);
    } else {
        jsonResponse(['error' => 'Payment initiation failed', 'details' => $result], 500);
    }
}

function handleVerifyPayment() {
    $txRef = $_GET['tx_ref'] ?? '';
    if (!$txRef) jsonResponse(['error' => 'Transaction reference required'], 400);
    $ch = curl_init(PAYCHANGU_BASE_URL . "/verify-payment/$txRef");
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ['Accept: application/json', 'Authorization: Bearer ' . PAYCHANGU_SECRET_KEY]
    ]);
    $response = curl_exec($ch);
    curl_close($ch);
    $result = json_decode($response, true);
    $db = Database::getInstance()->getConnection();
    if (!empty($result['data']['status']) && $result['data']['status'] === 'successful') {
        $db->prepare("UPDATE orders SET payment_status = 'paid', status = 'paid', paid_at = NOW() WHERE paychangu_tx_ref = ?")
            ->execute([$txRef]);
        $db->prepare("UPDATE transactions SET status = 'completed' WHERE provider_reference = ?")
            ->execute([$txRef]);
        jsonResponse(['success' => true, 'message' => 'Payment verified', 'data' => $result['data']]);
    } else {
        jsonResponse(['success' => false, 'message' => 'Payment not successful', 'data' => $result]);
    }
}

function handlePaymentCallback() {
    $data = json_decode(file_get_contents('php://input'), true);
    $txRef = $data['tx_ref'] ?? $_GET['tx_ref'] ?? '';
    if (!$txRef) { http_response_code(400); exit(); }
    $ch = curl_init(PAYCHANGU_BASE_URL . "/verify-payment/$txRef");
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ['Accept: application/json', 'Authorization: Bearer ' . PAYCHANGU_SECRET_KEY]
    ]);
    $response = curl_exec($ch);
    curl_close($ch);
    $result = json_decode($response, true);
    $db = Database::getInstance()->getConnection();
    if (!empty($result['data']['status']) && $result['data']['status'] === 'successful') {
        $db->prepare("UPDATE orders SET payment_status = 'paid', status = 'paid', paid_at = NOW() WHERE paychangu_tx_ref = ?")->execute([$txRef]);
        $db->prepare("UPDATE transactions SET status = 'completed' WHERE provider_reference = ?")->execute([$txRef]);
    }
    http_response_code(200);
    echo json_encode(['status' => 'ok']);
}
