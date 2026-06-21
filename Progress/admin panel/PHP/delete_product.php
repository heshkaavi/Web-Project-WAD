<?php
ini_set('display_errors', 0);
error_reporting(0);
header('Content-Type: application/json');

$conn = mysqli_connect("localhost", "root", "", "las_store");

if (!$conn) {
    echo json_encode(["status" => "error", "message" => "Connection failed: " . mysqli_connect_error()]);
    exit();
}

$action = $_POST['action'] ?? $_GET['action'] ?? '';

// ── DELETE PRODUCT (images cascade automatically via FK) ──
if ($action === 'delete') {

    $id = $_POST['id'] ?? '';

    if ($id === '' || !is_numeric($id)) {
        echo json_encode(["status" => "error", "message" => "Missing or invalid id."]);
        exit();
    }

    $stmt = mysqli_prepare($conn, "DELETE FROM car_parts WHERE id = ?");
    mysqli_stmt_bind_param($stmt, "i", $id);

    if (mysqli_stmt_execute($stmt)) {
        if (mysqli_stmt_affected_rows($stmt) > 0) {
    
            echo "success";
        } else {
            echo json_encode(["status" => "error", "message" => "Product not found."]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Error: " . mysqli_error($conn)]);
    }

    mysqli_stmt_close($stmt);
}

else {
    echo json_encode(["status" => "error", "message" => "Invalid action."]);
}

mysqli_close($conn);
?>