<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Is a user currently logged in?
function is_logged_in() {
    return isset($_SESSION['user_id']);
}

// Get the role of the logged in user, or null
function current_role() {
    return $_SESSION['role'] ?? null;
}

// Force login before viewing a page
function require_login() {
    if (!is_logged_in()) {
        header("Location: login.php");
        exit;
    }
}

// Force a specific role before viewing a page
function require_role($role) {
    require_login();
    if (current_role() !== $role) {
        header("Location: ../index.php");
        exit;
    }
}

// Safely print text on the page (prevents HTML injection)
function e($text) {
    echo htmlspecialchars($text ?? '', ENT_QUOTES, 'UTF-8');
}

// Format a number as Rwandan Francs
function rwf($amount) {
    return number_format($amount, 0) . " RWF";
}

// Number of items currently in the cart (cart is stored in session)
function cart_count() {
    if (!isset($_SESSION['cart'])) return 0;
    $count = 0;
    foreach ($_SESSION['cart'] as $qty) {
        $count += $qty;
    }
    return $count;
}
