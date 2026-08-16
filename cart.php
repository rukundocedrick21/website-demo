<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
require_login();
$page_title = "My Cart";
$base = "";

$cart_items = [];
$total = 0;

if (!empty($_SESSION['cart'])) {
    $ids = array_keys($_SESSION['cart']);
    $ids_in = implode(',', array_map('intval', $ids));
    $res = mysqli_query($conn, "SELECT * FROM products WHERE id IN ($ids_in)");
    while ($p = mysqli_fetch_assoc($res)) {
        $qty = $_SESSION['cart'][$p['id']];
        $subtotal = $qty * $p['price'];
        $total += $subtotal;
        $cart_items[] = ['product' => $p, 'qty' => $qty, 'subtotal' => $subtotal];
    }
}

include 'includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-cart-shopping"></i> My Cart</h2>

<?php if (empty($cart_items)): ?>
    <div class="alert alert-info">Your cart is empty. <a href="products.php" style="color:var(--yellow);">Browse products</a> to add something.</div>
<?php else: ?>
<div class="table-wrap">
<table>
    <tr><th>Product</th><th>Category</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
    <?php foreach ($cart_items as $item): ?>
    <tr>
        <td><?php e($item['product']['name']); ?></td>
        <td><?php e($item['product']['category']); ?></td>
        <td><?php echo rwf($item['product']['price']); ?></td>
        <td><?php echo $item['qty']; ?></td>
        <td><?php echo rwf($item['subtotal']); ?></td>
        <td><a href="cart_remove.php?id=<?php echo $item['product']['id']; ?>" class="btn btn-danger btn-small confirm-delete">Remove</a></td>
    </tr>
    <?php endforeach; ?>
</table>
</div>

<div style="text-align:right; margin-top:20px;">
    <p style="font-size:1.3rem; margin-bottom:14px;">Total: <span style="color:var(--yellow); font-weight:800;"><?php echo rwf($total); ?></span></p>
    <a href="checkout.php" class="btn"><i class="fa-solid fa-credit-card"></i> Proceed to Checkout</a>
</div>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>
