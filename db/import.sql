-- ================================================================
-- Yeşil Vadi Evleri — phpMyAdmin One-Click Import
-- ================================================================
-- How to use (Hostinger):
--   1. hPanel → Databases → MySQL Databases
--   2. Create a new database (e.g. u123456_yesilvadi) + a user with ALL PRIVILEGES
--   3. Open phpMyAdmin for that database
--   4. Go to the "Import" tab → Choose File → select this import.sql → Go
--
-- NOTE: This file assumes you already selected the target database in phpMyAdmin.
--       It does NOT issue CREATE DATABASE — Hostinger's phpMyAdmin won't allow it.
-- ================================================================

SET NAMES utf8mb4;
SET time_zone = '+03:00';
SET foreign_key_checks = 0;

-- --------------------------------------------
-- leads: Landing page form submissions
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS `leads` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `full_name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(32) NOT NULL,
  `email` VARCHAR(160) NULL,
  `unit_type` ENUM('Tip3', 'Tip4', 'Tip5', 'Belirsiz') NOT NULL DEFAULT 'Belirsiz',
  `budget_range` ENUM('Goruseyim', 'Nakit', 'Taksit', 'Kredi', 'Belirsiz') NOT NULL DEFAULT 'Belirsiz',
  `buyer_type` ENUM('Genc_Cift', 'Buyuyen_Aile', 'Genis_Aile', 'Yatirimci', 'Gurbetci', 'Diger') NOT NULL DEFAULT 'Diger',
  `message` TEXT NULL,
  `kvkk_consent` TINYINT(1) NOT NULL DEFAULT 0,
  `source` VARCHAR(80) NULL,
  `utm_source` VARCHAR(120) NULL,
  `utm_medium` VARCHAR(120) NULL,
  `utm_campaign` VARCHAR(120) NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` VARCHAR(500) NULL,
  `status` ENUM('new', 'contacted', 'qualified', 'visit_scheduled', 'offer', 'won', 'lost') NOT NULL DEFAULT 'new',
  `notes` TEXT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_created_at` (`created_at`),
  INDEX `idx_status` (`status`),
  INDEX `idx_phone` (`phone`),
  INDEX `idx_buyer_type` (`buyer_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------
-- rate_limit: Simple IP-based throttle store
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS `rate_limit` (
  `ip_address` VARCHAR(45) NOT NULL,
  `request_count` INT UNSIGNED NOT NULL DEFAULT 0,
  `window_start` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`ip_address`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------
-- page_views: Lightweight server-side analytics (optional)
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS `page_views` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `viewed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `path` VARCHAR(255) NOT NULL,
  `referrer` VARCHAR(500) NULL,
  `utm_source` VARCHAR(120) NULL,
  `utm_medium` VARCHAR(120) NULL,
  `utm_campaign` VARCHAR(120) NULL,
  `ip_hash` VARCHAR(64) NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_viewed_at` (`viewed_at`),
  INDEX `idx_path` (`path`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET foreign_key_checks = 1;

-- Done. You should now see 3 tables: leads, rate_limit, page_views
