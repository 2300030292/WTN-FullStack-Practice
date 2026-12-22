CREATE DATABASE IF NOT EXISTS agri_marketplace;
USE agri_marketplace;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'FARMER', 'CUSTOMER') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farmers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    farm_name VARCHAR(150),
    location VARCHAR(150),
    phone VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE,
    description VARCHAR(255)
);

CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT NOT NULL,
    category_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    unit VARCHAR(20) DEFAULT 'kg',
    price_per_unit DECIMAL(10, 2) NOT NULL,
    is_organic BOOLEAN DEFAULT FALSE,
    status ENUM('AVAILABLE', 'OUT_OF_STOCK', 'INACTIVE') DEFAULT 'AVAILABLE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES farmers(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE inventory (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL UNIQUE,
    available_qty DECIMAL(10, 2) NOT NULL DEFAULT 0,
    reserved_qty DECIMAL(10, 2) NOT NULL DEFAULT 0,
    low_stock_threshold DECIMAL(10, 2) NOT NULL DEFAULT 10,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_user_id BIGINT NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'PAID', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED') DEFAULT 'PENDING',
    shipping_address VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_user_id) REFERENCES users(id)
);

CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    farmer_id BIGINT NOT NULL,
    quantity DECIMAL(10, 2) NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (farmer_id) REFERENCES farmers(id)
);

CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    payment_ref VARCHAR(100) NOT NULL UNIQUE,
    amount DECIMAL(12, 2) NOT NULL,
    method ENUM('UPI', 'CARD', 'NET_BANKING', 'COD') NOT NULL,
    status ENUM('INITIATED', 'SUCCESS', 'FAILED', 'REFUNDED') DEFAULT 'INITIATED',
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    order_number VARCHAR(50),
    channel ENUM('EMAIL', 'SMS', 'IN_APP') DEFAULT 'IN_APP',
    message VARCHAR(500) NOT NULL,
    status ENUM('SENT', 'PENDING', 'FAILED') DEFAULT 'SENT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories (name, description) VALUES
('Rice', 'Sona Masoori, Basmati, Organic & Brown Rice'),
('Wheat', 'Whole wheat grains and flour'),
('Vegetables', 'Fresh farm vegetables'),
('Fruits', 'Seasonal organic fruits'),
('Pulses', 'Lentils, gram, and dals');

INSERT INTO users (username, email, password_hash, role) VALUES
('admin', 'admin@agrimarket.com', '$2a$10$REPLACE_WITH_BCRYPT_HASH', 'ADMIN'),
('ramesh_farmer', 'ramesh@agrimarket.com', '$2a$10$REPLACE_WITH_BCRYPT_HASH', 'FARMER'),
('metro_retailer', 'retailer@agrimarket.com', '$2a$10$REPLACE_WITH_BCRYPT_HASH', 'CUSTOMER');

INSERT INTO farmers (user_id, full_name, farm_name, location, phone) VALUES
(2, 'Ramesh Naidu', 'Green Valley Farms', 'Guntur, Andhra Pradesh', '9876543210');

INSERT INTO products (farmer_id, category_id, name, description, unit, price_per_unit, is_organic, status) VALUES
(1, 1, 'Organic Sona Masoori Rice', 'Pesticide-free freshly harvested rice', 'kg', 65.00, TRUE, 'AVAILABLE');

INSERT INTO inventory (product_id, available_qty, reserved_qty, low_stock_threshold) VALUES
(1, 100.00, 0.00, 20.00);
