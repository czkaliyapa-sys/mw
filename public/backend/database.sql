-- Malawi Produce Marketplace Database Schema
-- Run this SQL on your MySQL server at sparkle-pro.co.uk

CREATE DATABASE IF NOT EXISTS mwproduce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mwproduce;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','seller','buyer') NOT NULL DEFAULT 'buyer',
    company_name VARCHAR(255),
    company_reg_number VARCHAR(100),
    business_type ENUM('individual','company','cooperative','exporter') DEFAULT 'individual',
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    district VARCHAR(100),
    country VARCHAR(100) DEFAULT 'Malawi',
    avatar_url VARCHAR(500),
    bio TEXT,
    is_verified TINYINT(1) DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    email_verified_at DATETIME,
    last_login DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_role (role),
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB;

-- ============================================
-- CATEGORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(100),
    parent_id INT DEFAULT NULL,
    sort_order INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- PRODUCTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    seller_id INT NOT NULL,
    category_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    short_description VARCHAR(500),
    price DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MWK',
    unit ENUM('kg','ton','bag_50kg','bag_90kg','bale','crate','bunch','piece','litre') NOT NULL DEFAULT 'kg',
    minimum_order DECIMAL(12,2) DEFAULT 1,
    quantity_available DECIMAL(12,2) NOT NULL,
    quality_grade ENUM('grade_a','grade_b','grade_c','premium','organic','standard') DEFAULT 'standard',
    harvest_date DATE,
    expiry_date DATE,
    origin_district VARCHAR(100),
    origin_region VARCHAR(100),
    is_organic TINYINT(1) DEFAULT 0,
    is_certified TINYINT(1) DEFAULT 0,
    certification_details VARCHAR(500),
    allows_offers TINYINT(1) DEFAULT 1,
    minimum_offer_price DECIMAL(12,2),
    shipping_available TINYINT(1) DEFAULT 1,
    shipping_cost DECIMAL(12,2) DEFAULT 0,
    shipping_details TEXT,
    status ENUM('draft','pending','active','sold','expired','rejected') DEFAULT 'pending',
    views_count INT DEFAULT 0,
    featured TINYINT(1) DEFAULT 0,
    rejection_reason TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT,
    INDEX idx_status (status),
    INDEX idx_seller (seller_id),
    INDEX idx_category (category_id),
    INDEX idx_featured (featured),
    FULLTEXT idx_search (title, description, short_description)
) ENGINE=InnoDB;

-- ============================================
-- PRODUCT IMAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS product_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary TINYINT(1) DEFAULT 0,
    sort_order INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- OFFERS / BIDS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS offers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    product_id INT NOT NULL,
    buyer_id INT NOT NULL,
    seller_id INT NOT NULL,
    offer_price DECIMAL(12,2) NOT NULL,
    quantity DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MWK',
    message TEXT,
    status ENUM('pending','accepted','rejected','countered','expired','withdrawn') DEFAULT 'pending',
    counter_price DECIMAL(12,2),
    counter_message TEXT,
    expires_at DATETIME,
    responded_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_product (product_id),
    INDEX idx_buyer (buyer_id),
    INDEX idx_seller (seller_id),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    order_number VARCHAR(20) NOT NULL UNIQUE,
    buyer_id INT NOT NULL,
    seller_id INT NOT NULL,
    subtotal DECIMAL(12,2) NOT NULL,
    shipping_cost DECIMAL(12,2) DEFAULT 0,
    platform_fee DECIMAL(12,2) NOT NULL,
    platform_fee_percent DECIMAL(4,2) DEFAULT 2.50,
    total DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MWK',
    status ENUM('pending','paid','processing','shipped','delivered','completed','cancelled','disputed','refunded') DEFAULT 'pending',
    payment_status ENUM('pending','paid','failed','refunded') DEFAULT 'pending',
    payment_method VARCHAR(50),
    payment_reference VARCHAR(255),
    paychangu_tx_ref VARCHAR(255),
    shipping_address TEXT,
    shipping_method VARCHAR(100),
    tracking_number VARCHAR(100),
    notes TEXT,
    buyer_confirmed TINYINT(1) DEFAULT 0,
    seller_confirmed TINYINT(1) DEFAULT 0,
    paid_at DATETIME,
    shipped_at DATETIME,
    delivered_at DATETIME,
    completed_at DATETIME,
    cancelled_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_buyer (buyer_id),
    INDEX idx_seller (seller_id),
    INDEX idx_status (status),
    INDEX idx_order_number (order_number)
) ENGINE=InnoDB;

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity DECIMAL(12,2) NOT NULL,
    unit_price DECIMAL(12,2) NOT NULL,
    total_price DECIMAL(12,2) NOT NULL,
    offer_id INT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TRANSACTIONS / PAYOUTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uuid VARCHAR(36) NOT NULL UNIQUE,
    order_id INT NOT NULL,
    type ENUM('payment','payout','refund','fee') NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MWK',
    from_user_id INT,
    to_user_id INT,
    status ENUM('pending','completed','failed','reversed') DEFAULT 'pending',
    payment_provider VARCHAR(50) DEFAULT 'paychangu',
    provider_reference VARCHAR(255),
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (from_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (to_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- REVIEWS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    reviewer_id INT NOT NULL,
    reviewed_user_id INT NOT NULL,
    rating TINYINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    is_verified_purchase TINYINT(1) DEFAULT 1,
    status ENUM('pending','approved','rejected') DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewed_user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_review (order_id, reviewer_id)
) ENGINE=InnoDB;

-- ============================================
-- MESSAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    product_id INT,
    offer_id INT,
    subject VARCHAR(255),
    body TEXT NOT NULL,
    is_read TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
    FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE SET NULL,
    INDEX idx_receiver (receiver_id),
    INDEX idx_sender (sender_id)
) ENGINE=InnoDB;

