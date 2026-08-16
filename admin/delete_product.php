<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('admin');

$id = (int)($_GET['id'] ?? 0);

$stmt = mysqli_prepare($conn, "DELETE FROM products WHERE id=?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);

header("Location: manage_products.php");
exit;
