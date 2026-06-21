<?php
ini_set('display_errors', 0);
error_reporting(0);
header('Content-Type: application/json');

$conn = new mysqli('localhost', 'root', '', 'las_about');
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'DB connection failed']);
    exit;
}

// Get posted JSON data
$data     = json_decode(file_get_contents('php://input'), true);
$name     = trim($conn->real_escape_string($data['name']    ?? 'Admin'));
$email    = trim($conn->real_escape_string($data['email']   ?? 'admin@las.local'));
$subject  = trim($conn->real_escape_string($data['subject']  ?? ''));
$question = trim($conn->real_escape_string($data['question'] ?? ''));
$answer   = trim($conn->real_escape_string($data['answer']   ?? ''));

if ($question === '' || $answer === '') {
    echo json_encode(['success' => false, 'message' => 'Question and answer are required']);
    exit;
}

$stmt = $conn->prepare("
    INSERT INTO contact_messages (name, email, subject, message, answer)
    VALUES (?, ?, ?, ?, ?)
");
$stmt->bind_param("sssss", $name, $email, $subject, $question, $answer);

if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'Insert failed: ' . $conn->error]);
}

$stmt->close();
$conn->close();
?>