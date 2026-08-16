<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('seller');
$page_title = "My Products";
$base = "../";

$uid = $_SESSION['user_id'];
$products = mysqli_query($conn, "SELECT * FROM products WHERE seller_id=$uid ORDER BY created_at DESC");

include '../includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-box"></i> My Products</h2>
<a href="add_product.php" class="btn" style="margin-bottom:20px;"><i class="fa-solid fa-plus"></i> Add New Product</a>

<?php if (mysqli_num_rows($products) === 0): ?>
    <div class="alert alert-info">You haven't listed any products yet.</div>
<?php else: ?>
<div class="table-wrap">
<table>
    <tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
    <?php while ($p = mysqli_fetch_assoc($products)): ?>
    <tr>
        <td><?php e($p['name']); ?></td>
        <td><?php e($p['category']); ?></td>
        <td><?php echo rwf($p['price']); ?></td>
        <td><?php echo $p['stock']; ?></td>
        <td>
            <a href="edit_product.php?id=<?php echo $p['id']; ?>" class="btn btn-outline btn-small">Edit</a>
            <a href="delete_product.php?id=<?php echo $p['id']; ?>" class="btn btn-danger btn-small confirm-delete">Delete</a>
        </td>
    </tr>
    <?php endwhile; ?>
</table>
</div>
<?php endif; ?>

<?php include '../includes/footer.php'; ?>
