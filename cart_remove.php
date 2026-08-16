<?php
require_once 'includes/functions.php';
require_login();

$id = (int)($_GET['id'] ?? 0);
if (isset($_SESSION['cart'][$id])) {
    unset($_SESSION['cart'][$id]);
}

header("Location: cart.php");
exit;
