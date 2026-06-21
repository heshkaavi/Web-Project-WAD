<?php
ini_set('display_errors', 0);
error_reporting(0);
header('Content-Type: application/json');

$conn = mysqli_connect("localhost", "root", "", "las_users");

if (!$conn) {
    echo json_encode(["status" => "error", "message" => "Connection failed: " . mysqli_connect_error()]);
    exit();
}

$action = $_POST['action'] ?? $_GET['action'] ?? '';

// ── GET ALL USERS ──
if ($action === 'get_all') {

    $result = mysqli_query($conn, "
        SELECT id, user_legacy_id, email, phone, address,
               bank_name, account_holder_name, card_number, card_type
        FROM users
        ORDER BY id DESC
    ");

    $users = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $users[] = $row;
    }

    echo json_encode($users);

}

// ── ADD USER ──
elseif ($action === 'add') {

    $user_legacy_id      = mysqli_real_escape_string($conn, $_POST['user_legacy_id']      ?? '');
    $email               = mysqli_real_escape_string($conn, $_POST['email']               ?? '');
    $phone               = mysqli_real_escape_string($conn, $_POST['phone']               ?? '');
    $address             = mysqli_real_escape_string($conn, $_POST['address']             ?? '');
    $bank_name           = mysqli_real_escape_string($conn, $_POST['bank_name']           ?? '');
    $account_holder_name = mysqli_real_escape_string($conn, $_POST['account_holder_name'] ?? '');
    $card_number         = mysqli_real_escape_string($conn, $_POST['card_number']         ?? '');
    $card_type           = mysqli_real_escape_string($conn, $_POST['card_type']           ?? '');
    $password            = password_hash($_POST['password'] ?? '', PASSWORD_DEFAULT);

    // Check duplicate email
    $check = mysqli_query($conn, "SELECT id FROM users WHERE email='$email'");
    if (mysqli_num_rows($check) > 0) {
        echo json_encode(["status" => "error", "message" => "Email already exists."]);
        exit();
    }

    $sql = "INSERT INTO users
                (user_legacy_id, email, phone, password, address, bank_name, account_holder_name, card_number, card_type)
            VALUES
                ('$user_legacy_id', '$email', '$phone', '$password', '$address', '$bank_name', '$account_holder_name', '$card_number', '$card_type')";

    if (mysqli_query($conn, $sql)) {
        echo "success";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

}

// ── UPDATE USER ──
elseif ($action === 'update') {

    $id                  = mysqli_real_escape_string($conn, $_POST['id']                  ?? '');
    $user_legacy_id      = mysqli_real_escape_string($conn, $_POST['user_legacy_id']      ?? '');
    $email               = mysqli_real_escape_string($conn, $_POST['email']               ?? '');
    $phone               = mysqli_real_escape_string($conn, $_POST['phone']               ?? '');
    $address             = mysqli_real_escape_string($conn, $_POST['address']             ?? '');
    $bank_name           = mysqli_real_escape_string($conn, $_POST['bank_name']           ?? '');
    $account_holder_name = mysqli_real_escape_string($conn, $_POST['account_holder_name'] ?? '');
    $card_number         = mysqli_real_escape_string($conn, $_POST['card_number']         ?? '');
    $card_type           = mysqli_real_escape_string($conn, $_POST['card_type']           ?? '');

    $sql = "UPDATE users SET
                user_legacy_id      = '$user_legacy_id',
                email               = '$email',
                phone               = '$phone',
                address             = '$address',
                bank_name           = '$bank_name',
                account_holder_name = '$account_holder_name',
                card_number         = '$card_number',
                card_type           = '$card_type'
            WHERE id = '$id'";

    // Only update password if a new one was provided
    if (!empty($_POST['password'])) {
        $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
        $sql = "UPDATE users SET
                    user_legacy_id      = '$user_legacy_id',
                    email               = '$email',
                    phone               = '$phone',
                    password            = '$password',
                    address             = '$address',
                    bank_name           = '$bank_name',
                    account_holder_name = '$account_holder_name',
                    card_number         = '$card_number',
                    card_type           = '$card_type'
                WHERE id = '$id'";
    }

    if (mysqli_query($conn, $sql)) {
        echo "success";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

}

// ── DELETE USER ──
elseif ($action === 'delete') {

    $id = mysqli_real_escape_string($conn, $_POST['id'] ?? '');

    if (mysqli_query($conn, "DELETE FROM users WHERE id='$id'")) {
        echo "success";
    } else {
        echo "Error: " . mysqli_error($conn);
    }

} else {
    echo json_encode(["status" => "error", "message" => "Invalid action."]);
}

$conn->close();
?>