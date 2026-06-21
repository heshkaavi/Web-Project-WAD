<?php
header('Content-Type: application/json');

$conn = new mysqli('localhost', 'root', '', 'las_about');
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'DB error']);
    exit;
}

// Only fetch rows where answer is not NULL and not empty
$sql    = "SELECT message, answer FROM contact_messages WHERE answer IS NOT NULL AND answer != '' ORDER BY id DESC";
$result = $conn->query($sql);

$faqs = [];
while ($row = $result->fetch_assoc()) {
    $faqs[] = $row;
}

echo json_encode(['success' => true, 'data' => $faqs]);
$conn->close();
?>