-- Medical Tourism (الشبكة الطبية) Tables

CREATE TABLE IF NOT EXISTS medical_regions (
  id INT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  sort_order INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS medical_towns (
  id INT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  region_id INT NOT NULL,
  sort_order INT DEFAULT 0,
  INDEX idx_medical_towns_region (region_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS medical_centers (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(500) NOT NULL,
  category VARCHAR(255) DEFAULT '',
  image TEXT,
  gift TINYINT(1) DEFAULT 0,
  town_id INT NOT NULL,
  region_id INT NOT NULL,
  phone VARCHAR(100) DEFAULT NULL,
  mobile VARCHAR(100) DEFAULT NULL,
  address TEXT,
  website VARCHAR(500) DEFAULT NULL,
  map_url TEXT,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_medical_centers_town (town_id),
  INDEX idx_medical_centers_region (region_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS medical_center_discounts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  center_id VARCHAR(64) NOT NULL,
  label TEXT NOT NULL,
  value VARCHAR(100) DEFAULT '',
  sort_order INT DEFAULT 0,
  INDEX idx_medical_discounts_center (center_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
