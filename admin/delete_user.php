<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('admin');

$id = (int)($_GET['id'] ?? 0);

// Never allow deleting an admin account this way
$stmt = mysqli_prepare($conn, "DELETE FROM users WHERE id=? AND role != 'admin'");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);

header("Location: manage_users.php");
exit;
