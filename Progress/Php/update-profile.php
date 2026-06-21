<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$host = "localhost";
$db_user = "root";
$db_pass = "";
$db_name = "las_users";

$conn = new mysqli($host, $db_user, $db_pass, $db_name);

if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed"]);
    exit;
}

$jsonData = file_get_contents("php://input");
$data = json_decode($jsonData, true);

if (!$data || !isset($data['action']) || !isset($data['id'])) {
    echo json_encode(["status" => "error", "message" => "Missing parameters"]);
    exit;
}

$action = $data['action'];
$user_legacy_id = $conn->real_escape_string($data['id']);

if ($action === "update_profile") {
    $email = $conn->real_escape_string($data['email']);
    $phone = $conn->real_escape_string($data['phone']);
    $address = $conn->real_escape_string($data['address']);

    $stmt = $conn->prepare("UPDATE users SET email = ?, phone = ?, address = ? WHERE user_legacy_id = ?");
    $stmt->bind_param("ssss", $email, $phone, $address, $user_legacy_id);
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Profile details synchronized successfully."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Profile update failed: " . $stmt->error]);
    }
    $stmt->close();
}

else if ($action === "update_banking") {
    $bank_name = $conn->real_escape_string($data['bankName']);
    $account_holder = $conn->real_escape_string($data['accountHolderName']);
    $card_number = $conn->real_escape_string($data['cardNumber']);
    $card_type = $conn->real_escape_string($data['cardType']);

    $stmt = $conn->prepare("UPDATE users SET bank_name = ?, account_holder_name = ?, card_number = ?, card_type = ? WHERE user_legacy_id = ?");
    $stmt->bind_param("sssss", $bank_name, $account_holder, $card_number, $card_type, $user_legacy_id);
    
    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(["status" => "success", "message" => "Banking methods synchronized successfully."]);
        } else {
           
            echo json_encode([
                "status" => "error", 
                "message" => "No user record found in DB matching ID: " . $user_legacy_id . ". Please clear local storage and register a fresh account."
            ]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "MySQL execution failed: " . $stmt->error]);
    }
    $stmt->close();
}

else if ($action === "delete_account") {
    $stmt = $conn->prepare("DELETE FROM users WHERE user_legacy_id = ?");
    $stmt->bind_param("s", $user_legacy_id);
    
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Account dropped successfully."]);
    } else {
        echo json_encode(["status" => "error", "message" => "Failed to purge database profile entry: " . $stmt->error]);
    }
    $stmt->close();
}

$conn->close();
?>