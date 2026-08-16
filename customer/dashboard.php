<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('customer');
$page_title = "My Dashboard";
$base = "../";

$uid = $_SESSION['user_id'];

$order_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM orders WHERE customer_id=$uid"))['c'];
$total_spent = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COALESCE(SUM(total_amount),0) s FROM orders WHERE customer_id=$uid"))['s'];
$comment_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM comments WHERE customer_id=$uid"))['c'];

$recent_orders = mysqli_query($conn, "SELECT * FROM orders WHERE customer_id=$uid ORDER BY created_at DESC LIMIT 5");

include '../includes/header.php';
?>

<h2 class="section-title">Welcome back, <?php e($_SESSION['full_name']); ?></h2>

<div class="stats-grid">
    <div class="stat-card"><div class="num"><?php echo $order_count; ?></div><div class="label">Orders Placed</div></div>
    <div class="stat-card"><div class="num"><?php echo rwf($total_spent); ?></div><div class="label">Total Spent</div></div>
    <div class="stat-card"><div class="num"><?php echo $comment_count; ?></div><div class="label">Reviews Written</div></div>
</div>

<div style="display:flex; gap:12px; margin-bottom:30px; flex-wrap:wrap;">
    <a href="../products.php" class="btn"><i class="fa-solid fa-bag-shopping"></i> Browse Products</a>
    <a href="my_orders.php" class="btn btn-outline"><i class="fa-solid fa-receipt"></i> View All Orders</a>
</div>

<h2 class="section-title">Recent Orders</h2>
<?php if (mysqli_num_rows($recent_orders) === 0): ?>
    <p style="color:var(--gray);">You haven't placed any orders yet.</p>
<?php else: ?>
<div class="table-wrap">
<table>
    <tr><th>Order #</th><th>Total</th><th>Status</th><th>Date</th></tr>
    <?php while ($o = mysqli_fetch_assoc($recent_orders)): ?>
    <tr>
        <td>#<?php echo $o['id']; ?></td>
        <td><?php echo rwf($o['total_amount']); ?></td>
        <td><?php e($o['status']); ?></td>
        <td><?php echo date('M d, Y', strtotime($o['created_at'])); ?></td>
    </tr>
    <?php endwhile; ?>
</table>
</div>
<?php endif; ?>

<?php include '../includes/footer.php'; ?>
