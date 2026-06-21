<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "las_orders");

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Connection failed"]);
    exit;
}

$email = $conn->real_escape_string($_GET["email"]);

$result = $conn->query("SELECT order_id, customer_name, total_amount, payment_method, order_status FROM orders WHERE email = '$email' ORDER BY order_id DESC");

$orders = [];
while ($row = $result->fetch_assoc()) {
    $orders[] = $row;
}

echo json_encode(["status" => "success", "orders" => $orders]);
$conn->close();
?>