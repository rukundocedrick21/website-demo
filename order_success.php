<?php
require_once 'includes/functions.php';
require_login();
$page_title = "Order Placed";
$base = "";
$order_id = (int)($_GET['order_id'] ?? 0);
include 'includes/header.php';
?>

<div class="form-card" style="text-align:center;">
    <i class="fa-solid fa-circle-check" style="font-size:3rem; color:var(--yellow); margin-bottom:16px;"></i>
    <h2>Order Placed Successfully!</h2>
    <p style="color:var(--gray); margin:12px 0;">Your order #<?php echo $order_id; ?> has been received and is now pending.</p>
    <a href="customer/my_orders.php" class="btn" style="margin-top:10px;">View My Orders</a>
    <a href="products.php" class="btn btn-outline" style="margin-top:10px;">Continue Shopping</a>
</div>

<?php include 'includes/footer.php'; ?>
