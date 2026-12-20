<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
require_once __DIR__ . '/../config.php';

function respond(int $status, array $data): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
try {
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'GET') {
        $rows = db()->query(
            'SELECT r.id, c.name AS category, r.location, r.description, r.status, r.created_at, r.updated_at
             FROM reports r JOIN categories c ON c.id = r.category_id ORDER BY r.created_at DESC'
        )->fetchAll();
        respond(200, ['success' => true, 'data' => $rows]);
    }
    if ($method === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        if (!is_array($input)) respond(400, ['success' => false, 'message' => 'JSON jo valid.']);
        $category = trim((string)($input['category'] ?? ''));
        $location = trim((string)($input['location'] ?? ''));
        $description = trim((string)($input['description'] ?? ''));
        if ($category === '' || mb_strlen($location) < 3 || mb_strlen($description) < 10) {
            respond(422, ['success' => false, 'message' => 'Kontrollo kategorinë, lokacionin dhe përshkrimin.']);
        }
        $pdo = db();
        $find = $pdo->prepare('SELECT id FROM categories WHERE name = ?');
        $find->execute([$category]);
        $categoryId = $find->fetchColumn();
        if (!$categoryId) respond(422, ['success' => false, 'message' => 'Kategoria nuk ekziston.']);
        $insert = $pdo->prepare('INSERT INTO reports (category_id, location, description) VALUES (?, ?, ?)');
        $insert->execute([$categoryId, $location, $description]);
        respond(201, ['success' => true, 'id' => (int)$pdo->lastInsertId()]);
    }
    if ($method === 'OPTIONS') respond(204, ['success' => true]);
    header('Allow: GET, POST, OPTIONS');
    respond(405, ['success' => false, 'message' => 'Metoda nuk lejohet.']);
} catch (Throwable $error) {
    error_log($error->getMessage());
    respond(500, ['success' => false, 'message' => 'Gabim i serverit. Kontrollo konfigurimin e databazës.']);
}
