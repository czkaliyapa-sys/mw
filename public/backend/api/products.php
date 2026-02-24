<?php
/**
 * Malawi Produce - Products API
 */
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? 'list';

switch ($action) {
    case 'list':
        handleListProducts();
        break;
    case 'get':
        handleGetProduct();
        break;
    case 'create':
        if ($method !== 'POST') jsonResponse(['error' => 'Method not allowed'], 405);
        handleCreateProduct();
        break;
    case 'update':
        if ($method !== 'PUT') jsonResponse(['error' => 'Method not allowed'], 405);
        handleUpdateProduct();
        break;
    case 'delete':
        if ($method !== 'DELETE') jsonResponse(['error' => 'Method not allowed'], 405);
        handleDeleteProduct();
        break;
    case 'my-listings':
        handleMyListings();
        break;
    case 'featured':
        handleFeaturedProducts();
        break;
    case 'categories':
        handleCategories();
        break;
    case 'search':
        handleSearch();
        break;
    default:
        jsonResponse(['error' => 'Not found'], 404);
}

function handleListProducts() {
    $db = Database::getInstance()->getConnection();

    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = min(50, max(1, intval($_GET['limit'] ?? 20)));
    $offset = ($page - 1) * $limit;
    $category = $_GET['category'] ?? '';
    $sort = $_GET['sort'] ?? 'newest';
    $minPrice = $_GET['min_price'] ?? '';
    $maxPrice = $_GET['max_price'] ?? '';
    $district = $_GET['district'] ?? '';
    $quality = $_GET['quality'] ?? '';

    $where = ["p.status = 'active'"];
    $params = [];

    if ($category) {
        $where[] = "c.slug = ?";
        $params[] = $category;
    }
    if ($minPrice !== '') {
        $where[] = "p.price >= ?";
        $params[] = floatval($minPrice);
    }
    if ($maxPrice !== '') {
        $where[] = "p.price <= ?";
        $params[] = floatval($maxPrice);
    }
    if ($district) {
        $where[] = "p.origin_district = ?";
        $params[] = $district;
    }
    if ($quality) {
        $where[] = "p.quality_grade = ?";
        $params[] = $quality;
    }

    $orderBy = match($sort) {
        'price_low' => 'p.price ASC',
        'price_high' => 'p.price DESC',
        'popular' => 'p.views_count DESC',
        'oldest' => 'p.created_at ASC',
        default => 'p.created_at DESC'
    };

    $whereClause = implode(' AND ', $where);

    // Get total count
    $countStmt = $db->prepare("SELECT COUNT(*) FROM products p JOIN categories c ON p.category_id = c.id WHERE $whereClause");
    $countStmt->execute($params);
    $total = $countStmt->fetchColumn();

    // Get products
    $sql = "
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               u.first_name as seller_first_name, u.last_name as seller_last_name,
               u.company_name as seller_company, u.is_verified as seller_verified,
               u.avatar_url as seller_avatar,
               (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image,
               (SELECT AVG(r.rating) FROM reviews r WHERE r.reviewed_user_id = p.seller_id) as seller_rating,
               (SELECT COUNT(*) FROM offers o WHERE o.product_id = p.id AND o.status = 'pending') as offer_count
        FROM products p
        JOIN categories c ON p.category_id = c.id
        JOIN users u ON p.seller_id = u.id
        WHERE $whereClause
        ORDER BY p.featured DESC, $orderBy
        LIMIT ? OFFSET ?
    ";

    $params[] = $limit;
    $params[] = $offset;
    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $products = $stmt->fetchAll();

    jsonResponse([
        'success' => true,
        'products' => $products,
        'pagination' => [
            'total' => intval($total),
            'page' => $page,
            'limit' => $limit,
            'total_pages' => ceil($total / $limit)
        ]
    ]);
}

function handleGetProduct() {
    $db = Database::getInstance()->getConnection();
    $uuid = $_GET['uuid'] ?? '';

    if (!$uuid) jsonResponse(['error' => 'Product UUID required'], 400);

    // Increment view count
    $db->prepare("UPDATE products SET views_count = views_count + 1 WHERE uuid = ?")->execute([$uuid]);

    $stmt = $db->prepare("
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               u.uuid as seller_uuid, u.first_name as seller_first_name, u.last_name as seller_last_name,
               u.company_name as seller_company, u.is_verified as seller_verified,
               u.avatar_url as seller_avatar, u.city as seller_city, u.district as seller_district,
               u.bio as seller_bio, u.created_at as seller_joined,
               (SELECT AVG(r.rating) FROM reviews r WHERE r.reviewed_user_id = p.seller_id) as seller_rating,
               (SELECT COUNT(*) FROM reviews r WHERE r.reviewed_user_id = p.seller_id) as seller_review_count,
               (SELECT COUNT(*) FROM products WHERE seller_id = p.seller_id AND status = 'active') as seller_product_count
        FROM products p
        JOIN categories c ON p.category_id = c.id
        JOIN users u ON p.seller_id = u.id
        WHERE p.uuid = ?
    ");
    $stmt->execute([$uuid]);
    $product = $stmt->fetch();

    if (!$product) jsonResponse(['error' => 'Product not found'], 404);

    // Get images
    $imgStmt = $db->prepare("SELECT * FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, sort_order ASC");
    $imgStmt->execute([$product['id']]);
    $product['images'] = $imgStmt->fetchAll();

    // Get recent offers count
    $offerStmt = $db->prepare("SELECT COUNT(*) FROM offers WHERE product_id = ? AND status IN ('pending', 'accepted')");
    $offerStmt->execute([$product['id']]);
    $product['active_offers'] = intval($offerStmt->fetchColumn());

    // Get reviews for seller
    $reviewStmt = $db->prepare("
        SELECT r.*, u.first_name, u.last_name, u.avatar_url
        FROM reviews r JOIN users u ON r.reviewer_id = u.id
        WHERE r.reviewed_user_id = ?
        ORDER BY r.created_at DESC LIMIT 5
    ");
    $reviewStmt->execute([$product['seller_id']]);
    $product['seller_reviews'] = $reviewStmt->fetchAll();

    jsonResponse(['success' => true, 'product' => $product]);
}

function handleCreateProduct() {
    $authUser = requireAuth(['seller', 'admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();

    $required = ['title', 'description', 'price', 'category_id', 'quantity_available', 'unit'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            jsonResponse(['error' => "Field '$field' is required"], 400);
        }
    }

    $uuid = generateUUID();
    $slug = strtolower(preg_replace('/[^a-z0-9]+/i', '-', $data['title'])) . '-' . substr($uuid, 0, 8);

    $stmt = $db->prepare("
        INSERT INTO products (uuid, seller_id, category_id, title, slug, description, short_description,
            price, currency, unit, minimum_order, quantity_available, quality_grade, harvest_date,
            origin_district, origin_region, is_organic, allows_offers, minimum_offer_price,
            shipping_available, shipping_cost, shipping_details, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $status = ($authUser['role'] === 'admin') ? 'active' : 'pending';

    $stmt->execute([
        $uuid,
        $authUser['user_id'],
        intval($data['category_id']),
        sanitizeInput($data['title']),
        $slug,
        sanitizeInput($data['description']),
        sanitizeInput($data['short_description'] ?? ''),
        floatval($data['price']),
        $data['currency'] ?? 'MWK',
        $data['unit'],
        floatval($data['minimum_order'] ?? 1),
        floatval($data['quantity_available']),
        $data['quality_grade'] ?? 'standard',
        $data['harvest_date'] ?? null,
        sanitizeInput($data['origin_district'] ?? ''),
        sanitizeInput($data['origin_region'] ?? ''),
        intval($data['is_organic'] ?? 0),
        intval($data['allows_offers'] ?? 1),
        floatval($data['minimum_offer_price'] ?? 0),
        intval($data['shipping_available'] ?? 1),
        floatval($data['shipping_cost'] ?? 0),
        sanitizeInput($data['shipping_details'] ?? ''),
        $status
    ]);

    $productId = $db->lastInsertId();

    // Handle images
    if (!empty($data['images'])) {
        $imgStmt = $db->prepare("INSERT INTO product_images (product_id, image_url, is_primary, sort_order) VALUES (?, ?, ?, ?)");
        foreach ($data['images'] as $i => $imageUrl) {
            $imgStmt->execute([$productId, $imageUrl, $i === 0 ? 1 : 0, $i]);
        }
    }

    jsonResponse([
        'success' => true,
        'message' => 'Product created successfully',
        'product' => ['id' => $productId, 'uuid' => $uuid, 'slug' => $slug, 'status' => $status]
    ], 201);
}

function handleUpdateProduct() {
    $authUser = requireAuth(['seller', 'admin']);
    $data = json_decode(file_get_contents('php://input'), true);
    $db = Database::getInstance()->getConnection();

    $uuid = $_GET['uuid'] ?? '';
    if (!$uuid) jsonResponse(['error' => 'Product UUID required'], 400);

    $stmt = $db->prepare("SELECT * FROM products WHERE uuid = ?");
    $stmt->execute([$uuid]);
    $product = $stmt->fetch();

    if (!$product) jsonResponse(['error' => 'Product not found'], 404);
    if ($authUser['role'] !== 'admin' && $product['seller_id'] != $authUser['user_id']) {
        jsonResponse(['error' => 'Forbidden'], 403);
    }

    $allowed = ['title', 'description', 'short_description', 'price', 'unit', 'minimum_order',
        'quantity_available', 'quality_grade', 'harvest_date', 'origin_district', 'origin_region',
        'is_organic', 'allows_offers', 'minimum_offer_price', 'shipping_available', 'shipping_cost', 'shipping_details'];

    if ($authUser['role'] === 'admin') {
        $allowed = array_merge($allowed, ['status', 'featured', 'rejection_reason']);
    }

    $updates = [];
    $values = [];
    foreach ($allowed as $field) {
        if (isset($data[$field])) {
            $updates[] = "$field = ?";
            $values[] = is_string($data[$field]) ? sanitizeInput($data[$field]) : $data[$field];
        }
    }

    if (empty($updates)) jsonResponse(['error' => 'No fields to update'], 400);

    $values[] = $uuid;
    $sql = "UPDATE products SET " . implode(', ', $updates) . " WHERE uuid = ?";
    $db->prepare($sql)->execute($values);

    jsonResponse(['success' => true, 'message' => 'Product updated successfully']);
}

function handleDeleteProduct() {
    $authUser = requireAuth(['seller', 'admin']);
    $db = Database::getInstance()->getConnection();

    $uuid = $_GET['uuid'] ?? '';
    if (!$uuid) jsonResponse(['error' => 'Product UUID required'], 400);

    $stmt = $db->prepare("SELECT * FROM products WHERE uuid = ?");
    $stmt->execute([$uuid]);
    $product = $stmt->fetch();

    if (!$product) jsonResponse(['error' => 'Product not found'], 404);
    if ($authUser['role'] !== 'admin' && $product['seller_id'] != $authUser['user_id']) {
        jsonResponse(['error' => 'Forbidden'], 403);
    }

    $db->prepare("DELETE FROM products WHERE uuid = ?")->execute([$uuid]);
    jsonResponse(['success' => true, 'message' => 'Product deleted successfully']);
}

function handleMyListings() {
    $authUser = requireAuth(['seller', 'admin']);
    $db = Database::getInstance()->getConnection();

    $status = $_GET['status'] ?? '';
    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = 20;
    $offset = ($page - 1) * $limit;

    $where = "p.seller_id = ?";
    $params = [$authUser['user_id']];

    if ($status) {
        $where .= " AND p.status = ?";
        $params[] = $status;
    }

    $stmt = $db->prepare("
        SELECT p.*, c.name as category_name,
               (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image,
               (SELECT COUNT(*) FROM offers WHERE product_id = p.id AND status = 'pending') as pending_offers,
               (SELECT COUNT(*) FROM order_items WHERE product_id = p.id) as total_sold
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE $where
        ORDER BY p.created_at DESC
        LIMIT ? OFFSET ?
    ");
    $params[] = $limit;
    $params[] = $offset;
    $stmt->execute($params);

    jsonResponse(['success' => true, 'products' => $stmt->fetchAll()]);
}

function handleFeaturedProducts() {
    $db = Database::getInstance()->getConnection();

    $stmt = $db->prepare("
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               u.first_name as seller_first_name, u.last_name as seller_last_name,
               u.company_name as seller_company, u.is_verified as seller_verified,
               (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image
        FROM products p
        JOIN categories c ON p.category_id = c.id
        JOIN users u ON p.seller_id = u.id
        WHERE p.status = 'active' AND p.featured = 1
        ORDER BY p.updated_at DESC
        LIMIT 12
    ");
    $stmt->execute();

    jsonResponse(['success' => true, 'products' => $stmt->fetchAll()]);
}

function handleCategories() {
    $db = Database::getInstance()->getConnection();

    $stmt = $db->prepare("
        SELECT c.*, (SELECT COUNT(*) FROM products WHERE category_id = c.id AND status = 'active') as product_count
        FROM categories c
        WHERE c.is_active = 1
        ORDER BY c.sort_order ASC
    ");
    $stmt->execute();

    jsonResponse(['success' => true, 'categories' => $stmt->fetchAll()]);
}

function handleSearch() {
    $db = Database::getInstance()->getConnection();
    $query = $_GET['q'] ?? '';

    if (strlen($query) < 2) jsonResponse(['error' => 'Search query too short'], 400);

    $page = max(1, intval($_GET['page'] ?? 1));
    $limit = 20;
    $offset = ($page - 1) * $limit;

    $stmt = $db->prepare("
        SELECT p.*, c.name as category_name, c.slug as category_slug,
               u.first_name as seller_first_name, u.last_name as seller_last_name,
               u.company_name as seller_company,
               (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image,
               MATCH(p.title, p.description, p.short_description) AGAINST(? IN NATURAL LANGUAGE MODE) as relevance
        FROM products p
        JOIN categories c ON p.category_id = c.id
        JOIN users u ON p.seller_id = u.id
        WHERE p.status = 'active' AND MATCH(p.title, p.description, p.short_description) AGAINST(? IN NATURAL LANGUAGE MODE)
        ORDER BY relevance DESC
        LIMIT ? OFFSET ?
    ");
    $stmt->execute([$query, $query, $limit, $offset]);

    jsonResponse(['success' => true, 'products' => $stmt->fetchAll(), 'query' => $query]);
}
