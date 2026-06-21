<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "las_orders");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed"]);
    exit;
}

$result = $conn->query("SELECT order_id, customer_name, city, total_amount, order_status FROM orders ORDER BY order_id DESC LIMIT 4");

$orders = [];
while ($row = $result->fetch_assoc()) {
    $orders[] = $row;
}

echo json_encode(["success" => true, "orders" => $orders]);
$conn->close();
?>