<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "las_orders");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed"]);
    exit;
}

$order_id = $_GET['order_id'] ?? null;

if (!$order_id || !is_numeric($order_id)) {
    echo json_encode(["success" => false, "message" => "Invalid order ID"]);
    exit;
}

$stmt = mysqli_prepare($conn, "SELECT * FROM orders WHERE order_id = ?");
mysqli_stmt_bind_param($stmt, "i", $order_id);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$order  = mysqli_fetch_assoc($result);

if ($order) {
    echo json_encode(["success" => true, "order" => $order]);
} else {
    echo json_encode(["success" => false, "message" => "Order not found"]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>