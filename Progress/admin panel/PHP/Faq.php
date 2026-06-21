<?php
ini_set('display_errors', 0);
error_reporting(0);
header('Content-Type: application/json');

$conn = mysqli_connect("localhost", "root", "", "las_about");

if (!$conn) {
    echo json_encode(["status" => "error", "message" => "Connection failed: " . mysqli_connect_error()]);
    exit();
}

$action = $_POST['action'] ?? $_GET['action'] ?? '';

// ── GET ALL FAQs ──
if ($action === 'get_all') {

    $result = mysqli_query($conn, "SELECT * FROM contact_messages ORDER BY id DESC");

    $faqs = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $faqs[] = $row;
    }

    echo json_encode($faqs);
}

// ── SUBMIT / UPDATE ANSWER ──
elseif ($action === 'answer') {

    $id     = $_POST['id']     ?? '';
    $answer = $_POST['answer'] ?? '';

    if ($id === '' || trim($answer) === '') {
        echo json_encode(["status" => "error", "message" => "Missing id or answer."]);
        exit();
    }

    $stmt = mysqli_prepare($conn, "UPDATE contact_messages SET answer = ? WHERE id = ?");
    mysqli_stmt_bind_param($stmt, "si", $answer, $id);

    if (mysqli_stmt_execute($stmt)) {
        echo "success";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

    mysqli_stmt_close($stmt);
}

// ── DELETE FAQ / MESSAGE ──
elseif ($action === 'delete') {

    $id = $_POST['id'] ?? '';

    if ($id === '') {
        echo json_encode(["status" => "error", "message" => "Missing id."]);
        exit();
    }

    $stmt = mysqli_prepare($conn, "DELETE FROM contact_messages WHERE id = ?");
    mysqli_stmt_bind_param($stmt, "i", $id);

    if (mysqli_stmt_execute($stmt)) {
        echo "success";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

    mysqli_stmt_close($stmt);
}

else {
    echo json_encode(["status" => "error", "message" => "Invalid action."]);
}

mysqli_close($conn);
?>