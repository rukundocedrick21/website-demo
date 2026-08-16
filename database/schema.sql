-- ============================================================
-- Cedric E-Shopping Database
-- Import this whole file in phpMyAdmin (Import tab) on a
-- FRESH/EMPTY database, or just run it in the SQL tab.
-- Tables are created BEFORE any data is inserted, so you will
-- NOT get the "table doesn't exist" error this time.
-- ============================================================

CREATE DATABASE IF NOT EXISTS cedric_eshop;
USE cedric_eshop;

-- ------------------------------------------------------------
-- 1. USERS  (Admin / Seller / Customer all live in one table,
--    told apart by the "role" column)
-- ------------------------------------------------------------
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin','seller','customer') NOT NULL DEFAULT 'customer',
    location VARCHAR(150) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 2. PRODUCTS  (created BEFORE we insert into it)
-- ------------------------------------------------------------
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255) DEFAULT 'default.jpg',
    location VARCHAR(150) DEFAULT NULL,
    stock INT NOT NULL DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 3. ORDERS  (data entered by customers when they buy)
-- ------------------------------------------------------------
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 4. COMMENTS  (customers commenting on product quality)
-- ------------------------------------------------------------
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    customer_id INT NOT NULL,
    comment TEXT NOT NULL,
    rating TINYINT NOT NULL DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 5. SEED DATA  (inserted AFTER the tables above already exist)
-- ------------------------------------------------------------

-- Admin account -> login with: admin@eshop.com / admin123
-- Seller account -> login with: seller@eshop.com / seller123
-- Customer account -> login with: customer@eshop.com / customer123
-- (passwords below are bcrypt hashes of the plain text passwords above)
INSERT INTO users (full_name, email, password, role, location) VALUES
('Cedric Admin', 'admin@eshop.com', '$2b$10$GfJx2G/L9SWxwZJhuEnRTun3/V1cV7w0FrBZWydbnspc7j2B9ytVS', 'admin', 'Kigali'),
('Jean Seller', 'seller@eshop.com', '$2b$10$e58l4pfjlrMeBCPBbmotBOMp0tJ4N8.EA0eBUdfCrJK1l.sn1amrq', 'seller', 'Kigali'),
('Alice Customer', 'customer@eshop.com', '$2b$10$k1VT09HkPuWnripK/DO1yeAeKpJ5hYqUr1EyVAYfqrNl0URylfVae', 'customer', 'Huye');

-- Sample products across categories (seller_id = 2, the seller above)
INSERT INTO products (seller_id, name, category, description, price, image, location, stock) VALUES
(2, 'Official Baseball', 'Baseball', 'Regulation leather baseball, great for training and matches.', 8000.00, 'baseball1.jpg', 'Kigali', 25),
(2, 'Baseball Bat - Wooden', 'Baseball', 'Solid maple wood baseball bat, 32 inch.', 25000.00, 'baseball2.jpg', 'Kigali', 15),
(2, 'Baseball Glove', 'Baseball', 'Genuine leather fielding glove, right-hand throw.', 18000.00, 'baseball3.jpg', 'Kigali', 12),
(2, 'Cotton Ankle Socks (3-pack)', 'Socks', 'Breathable cotton ankle socks, pack of 3 pairs.', 3500.00, 'socks1.jpg', 'Kigali', 60),
(2, 'Sports Crew Socks', 'Socks', 'Cushioned sports socks for running and gym.', 4000.00, 'socks2.jpg', 'Kigali', 50),
(2, 'iPhone 14 Pro', 'iPhones', '128GB, Space Black, excellent battery health.', 950000.00, 'iphone1.jpg', 'Kigali', 5),
(2, 'iPhone 13', 'iPhones', '128GB, Midnight, very clean condition.', 650000.00, 'iphone2.jpg', 'Kigali', 8),
(2, 'iPhone SE (2022)', 'iPhones', '64GB, compact and fast, great starter iPhone.', 420000.00, 'iphone3.jpg', 'Kigali', 10),
(2, 'Classic Cotton T-Shirt', 'T-Shirts', '100% cotton, unisex, available in multiple colors.', 6000.00, 'tshirt1.jpg', 'Kigali', 40),
(2, 'Graphic Print T-Shirt', 'T-Shirts', 'Trendy graphic print, soft breathable fabric.', 7500.00, 'tshirt2.jpg', 'Kigali', 30),
(2, 'Slim Fit Chino Pants', 'Pants', 'Comfortable slim-fit chinos for everyday wear.', 15000.00, 'pants1.jpg', 'Kigali', 20),
(2, 'Denim Jeans', 'Pants', 'Classic blue denim jeans, straight fit.', 18000.00, 'pants2.jpg', 'Kigali', 22),
(2, 'Running Shoes', 'Shoes', 'Lightweight running shoes with cushioned sole.', 32000.00, 'shoes1.jpg', 'Kigali', 18),
(2, 'Leather Sneakers', 'Shoes', 'Casual leather sneakers, everyday comfort.', 28000.00, 'shoes2.jpg', 'Kigali', 15),
(2, 'Digital Sport Watch', 'Watches', 'Water-resistant digital watch with stopwatch.', 12000.00, 'watch1.jpg', 'Kigali', 25);
