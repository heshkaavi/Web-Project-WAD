<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "las_orders");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed"]);
    exit;
}

$order_id = $_POST['order_id']      ?? null;
$name     = $_POST['customer_name'] ?? '';
$phone    = $_POST['phone']         ?? '';
$email    = $_POST['email']         ?? '';
$address  = $_POST['address']       ?? '';
$city     = $_POST['city']          ?? '';
$province = $_POST['province']      ?? '';
$status   = $_POST['order_status']  ?? '';

if (!$order_id || !is_numeric($order_id)) {
    echo json_encode(["success" => false, "message" => "Invalid order ID"]);
    exit;
}

$stmt = mysqli_prepare($conn, "UPDATE orders SET customer_name=?, phone=?, email=?, address=?, city=?, province=?, order_status=? WHERE order_id=?");
mysqli_stmt_bind_param($stmt, "sssssssi", $name, $phone, $email, $address, $city, $province, $status, $order_id);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => "Update failed"]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);
?>