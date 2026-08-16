<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('admin');
$page_title = "Manage Products";
$base = "../";

$products = mysqli_query($conn, "SELECT p.*, u.full_name AS seller_name FROM products p
                                  JOIN users u ON p.seller_id = u.id
                                  ORDER BY p.created_at DESC");

include '../includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-box"></i> Manage Products</h2>

<div class="table-wrap">
<table>
    <tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Seller</th><th>Actions</th></tr>
    <?php while ($p = mysqli_fetch_assoc($products)): ?>
    <tr>
        <td><?php e($p['name']); ?></td>
        <td><?php e($p['category']); ?></td>
        <td><?php echo rwf($p['price']); ?></td>
        <td><?php echo $p['stock']; ?></td>
        <td><?php e($p['seller_name']); ?></td>
        <td><a href="delete_product.php?id=<?php echo $p['id']; ?>" class="btn btn-danger btn-small confirm-delete">Delete</a></td>
    </tr>
    <?php endwhile; ?>
</table>
</div>

<?php include '../includes/footer.php'; ?>
