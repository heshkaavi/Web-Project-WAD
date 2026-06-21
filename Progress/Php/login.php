<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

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
    echo json_encode(["status" => "error", "message" => "No login parameters found"]);
    exit;
}

$email    = $data['email']    ?? '';
$password = $data['password'] ?? '';

$stmt = $conn->prepare("SELECT id, user_legacy_id, email, phone, address, bank_name, account_holder_name, card_number, card_type, role, password FROM users WHERE email = ? AND password = ?");
$stmt->bind_param("ss", $email, $password);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();

    // ── STORE LOGIN STATE IN SESSION ──
    $_SESSION['user_id']        = (int) $user['id'];
    $_SESSION['user_legacy_id'] = $user['user_legacy_id'];
    $_SESSION['email']          = $user['email'];
    $_SESSION['logged_in']      = true;
    $_SESSION["role"]      = $user["role"];

    echo json_encode([
        "status" => "success",
        "message" => "Login successful",
        "user_id" => (int) $user['id'],
        "user" => [
            "id" => $user['user_legacy_id'],
            "email" => $user['email'],
            "phone" => $user['phone'],
            "role"   => $user["role"],
            "address" => $user['address'] ?? ""

        ],
        "payment" => [
            "id" => $user['user_legacy_id'],
            "bankName" => $user['bank_name'] ?? "",
            "accountHolderName" => $user['account_holder_name'] ?? "",
            "cardNumber" => $user['card_number'] ?? "",
            "cardType" => $user['card_type'] ?? ""
        ]
    ]);
} else {
    echo json_encode(["status" => "error", "message" => "ACCOUNT DOES NOT EXIST"]);
}

$stmt->close();
$conn->close();
