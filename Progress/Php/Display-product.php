<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// Database 
$host = "localhost";
$db_user = "root";
$db_pass = "";
$db_name = "las_store"; 

$conn = new mysqli($host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Connection failed: " . $conn->connect_error]);
    exit;
}


$jsonData = file_get_contents("php://input");
$data = json_decode($jsonData, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "No valid data provided."]);
    exit;
}

$user_id = 1; 
$product_id = intval($data['id']);
$quantity = intval($data['quantity']);


$verifyProduct = $conn->prepare("SELECT id FROM car_parts WHERE id = ?");
$verifyProduct->bind_param("i", $product_id);
$verifyProduct->execute();
if ($verifyProduct->get_result()->num_rows === 0) {
    echo json_encode(["status" => "error", "message" => "Product does not exist in our catalog."]);
    exit;
}
$verifyProduct->close();


$checkCart = $conn->prepare("SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?");
$checkCart->bind_param("ii", $user_id, $product_id);
$checkCart->execute();
$cartResult = $checkCart->get_result();

if ($cartResult->num_rows > 0) {
    // Row exists -> update total quantity
    $row = $cartResult->fetch_assoc();
    $new_quantity = $row['quantity'] + $quantity;
    
    $updateCart = $conn->prepare("UPDATE cart_items SET quantity = ? WHERE id = ?");
    $updateCart->bind_param("ii", $new_quantity, $row['id']);
    
    if ($updateCart->execute()) {
        echo json_encode(["status" => "success", "message" => "Quantity updated in database."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to update item quantity."]);
    }
    $updateCart->close();
} else {
    // New item -> insert clean record
    $insertCart = $conn->prepare("INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)");
    $insertCart->bind_param("iii", $user_id, $product_id, $quantity);
    
    if ($insertCart->execute()) {
        echo json_encode(["status" => "success", "message" => "Item successfully committed to database."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to add item to database."]);
    }
    $insertCart->close();
}

$checkCart->close();
$conn->close();
?>