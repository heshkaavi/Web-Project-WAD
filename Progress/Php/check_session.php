<?php
session_start();

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

if (!empty($_SESSION['logged_in'])) {
    echo json_encode([
        "status" => "success",
        "logged_in" => true,
        "user_id" => $_SESSION['user_id'],
        "user_legacy_id" => $_SESSION['user_legacy_id'],
        "email" => $_SESSION['email']
    ]);
} else {
    echo json_encode([
        "status" => "success",
        "logged_in" => false
    ]);
}
?>