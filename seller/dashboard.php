<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('seller');
$page_title = "Seller Dashboard";
$base = "../";

$uid = $_SESSION['user_id'];

$product_count = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COUNT(*) c FROM products WHERE seller_id=$uid"))['c'];
$sold_qty = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COALESCE(SUM(oi.quantity),0) s FROM order_items oi JOIN products p ON oi.product_id=p.id WHERE p.seller_id=$uid"))['s'];
$revenue = mysqli_fetch_assoc(mysqli_query($conn, "SELECT COALESCE(SUM(oi.quantity*oi.price),0) r FROM order_items oi JOIN products p ON oi.product_id=p.id WHERE p.seller_id=$uid"))['r'];

$my_products = mysqli_query($conn, "SELECT * FROM products WHERE seller_id=$uid ORDER BY created_at DESC LIMIT 5");

include '../includes/header.php';
?>

<h2 class="section-title">Welcome, <?php e($_SESSION['full_name']); ?></h2>

<div class="stats-grid">
    <div class="stat-card"><div class="num"><?php echo $product_count; ?></div><div class="label">My Products</div></div>
    <div class="stat-card"><div class="num"><?php echo $sold_qty; ?></div><div class="label">Units Sold</div></div>
    <div class="stat-card"><div class="num"><?php echo rwf($revenue); ?></div><div class="label">Total Revenue</div></div>
</div>

<div style="display:flex; gap:12px; margin-bottom:30px; flex-wrap:wrap;">
    <a href="add_product.php" class="btn"><i class="fa-solid fa-plus"></i> Add New Product</a>
    <a href="my_products.php" class="btn btn-outline"><i class="fa-solid fa-box"></i> Manage My Products</a>
</div>

<h2 class="section-title">Recently Added</h2>
<?php if (mysqli_num_rows($my_products) === 0): ?>
    <p style="color:var(--gray);">You haven't added any products yet.</p>
<?php else: ?>
<div class="table-wrap">
<table>
    <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th></tr>
    <?php while ($p = mysqli_fetch_assoc($my_products)): ?>
    <tr>
        <td><?php e($p['name']); ?></td>
        <td><?php e($p['category']); ?></td>
        <td><?php echo rwf($p['price']); ?></td>
        <td><?php echo $p['stock']; ?></td>
    </tr>
    <?php endwhile; ?>
</table>
</div>
<?php endif; ?>

<?php include '../includes/footer.php'; ?>
