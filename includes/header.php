<?php
// $base must be set by the page that includes this file:
//   $base = "";     if the page is in the root folder
//   $base = "../";  if the page is inside admin/, seller/, or customer/
if (!isset($base)) { $base = ""; }
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?php echo isset($page_title) ? $page_title . " - Eco E-Shopping" : "Eco E-Shopping"; ?></title>
<link rel="stylesheet" href="<?php echo $base; ?>assets/css/style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>

<header class="site-header">
    <div class="header-inner">
        <a href="<?php echo $base; ?>index.php" class="logo">
            <i class="fa-solid fa-bolt"></i> Eco<span>E-Shopping</span>
        </a>

        <nav class="main-nav">
            <a href="<?php echo $base; ?>index.php"><i class="fa-solid fa-house"></i> Home</a>
            <a href="<?php echo $base; ?>products.php"><i class="fa-solid fa-bag-shopping"></i> Products</a>

            <?php if (is_logged_in()): ?>
                <?php if (current_role() === 'admin'): ?>
                    <a href="<?php echo $base; ?>admin/dashboard.php"><i class="fa-solid fa-gauge"></i> Dashboard</a>
                <?php elseif (current_role() === 'seller'): ?>
                    <a href="<?php echo $base; ?>seller/dashboard.php"><i class="fa-solid fa-gauge"></i> Dashboard</a>
                <?php elseif (current_role() === 'customer'): ?>
                    <a href="<?php echo $base; ?>customer/dashboard.php"><i class="fa-solid fa-gauge"></i> Dashboard</a>
                <?php endif; ?>

                <?php if (current_role() === 'customer'): ?>
                <a href="<?php echo $base; ?>cart.php" class="cart-link">
                    <i class="fa-solid fa-cart-shopping"></i> Cart
                    <?php if (cart_count() > 0): ?><span class="cart-badge"><?php echo cart_count(); ?></span><?php endif; ?>
                </a>
                <?php endif; ?>

                <a href="<?php echo $base; ?>logout.php" class="btn-nav"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
            <?php else: ?>
                <a href="<?php echo $base; ?>login.php" class="btn-nav"><i class="fa-solid fa-right-to-bracket"></i> Login</a>
                <a href="<?php echo $base; ?>register.php" class="btn-nav btn-nav-solid"><i class="fa-solid fa-user-plus"></i> Register</a>
            <?php endif; ?>
        </nav>
    </div>
</header>

<main class="site-main">
