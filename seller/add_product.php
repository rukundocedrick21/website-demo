<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('seller');
$page_title = "Add Product";
$base = "../";

$error = "";
$success = "";

// A fixed list keeps categories consistent across the site.
// Sellers can also type a new one if "Other" is chosen.
$category_options = ['Baseball', 'Socks', 'iPhones', 'T-Shirts', 'Pants', 'Shoes', 'Watches', 'Other'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $category = trim($_POST['category'] ?? '');
    if ($category === 'Other') {
        $category = trim($_POST['category_other'] ?? '');
    }
    $description = trim($_POST['description'] ?? '');
    $price = (float)($_POST['price'] ?? 0);
    $stock = (int)($_POST['stock'] ?? 0);
    $location = trim($_POST['location'] ?? '');

    if ($name === '' || $category === '' || $price <= 0) {
        $error = "Please fill in the product name, category, and a valid price.";
    } else {
        // Handle optional image upload
        $image_name = 'default.jpg';
        if (!empty($_FILES['image']['name'])) {
            $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
            $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
            if (in_array($ext, $allowed)) {
                $image_name = uniqid('prod_') . '.' . $ext;
                $upload_path = '../assets/images/' . $image_name;
                move_uploaded_file($_FILES['image']['tmp_name'], $upload_path);
            }
        }

        $stmt = mysqli_prepare($conn, "INSERT INTO products (seller_id, name, category, description, price, image, location, stock) VALUES (?,?,?,?,?,?,?,?)");
        mysqli_stmt_bind_param($stmt, "isssdssi", $_SESSION['user_id'], $name, $category, $description, $price, $image_name, $location, $stock);
        if (mysqli_stmt_execute($stmt)) {
            $success = "Product added successfully!";
        } else {
            $error = "Could not add product. Please try again.";
        }
    }
}

include '../includes/header.php';
?>

<div class="form-card" style="max-width:560px;">
    <h2><i class="fa-solid fa-plus"></i> Add New Product</h2>

    <?php if ($error): ?><div class="alert alert-error"><?php e($error); ?></div><?php endif; ?>
    <?php if ($success): ?><div class="alert alert-success"><?php e($success); ?> <a href="my_products.php">View my products</a></div><?php endif; ?>

    <form method="POST" action="add_product.php" enctype="multipart/form-data">
        <div class="form-group">
            <label>Product Name</label>
            <input type="text" name="name" required>
        </div>
        <div class="form-group">
            <label>Category</label>
            <select name="category" id="categorySelect" onchange="document.getElementById('otherCatBox').style.display = this.value === 'Other' ? 'block' : 'none';">
                <?php foreach ($category_options as $c): ?>
                    <option value="<?php echo $c; ?>"><?php echo $c; ?></option>
                <?php endforeach; ?>
            </select>
        </div>
        <div class="form-group" id="otherCatBox" style="display:none;">
            <label>New Category Name</label>
            <input type="text" name="category_other" placeholder="e.g. Bags">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea name="description" rows="3"></textarea>
        </div>
        <div class="form-group">
            <label>Price (RWF)</label>
            <input type="number" name="price" min="1" step="1" required>
        </div>
        <div class="form-group">
            <label>Stock Quantity</label>
            <input type="number" name="stock" min="0" step="1" value="10">
        </div>
        <div class="form-group">
            <label>Location</label>
            <input type="text" name="location" placeholder="e.g. Kigali">
        </div>
        <div class="form-group">
            <label>Product Photo (optional)</label>
            <input type="file" name="image" accept="image/*">
        </div>
        <button type="submit" class="btn btn-block">Add Product</button>
    </form>
</div>

<?php include '../includes/footer.php'; ?>
