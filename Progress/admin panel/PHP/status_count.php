<?php
ini_set('display_errors', 0);  
error_reporting(0);
header('Content-Type: application/json');

$conn = mysqli_connect("localhost", "root", "", "las_orders");

if (!$conn) {
    http_response_code(500);
    echo json_encode(['error' => 'Connection failed: ' . mysqli_connect_error()]);
    exit;
}

$stats = [
    'total'    => 0,
    'Pending'  => 0,
    'Proceed'  => 0,
    'Canceled' => 0,
    'Complete' => 0,
];

$result = mysqli_query($conn, "SELECT order_status, COUNT(*) as count FROM orders GROUP BY order_status");

if (!$result) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . mysqli_error($conn)]);
    exit;
}

while ($row = mysqli_fetch_assoc($result)) {
    $status = trim($row['order_status'] ?? '');  
    $count = (int)$row['count'];
    $stats['total'] += $count;

    if (array_key_exists($status, $stats)) {     
        $stats[$status] = $count;
    }
}

mysqli_close($conn);

echo json_encode($stats);
?>