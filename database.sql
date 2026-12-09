-- Database Schema for PC BUILD & BOOT Game
CREATE DATABASE IF NOT EXISTS `pc_builder_game` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `pc_builder_game`;

CREATE TABLE IF NOT EXISTS `leaderboard` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `player_name` VARCHAR(100) NOT NULL,
    `score` INT NOT NULL,
    `time_taken` INT NOT NULL,
    `difficulty` VARCHAR(50) DEFAULT 'Normal (120s)',
    `status` VARCHAR(50) DEFAULT 'SUCCESS',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample test data
INSERT INTO `leaderboard` (`player_name`, `score`, `time_taken`, `difficulty`, `status`) VALUES
('Kasun Perera', 1420, 52, 'Speed Run (90s)', 'SUCCESS'),
('Nisal Fernando', 1280, 68, 'Normal (120s)', 'SUCCESS'),
('Ayesha Dilhani', 1150, 84, 'Normal (120s)', 'SUCCESS');
