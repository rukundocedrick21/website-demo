<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('seller');

$uid = $_SESSION['user_id'];
$id = (int)($_GET['id'] ?? 0);

$stmt = mysqli_prepare($conn, "DELETE FROM products WHERE id=? AND seller_id=?");
mysqli_stmt_bind_param($stmt, "ii", $id, $uid);
mysqli_stmt_execute($stmt);

header("Location: my_products.php");
exit;
