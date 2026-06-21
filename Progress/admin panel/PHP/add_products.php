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

// ── ADD NEW PRODUCT (with up to 4 images) ──
if ($action === 'add') {

    $name           = trim($_POST['name']           ?? '');
    $quality        = trim($_POST['quality']        ?? '');
    $price          = $_POST['price']                ?? '';
    $quantity       = $_POST['quantity']              ?? 0;
    $location       = trim($_POST['location_of_use'] ?? '');
    $in_stock       = isset($_POST['in_stock']) ? (int) $_POST['in_stock'] : 1;

    if ($name === '' || $price === '' || !is_numeric($price)) {
        echo json_encode(["status" => "error", "message" => "Product name and a valid price are required."]);
        exit();
    }

    // Collect non-empty image paths, in order
    $images = [];
    foreach (['image1', 'image2', 'image3', 'image4'] as $key) {
        $val = trim($_POST[$key] ?? '');
        if ($val !== '') {
            $images[] = $val;
        }
    }

    mysqli_begin_transaction($conn);

    try {
        $stmt = mysqli_prepare($conn, "
            INSERT INTO car_parts (name, quality, location_of_use, price, quantity, in_stock)
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        mysqli_stmt_bind_param($stmt, "sssdii", $name, $quality, $location, $price, $quantity, $in_stock);
        mysqli_stmt_execute($stmt);

        $newProductId = mysqli_insert_id($conn);
        mysqli_stmt_close($stmt);

        if ($newProductId <= 0) {
            throw new Exception("Failed to create product.");
        }

        if (!empty($images)) {
            $imgStmt = mysqli_prepare($conn, "
                INSERT INTO product_images (product_id, image_url, sort_order)
                VALUES (?, ?, ?)
            ");
            foreach ($images as $index => $url) {
                mysqli_stmt_bind_param($imgStmt, "isi", $newProductId, $url, $index);
                mysqli_stmt_execute($imgStmt);
            }
            mysqli_stmt_close($imgStmt);
        }

        mysqli_commit($conn);
        echo json_encode(["status" => "success", "message" => "Product added successfully.", "id" => $newProductId]);

    } catch (Exception $e) {
        mysqli_rollback($conn);
        echo json_encode(["status" => "error", "message" => "Error: " . $e->getMessage()]);
    }
}

else {
    echo json_encode(["status" => "error", "message" => "Invalid action."]);
}

mysqli_close($conn);
?>