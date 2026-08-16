<?php
require_once 'includes/functions.php';
require_login();

if (current_role() !== 'customer') {
    header("Location: index.php");
    exit;
}

$id = (int)($_GET['id'] ?? 0);
if ($id > 0) {
    if (!isset($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }
    if (isset($_SESSION['cart'][$id])) {
        $_SESSION['cart'][$id]++;
    } else {
        $_SESSION['cart'][$id] = 1;
    }
}

header("Location: cart.php");
exit;