-- ============================================
-- WATCHLIST / FAVORITES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS watchlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_watch (user_id, product_id)
) ENGINE=InnoDB;

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    link VARCHAR(500),
    is_read TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_read (is_read)
) ENGINE=InnoDB;

-- ============================================
-- PLATFORM SETTINGS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS platform_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT,
    setting_type VARCHAR(20) DEFAULT 'string',
    description VARCHAR(255),
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- REPORT / DISPUTES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reporter_id INT NOT NULL,
    reported_user_id INT,
    product_id INT,
    order_id INT,
    type ENUM('product','user','order','other') NOT NULL,
    reason VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('open','investigating','resolved','dismissed') DEFAULT 'open',
    admin_notes TEXT,
    resolved_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reported_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- SEED DEFAULT CATEGORIES
-- ============================================
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
('Maize', 'maize', 'White and yellow maize, maize flour, and corn products', 'wheat', 1),
('Soybeans', 'soybeans', 'Raw soybeans, soybean meal, and soy products', 'bean', 2),
('Groundnuts', 'groundnuts', 'Raw groundnuts, peanuts, and groundnut products', 'nut', 3),
('Rice', 'rice', 'Paddy rice, milled rice, and rice products', 'grain', 4),
('Tobacco', 'tobacco', 'Burley tobacco, flue-cured tobacco leaves', 'leaf', 5),
('Tea', 'tea', 'Green tea, black tea, and tea products', 'coffee', 6),
('Sugar', 'sugar', 'Raw sugar, refined sugar, and molasses', 'candy', 7),
('Cotton', 'cotton', 'Raw cotton, cotton lint, and cotton seed', 'shirt', 8),
('Pulses & Beans', 'pulses-beans', 'Pigeon peas, chickpeas, cowpeas, and beans', 'salad', 9),
('Cassava', 'cassava', 'Fresh cassava, dried cassava, and cassava flour', 'carrot', 10),
('Sweet Potatoes', 'sweet-potatoes', 'Orange and white-fleshed sweet potatoes', 'potato', 11),
('Fruits', 'fruits', 'Mangoes, bananas, papaya, and seasonal fruits', 'apple', 12),
('Vegetables', 'vegetables', 'Tomatoes, onions, cabbages, and fresh vegetables', 'salad', 13),
('Spices & Herbs', 'spices-herbs', 'Chili peppers, ginger, turmeric, and herbs', 'flame', 14),
('Animal Feed', 'animal-feed', 'Bran, cake, and mixed animal feed products', 'beef', 15),
('Other Products', 'other-products', 'Other agricultural raw materials', 'package', 16);

-- ============================================
-- SEED DEFAULT PLATFORM SETTINGS
-- ============================================
INSERT INTO platform_settings (setting_key, setting_value, setting_type, description) VALUES
('platform_fee_percent', '2.50', 'decimal', 'Platform commission percentage per sale'),
('min_platform_fee', '500', 'decimal', 'Minimum platform fee in MWK'),
('max_platform_fee', '500000', 'decimal', 'Maximum platform fee in MWK'),
('currency', 'MWK', 'string', 'Default platform currency'),
('allow_offers', '1', 'boolean', 'Allow buyers to make offers on products'),
('auto_approve_products', '0', 'boolean', 'Auto-approve new product listings'),
('paychangu_mode', 'test', 'string', 'PayChangu payment mode (test/live)'),
('maintenance_mode', '0', 'boolean', 'Enable maintenance mode'),
('contact_email', 'info@malawiproduce.com', 'string', 'Platform contact email'),
('contact_phone', '+265999000000', 'string', 'Platform contact phone');

-- ============================================
-- SEED DEFAULT ADMIN USER
-- ============================================
INSERT INTO users (uuid, first_name, last_name, email, phone, password_hash, role, is_verified, is_active, email_verified_at)
VALUES (
    UUID(),
    'Admin',
    'Malawi Produce',
    'admin@malawiproduce.com',
    '+265999000000',
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password: password
    'admin',
    1,
    1,
    NOW()
);
