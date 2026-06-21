<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight OPTIONS requests gracefully
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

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

if (!$data) {
    echo json_encode(["status" => "error", "message" => "No data provided"]);
    exit;
}

// Extract payload variables safely with fallbacks
$user_legacy_id = $data['id'] ?? null;
$email          = $data['email'] ?? null;
$phone          = $data['phone'] ?? null;
$password       = $data['password'] ?? null; 

// Validate that required fields are present
if (!$email || !$password) {
    echo json_encode(["status" => "error", "message" => "Email and password are required fields"]);
    exit;
}

// 1. Check if email already exists
$checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
$checkEmail->bind_param("s", $email);
$checkEmail->execute();
$result = $checkEmail->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "ACCOUNT ALREADY EXISTS FOR EMAIL"]);
    $checkEmail->close();
    $conn->close();
    exit;
}
$checkEmail->close();

// 2. Insert new user record
$insertUser = $conn->prepare("INSERT INTO users (user_legacy_id, email, phone, password) VALUES (?, ?, ?, ?)");
$insertUser->bind_param("ssss", $user_legacy_id, $email, $phone, $password);

if ($insertUser->execute()) {
    // 3. Capture the newly generated auto-increment primary key ID (e.g., 5)
    $new_user_id = (int)$insertUser->insert_id;

    // 4. Send the user_id back directly in the JSON object payload response
    echo json_encode([
        "status" => "success", 
        "message" => "Registration successful",
        "user_id" => $new_user_id, // <-- CRITICAL: Frontend reads this value
        "user" => [
            "id" => $user_legacy_id,
            "email" => $email,
            "phone" => $phone
        ]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to create account"]);
}

$insertUser->close();
$conn->close();
?>