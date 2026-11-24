-- SIMOBILE UAS
-- Database: hybrid_160424205

-- 1. Categories
CREATE TABLE categories (
    id VARCHAR(10) PRIMARY KEY,
    name VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- 2. Products
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    url VARCHAR(1000) NOT NULL,
    net VARCHAR(50) NOT NULL,
    description TEXT,
    category VARCHAR(10) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    buyPrice INT NOT NULL,
    sellPrice INT NOT NULL,

    FOREIGN KEY (category)
        REFERENCES categories(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- 3. Transactions
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATETIME NOT NULL,
    total INT NOT NULL
) ENGINE=InnoDB AUTO_INCREMENT=1001
  DEFAULT CHARSET=utf8mb4;


-- 4. Transaction Items
CREATE TABLE transaction_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id INT NOT NULL,
    productId VARCHAR(20) NOT NULL,
    name VARCHAR(150) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    net VARCHAR(50) NOT NULL,
    buyPrice INT NOT NULL,
    sellPrice INT NOT NULL,
    profit INT NOT NULL,
    qty INT NOT NULL,
    subtotal INT NOT NULL,

    FOREIGN KEY (transaction_id)
        REFERENCES transactions(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;