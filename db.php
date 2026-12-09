<?php
// db.php - Database connection with graceful fallback
header('Content-Type: application/json; charset=UTF-8');

$configPath = __DIR__ . '/config.php';
$dbConfig = file_exists($configPath) ? require $configPath : [];

$host = $dbConfig['host'] ?? (getenv('DB_HOST') ?: '127.0.0.1');
$user = $dbConfig['user'] ?? (getenv('DB_USER') ?: '');
$pass = $dbConfig['pass'] ?? (getenv('DB_PASS') ?: '');
$dbname = $dbConfig['dbname'] ?? (getenv('DB_NAME') ?: 'pc_builder_game');

$pdo = null;
$db_connected = false;

try {
    // Attempt connecting to MySQL server
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_TIMEOUT => 2
    ]);

    // Ensure database exists
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$dbname`");

    // Ensure table exists
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `leaderboard` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `player_name` VARCHAR(100) NOT NULL,
            `score` INT NOT NULL,
            `time_taken` INT NOT NULL,
            `difficulty` VARCHAR(50) DEFAULT 'Normal (120s)',
            `status` VARCHAR(50) DEFAULT 'SUCCESS',
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");

    $db_connected = true;
} catch (Exception $e) {
    // MySQL not reachable - we can still return false so JS falls back to localStorage
    $db_connected = false;
    $db_error = $e->getMessage();
}
