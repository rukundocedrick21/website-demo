<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('seller');
$page_title = "Edit Product";
$base = "../";

$uid = $_SESSION['user_id'];
$id = (int)($_GET['id'] ?? 0);

$stmt = mysqli_prepare($conn, "SELECT * FROM products WHERE id=? AND seller_id=?");
mysqli_stmt_bind_param($stmt, "ii", $id, $uid);
mysqli_stmt_execute($stmt);
$product = mysqli_stmt_get_result($stmt)->fetch_assoc();

if (!$product) {
    header("Location: my_products.php");
    exit;
}

$error = "";
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $category = trim($_POST['category'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $price = (float)($_POST['price'] ?? 0);
    $stock = (int)($_POST['stock'] ?? 0);
    $location = trim($_POST['location'] ?? '');

    if ($name === '' || $category === '' || $price <= 0) {
        $error = "Please fill in the product name, category, and a valid price.";
    } else {
        $upd = mysqli_prepare($conn, "UPDATE products SET name=?, category=?, description=?, price=?, stock=?, location=? WHERE id=? AND seller_id=?");
        mysqli_stmt_bind_param($upd, "sssdisii", $name, $category, $description, $price, $stock, $location, $id, $uid);
        mysqli_stmt_execute($upd);
        header("Location: my_products.php");
        exit;
    }
}

include '../includes/header.php';
?>

<div class="form-card" style="max-width:560px;">
    <h2><i class="fa-solid fa-pen"></i> Edit Product</h2>
    <?php if ($error): ?><div class="alert alert-error"><?php e($error); ?></div><?php endif; ?>

    <form method="POST" action="edit_product.php?id=<?php echo $id; ?>">
        <div class="form-group">
            <label>Product Name</label>
            <input type="text" name="name" required value="<?php e($product['name']); ?>">
        </div>
        <div class="form-group">
            <label>Category</label>
            <input type="text" name="category" required value="<?php e($product['category']); ?>">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea name="description" rows="3"><?php e($product['description']); ?></textarea>
        </div>
        <div class="form-group">
            <label>Price (RWF)</label>
            <input type="number" name="price" min="1" step="1" required value="<?php e($product['price']); ?>">
        </div>
        <div class="form-group">
            <label>Stock Quantity</label>
            <input type="number" name="stock" min="0" step="1" value="<?php e($product['stock']); ?>">
        </div>
        <div class="form-group">
            <label>Location</label>
            <input type="text" name="location" value="<?php e($product['location']); ?>">
        </div>
        <button type="submit" class="btn btn-block">Save Changes</button>
    </form>
</div>

<?php include '../includes/footer.php'; ?>
