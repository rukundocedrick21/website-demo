<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('customer');
$page_title = "My Orders";
$base = "../";

$uid = $_SESSION['user_id'];
$orders = mysqli_query($conn, "SELECT * FROM orders WHERE customer_id=$uid ORDER BY created_at DESC");

include '../includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-receipt"></i> My Orders</h2>

<?php if (mysqli_num_rows($orders) === 0): ?>
    <div class="alert alert-info">No orders yet. <a href="../products.php" style="color:var(--yellow);">Start shopping</a>.</div>
<?php endif; ?>

<?php while ($o = mysqli_fetch_assoc($orders)): ?>
    <div class="table-wrap" style="margin-bottom:20px;">
        <table>
            <tr>
                <th colspan="3">
                    Order #<?php echo $o['id']; ?> &mdash;
                    <?php echo date('M d, Y H:i', strtotime($o['created_at'])); ?> &mdash;
                    Status: <?php e($o['status']); ?>
                </th>
            </tr>
            <tr><th>Product</th><th>Qty</th><th>Price</th></tr>
            <?php
            $items = mysqli_query($conn, "SELECT oi.*, p.name FROM order_items oi JOIN products p ON oi.product_id = p.id WHERE oi.order_id = {$o['id']}");
            while ($it = mysqli_fetch_assoc($items)):
            ?>
            <tr>
                <td><?php e($it['name']); ?></td>
                <td><?php echo $it['quantity']; ?></td>
                <td><?php echo rwf($it['price']); ?></td>
            </tr>
            <?php endwhile; ?>
            <tr>
                <td colspan="2" style="text-align:right; font-weight:700;">Total</td>
                <td style="color:var(--yellow); font-weight:800;"><?php echo rwf($o['total_amount']); ?></td>
            </tr>
        </table>
    </div>
<?php endwhile; ?>

<?php include '../includes/footer.php'; ?>
