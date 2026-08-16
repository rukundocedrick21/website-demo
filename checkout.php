<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
require_login();
$page_title = "Checkout";
$base = "";

if (current_role() !== 'customer') {
    header("Location: index.php");
    exit;
}

if (empty($_SESSION['cart'])) {
    header("Location: cart.php");
    exit;
}

$ids = array_keys($_SESSION['cart']);
$ids_in = implode(',', array_map('intval', $ids));
$res = mysqli_query($conn, "SELECT * FROM products WHERE id IN ($ids_in)");
$cart_items = [];
$total = 0;
while ($p = mysqli_fetch_assoc($res)) {
    $qty = $_SESSION['cart'][$p['id']];
    $subtotal = $qty * $p['price'];
    $total += $subtotal;
    $cart_items[] = ['product' => $p, 'qty' => $qty, 'subtotal' => $subtotal];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    mysqli_begin_transaction($conn);
    try {
        $stmt = mysqli_prepare($conn, "INSERT INTO orders (customer_id, total_amount, status) VALUES (?,?, 'Pending')");
        mysqli_stmt_bind_param($stmt, "id", $_SESSION['user_id'], $total);
        mysqli_stmt_execute($stmt);
        $order_id = mysqli_insert_id($conn);

        $item_stmt = mysqli_prepare($conn, "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?,?,?,?)");
        foreach ($cart_items as $item) {
            $pid = $item['product']['id'];
            $qty = $item['qty'];
            $price = $item['product']['price'];
            mysqli_stmt_bind_param($item_stmt, "iiid", $order_id, $pid, $qty, $price);
            mysqli_stmt_execute($item_stmt);
        }

        mysqli_commit($conn);
        $_SESSION['cart'] = [];
        header("Location: order_success.php?order_id=$order_id");
        exit;
    } catch (Exception $e) {
        mysqli_rollback($conn);
        $error = "Something went wrong placing your order. Please try again.";
    }
}

include 'includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-credit-card"></i> Checkout</h2>

<?php if (isset($error)): ?><div class="alert alert-error"><?php e($error); ?></div><?php endif; ?>

<div class="table-wrap">
<table>
    <tr><th>Product</th><th>Qty</th><th>Subtotal</th></tr>
    <?php foreach ($cart_items as $item): ?>
    <tr>
        <td><?php e($item['product']['name']); ?></td>
        <td><?php echo $item['qty']; ?></td>
        <td><?php echo rwf($item['subtotal']); ?></td>
    </tr>
    <?php endforeach; ?>
</table>
</div>

<p style="font-size:1.3rem; text-align:right; margin:20px 0;">
    Total: <span style="color:var(--yellow); font-weight:800;"><?php echo rwf($total); ?></span>
</p>

<form method="POST" action="checkout.php" style="text-align:right;">
    <button type="submit" class="btn"><i class="fa-solid fa-check"></i> Place Order</button>
</form>

<?php include 'includes/footer.php'; ?>
