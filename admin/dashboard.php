<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('admin');
$page_title = "Admin Dashboard";
$base = "../";

$user_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM users"))['c'];
$seller_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM users WHERE role='seller'"))['c'];
$customer_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM users WHERE role='customer'"))['c'];
$product_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM products"))['c'];
$order_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM orders"))['c'];
$revenue = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COALESCE(SUM(total_amount),0) r FROM orders"))['r'];

$recent_users = mysqli_query($conn, "SELECT * FROM users ORDER BY created_at DESC LIMIT 5");

include '../includes/header.php';
?>

<h2 class="section-title">Admin Overview</h2>

<div class="stats-grid">
    <div class="stat-card"><div class="num"><?php echo $user_count; ?></div><div class="label">Total Users</div></div>
    <div class="stat-card"><div class="num"><?php echo $seller_count; ?></div><div class="label">Sellers</div></div>
    <div class="stat-card"><div class="num"><?php echo $customer_count; ?></div><div class="label">Customers</div></div>
    <div class="stat-card"><div class="num"><?php echo $product_count; ?></div><div class="label">Products Listed</div></div>
    <div class="stat-card"><div class="num"><?php echo $order_count; ?></div><div class="label">Orders</div></div>
    <div class="stat-card"><div class="num"><?php echo rwf($revenue); ?></div><div class="label">Total Sales</div></div>
</div>

<div style="display:flex; gap:12px; margin-bottom:30px; flex-wrap:wrap;">
    <a href="manage_users.php" class="btn"><i class="fa-solid fa-users"></i> Manage Users</a>
    <a href="manage_products.php" class="btn btn-outline"><i class="fa-solid fa-box"></i> Manage Products</a>
</div>

<h2 class="section-title">Recently Registered</h2>
<div class="table-wrap">
<table>
    <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>
    <?php while ($u = mysqli_fetch_assoc($recent_users)): ?>
    <tr>
        <td><?php e($u['full_name']); ?></td>
        <td><?php e($u['email']); ?></td>
        <td><span class="badge badge-<?php echo $u['role']; ?>"><?php e($u['role']); ?></span></td>
        <td><?php echo date('M d, Y', strtotime($u['created_at'])); ?></td>
    </tr>
    <?php endwhile; ?>
</table>
</div>

<?php include '../includes/footer.php'; ?>
