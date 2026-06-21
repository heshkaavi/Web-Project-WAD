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

// ── GET ALL PRODUCTS (with grouped images) ──
if ($action === 'get_all') {

    $result = mysqli_query($conn, "
        SELECT p.id, p.name, p.quality, p.location_of_use, p.price,
               p.quantity, p.in_stock,
               pi.image_url
        FROM car_parts p
        LEFT JOIN product_images pi ON pi.product_id = p.id
        ORDER BY p.id ASC, pi.sort_order ASC
    ");

    $products = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $id = $row['id'];

        if (!isset($products[$id])) {
            $products[$id] = [
                "id"             => (int) $row['id'],
                "name"           => $row['name'],
                "quality"        => $row['quality'],
                "locationOfUse"  => $row['location_of_use'],
                "price"          => (float) $row['price'],
                "quantity"       => (int) $row['quantity'],
                "inStock"        => (bool) $row['in_stock'],
                "imageUrls"      => []
            ];
        }

        if (!empty($row['image_url'])) {
            $products[$id]["imageUrls"][] = $row['image_url'];
        }
    }

    echo json_encode(array_values($products));
}

// ── GET SINGLE PRODUCT BY ID (used on product-display.html) ──
elseif ($action === 'get_one') {

    $id = $_GET['id'] ?? $_POST['id'] ?? '';

    if ($id === '') {
        echo json_encode(["status" => "error", "message" => "Missing id."]);
        exit();
    }

    $stmt = mysqli_prepare($conn, "
        SELECT p.id, p.name, p.quality, p.location_of_use, p.price,
               p.quantity, p.in_stock,
               pi.image_url
        FROM car_parts p
        LEFT JOIN product_images pi ON pi.product_id = p.id
        WHERE p.id = ?
        ORDER BY pi.sort_order ASC
    ");
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);

    $product = null;

    while ($row = mysqli_fetch_assoc($result)) {
        if ($product === null) {
            $product = [
                "id"            => (int) $row['id'],
                "name"          => $row['name'],
                "quality"       => $row['quality'],
                "locationOfUse" => $row['location_of_use'],
                "price"         => (float) $row['price'],
                "quantity"      => (int) $row['quantity'],
                "inStock"       => (bool) $row['in_stock'],
                "imageUrls"     => []
            ];
        }
        if (!empty($row['image_url'])) {
            $product["imageUrls"][] = $row['image_url'];
        }
    }

    mysqli_stmt_close($stmt);

    if ($product === null) {
        echo json_encode(["status" => "error", "message" => "Product not found."]);
    } else {
        echo json_encode($product);
    }
}

else {
    echo json_encode(["status" => "error", "message" => "Invalid action."]);
}

mysqli_close($conn);
?>