<?php
// api.php - Leaderboard API for PC BUILD & BOOT Game
require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$raw_input = file_get_contents('php://input');
$json_input = !empty($raw_input) ? json_decode($raw_input, true) : [];
if (!is_array($json_input)) {
    $json_input = [];
}

$action = $_GET['action'] ?? $_POST['action'] ?? $json_input['action'] ?? '';

if ($action === 'get_leaderboard') {
    if (!$db_connected) {
        echo json_encode([
            'success' => false,
            'fallback' => true,
            'message' => 'MySQL database offline. Using LocalStorage fallback.',
            'data' => []
        ]);
        exit;
    }

    try {
        $stmt = $pdo->query("SELECT player_name, score, time_taken, difficulty, status, DATE_FORMAT(created_at, '%b %d, %H:%i') as date_formatted FROM leaderboard ORDER BY score DESC, time_taken ASC LIMIT 15");
        $results = $stmt->fetchAll();
        echo json_encode([
            'success' => true,
            'fallback' => false,
            'data' => $results
        ]);
    } catch (Exception $e) {
        echo json_encode([
            'success' => false,
            'fallback' => true,
            'message' => $e->getMessage(),
            'data' => []
        ]);
    }
    exit;
}

if ($action === 'save_score') {
    $name = trim($json_input['player_name'] ?? $_POST['player_name'] ?? 'Player');
    $score = intval($json_input['score'] ?? $_POST['score'] ?? 0);
    $time_taken = intval($json_input['time_taken'] ?? $_POST['time_taken'] ?? 0);
    $difficulty = trim($json_input['difficulty'] ?? $_POST['difficulty'] ?? 'Normal');
    $status = trim($json_input['status'] ?? $_POST['status'] ?? 'SUCCESS');

    if (empty($name)) {
        $name = 'Anonymous Builder';
    }

    if (!$db_connected) {
        echo json_encode([
            'success' => false,
            'fallback' => true,
            'message' => 'Saved locally via fallback.',
            'entry' => [
                'player_name' => htmlspecialchars($name),
                'score' => $score,
                'time_taken' => $time_taken,
                'difficulty' => $difficulty,
                'status' => $status,
                'date_formatted' => date('M d, H:i')
            ]
        ]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO leaderboard (player_name, score, time_taken, difficulty, status) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $score, $time_taken, $difficulty, $status]);

        echo json_encode([
            'success' => true,
            'message' => 'Score saved successfully!',
            'entry' => [
                'player_name' => htmlspecialchars($name),
                'score' => $score,
                'time_taken' => $time_taken,
                'difficulty' => $difficulty,
                'status' => $status,
                'date_formatted' => date('M d, H:i')
            ]
        ]);
    } catch (Exception $e) {
        echo json_encode([
            'success' => false,
            'fallback' => true,
            'message' => $e->getMessage()
        ]);
    }
    exit;
}

echo json_encode([
    'status' => 'online',
    'app' => 'PC BUILD & BOOT Simulator API',
    'db_connected' => $db_connected
]);
