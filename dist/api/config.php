<?php
/**
 * API Configuration & Response Helpers
 */

// Enable CORS for API consumers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=UTF-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function jsonResponse($data, int $statusCode = 200, array $extraMeta = []): void {
    http_response_code($statusCode);
    
    $response = [
        'status'  => ($statusCode >= 200 && $statusCode < 300) ? 'success' : 'error',
        'code'    => $statusCode,
        'data'    => $data,
        'meta'    => array_merge([
            'timestamp' => time(),
            'version'   => 'v1',
            'author'    => 'Fahmi Febriansyah'
        ], $extraMeta)
    ];

    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
