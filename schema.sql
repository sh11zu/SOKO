CREATE DATABASE IF NOT EXISTS soko
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE soko;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS reading_progress;
DROP TABLE IF EXISTS wishlist_items;
DROP TABLE IF EXISTS invoice_items;
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS volumes;
DROP TABLE IF EXISTS series_genres;
DROP TABLE IF EXISTS series_authors;
DROP TABLE IF EXISTS series;
DROP TABLE IF EXISTS vendor_locations;
DROP TABLE IF EXISTS locations;
DROP TABLE IF EXISTS vendors;
DROP TABLE IF EXISTS buyers;
DROP TABLE IF EXISTS editions;
DROP TABLE IF EXISTS storage_locations;
DROP TABLE IF EXISTS genres;
DROP TABLE IF EXISTS author_roles;
DROP TABLE IF EXISTS authors;
DROP TABLE IF EXISTS publishers;
DROP TABLE IF EXISTS audiences;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  avatar_url VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE audiences (
  id TINYINT UNSIGNED PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE publishers (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL UNIQUE,
  country ENUM('FRANCE', 'COREE_DU_SUD', 'JAPON', 'CHINE', 'USA') NOT NULL,
  code CHAR(3) NOT NULL UNIQUE,
  logo_url VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE authors (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE author_roles (
  id TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(80) NOT NULL,
  is_required BOOLEAN NOT NULL DEFAULT FALSE
) ENGINE=InnoDB;

CREATE TABLE genres (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE storage_locations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE editions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  type ENUM('REG', 'SPE') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE buyers (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE vendors (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_vendors_name (name)
) ENGINE=InnoDB;

CREATE TABLE locations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  location VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE vendor_locations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vendor_id BIGINT UNSIGNED NOT NULL,
  location_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_vendor_locations_vendor
    FOREIGN KEY (vendor_id) REFERENCES vendors(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_vendor_locations_location
    FOREIGN KEY (location_id) REFERENCES locations(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  UNIQUE KEY uq_vendor_location (vendor_id, location_id)
) ENGINE=InnoDB;

CREATE TABLE series (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ids CHAR(3) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  publisher_id BIGINT UNSIGNED NOT NULL,
  audience_id TINYINT UNSIGNED NOT NULL,
  publication_status ENUM('EN_COURS', 'TERMINEE', 'ABANDONNEE', 'EN_PAUSE') NOT NULL,
  publisher_price DECIMAL(10,2) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_series_publisher
    FOREIGN KEY (publisher_id) REFERENCES publishers(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_series_audience
    FOREIGN KEY (audience_id) REFERENCES audiences(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  INDEX idx_series_title (title),
  INDEX idx_series_publisher (publisher_id),
  INDEX idx_series_audience (audience_id)
) ENGINE=InnoDB;

CREATE TABLE series_authors (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  series_id BIGINT UNSIGNED NOT NULL,
  author_id BIGINT UNSIGNED NOT NULL,
  author_role_id TINYINT UNSIGNED NOT NULL,
  display_order TINYINT UNSIGNED NOT NULL DEFAULT 1,
  CONSTRAINT fk_series_authors_series
    FOREIGN KEY (series_id) REFERENCES series(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_series_authors_author
    FOREIGN KEY (author_id) REFERENCES authors(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_series_authors_role
    FOREIGN KEY (author_role_id) REFERENCES author_roles(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  UNIQUE KEY uq_series_author_role (series_id, author_id, author_role_id),
  INDEX idx_series_authors_series (series_id),
  INDEX idx_series_authors_author (author_id),
  INDEX idx_series_authors_role (author_role_id)
) ENGINE=InnoDB;

CREATE TABLE series_genres (
  series_id BIGINT UNSIGNED NOT NULL,
  genre_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (series_id, genre_id),
  CONSTRAINT fk_series_genres_series
    FOREIGN KEY (series_id) REFERENCES series(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_series_genres_genre
    FOREIGN KEY (genre_id) REFERENCES genres(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  INDEX idx_series_genres_genre (genre_id)
) ENGINE=InnoDB;

CREATE TABLE volumes (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  series_id BIGINT UNSIGNED NOT NULL,
  volume_number SMALLINT UNSIGNED NOT NULL,
  isbn VARCHAR(20) NULL UNIQUE,
  edition_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(200) NULL,
  storage_location_id BIGINT UNSIGNED NULL,
  release_date DATE NULL,
  release_status ENUM('SORTI', 'A_PARAITRE') NOT NULL DEFAULT 'SORTI',
  ownership_status ENUM('NON_POSSEDE', 'POSSEDE', 'PERDU', 'VENDU', 'PRETE') NOT NULL DEFAULT 'POSSEDE',
  cover_url VARCHAR(500) NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_volumes_series
    FOREIGN KEY (series_id) REFERENCES series(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_volumes_edition
    FOREIGN KEY (edition_id) REFERENCES editions(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_volumes_storage_location
    FOREIGN KEY (storage_location_id) REFERENCES storage_locations(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  UNIQUE KEY uq_series_volume_edition (series_id, volume_number, edition_id),
  INDEX idx_volumes_series (series_id),
  INDEX idx_volumes_volume_number (volume_number),
  INDEX idx_volumes_release_status (release_status),
  INDEX idx_volumes_ownership_status (ownership_status),
  INDEX idx_volumes_storage_location (storage_location_id),
  INDEX idx_volumes_release_date (release_date)
) ENGINE=InnoDB;

CREATE TABLE invoices (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  invoice_number CHAR(10) NOT NULL UNIQUE,
  buyer_id BIGINT UNSIGNED NOT NULL,
  vendor_location_id BIGINT UNSIGNED NOT NULL,
  purchase_date DATE NOT NULL,
  received_date DATE NULL,
  status ENUM('INCOMPLETE', 'IN_TRANSIT', 'CLOSED') NOT NULL DEFAULT 'INCOMPLETE',
  notes TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_invoices_buyer
    FOREIGN KEY (buyer_id) REFERENCES buyers(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT fk_invoices_vendor_location
    FOREIGN KEY (vendor_location_id) REFERENCES vendor_locations(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  INDEX idx_invoices_purchase_date (purchase_date),
  INDEX idx_invoices_received_date (received_date),
  INDEX idx_invoices_status (status),
  INDEX idx_invoices_buyer (buyer_id),
  INDEX idx_invoices_vendor_location (vendor_location_id)
) ENGINE=InnoDB;

CREATE TABLE invoice_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  invoice_id BIGINT UNSIGNED NOT NULL,
  volume_id BIGINT UNSIGNED NOT NULL,
  purchase_price DECIMAL(10,2) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_invoice_items_invoice
    FOREIGN KEY (invoice_id) REFERENCES invoices(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_invoice_items_volume
    FOREIGN KEY (volume_id) REFERENCES volumes(id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  UNIQUE KEY uq_invoice_volume (invoice_id, volume_id),
  UNIQUE KEY uq_volume_once (volume_id),
  INDEX idx_invoice_items_invoice (invoice_id),
  INDEX idx_invoice_items_volume (volume_id)
) ENGINE=InnoDB;

CREATE TABLE wishlist_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  series_id BIGINT UNSIGNED NOT NULL,
  volume_number SMALLINT UNSIGNED NOT NULL,
  edition_id BIGINT UNSIGNED NULL,
  priority TINYINT UNSIGNED NOT NULL DEFAULT 3,
  notes VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_wishlist_series
    FOREIGN KEY (series_id) REFERENCES series(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_wishlist_edition
    FOREIGN KEY (edition_id) REFERENCES editions(id)
    ON DELETE SET NULL
    ON UPDATE CASCADE,
  UNIQUE KEY uq_wishlist_target (series_id, volume_number, edition_id),
  INDEX idx_wishlist_series (series_id),
  INDEX idx_wishlist_priority (priority)
) ENGINE=InnoDB;

CREATE TABLE reading_progress (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  series_id BIGINT UNSIGNED NOT NULL UNIQUE,
  current_volume_number SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  started_at DATE NULL,
  completed_at DATE NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reading_progress_series
    FOREIGN KEY (series_id) REFERENCES series(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  INDEX idx_reading_progress_completed (is_completed)
) ENGINE=InnoDB;