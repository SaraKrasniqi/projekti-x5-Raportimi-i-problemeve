CREATE DATABASE IF NOT EXISTS lagjja_ime CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lagjja_ime;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  role ENUM('admin','resident') NOT NULL DEFAULT 'resident',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(255) DEFAULT NULL
);

CREATE TABLE IF NOT EXISTS reports (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED DEFAULT NULL,
  category_id TINYINT UNSIGNED NOT NULL,
  location VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('new','in_progress','resolved') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reports_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_reports_category FOREIGN KEY (category_id) REFERENCES categories(id),
  CONSTRAINT chk_report_location CHECK (CHAR_LENGTH(TRIM(location)) >= 3),
  CONSTRAINT chk_report_description CHECK (CHAR_LENGTH(TRIM(description)) >= 10)
);

INSERT IGNORE INTO categories (id, name, description) VALUES
(1,'Gropa në rrugë','Gropa dhe dëmtime të rrugëve'),
(2,'Ndriçimi publik','Llamba ose ndriçim i dëmtuar'),
(3,'Mbeturina','Mbeturina dhe papastërti'),
(4,'Tjetër','Probleme të tjera në lagje');
