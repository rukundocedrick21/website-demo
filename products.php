<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
$page_title = "Products";
$base = "";

$category = trim($_GET['category'] ?? '');
$search = trim($_GET['q'] ?? '');

$sql = "SELECT * FROM products WHERE 1=1";
$params = [];
$types = "";

if ($category !== '') {
    $sql .= " AND category = ?";
    $params[] = $category;
    $types .= "s";
}
if ($search !== '') {
    $sql .= " AND name LIKE ?";
    $params[] = "%$search%";
    $types .= "s";
}
$sql .= " ORDER BY created_at DESC";

$stmt = mysqli_prepare($conn, $sql);
if ($types !== "") {
    mysqli_stmt_bind_param($stmt, $types, ...$params);
}
mysqli_stmt_execute($stmt);
$products = mysqli_stmt_get_result($stmt);

$cats = mysqli_query($conn, "SELECT DISTINCT category FROM products ORDER BY category");

include 'includes/header.php';
?>

<h2 class="section-title">All Products</h2>

<form method="GET" action="products.php" style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
    <input type="text" name="q" placeholder="Search products..." value="<?php e($search); ?>" style="flex:1; min-width:200px; padding:10px; border-radius:6px; border:1px solid #3a3a3a; background:#1e1e1e; color:#fff;">
    <?php if ($category !== ''): ?><input type="hidden" name="category" value="<?php e($category); ?>"><?php endif; ?>
    <button type="submit" class="btn"><i class="fa-solid fa-magnifying-glass"></i> Search</button>
</form>

<div class="categories">
    <a href="products.php" class="category-chip <?php echo $category === '' ? 'active' : ''; ?>">All</a>
    <?php while ($c = mysqli_fetch_assoc($cats)): ?>
        <a href="products.php?category=<?php echo urlencode($c['category']); ?>"
           class="category-chip <?php echo $category === $c['category'] ? 'active' : ''; ?>">
            <?php e($c['category']); ?>
        </a>
    <?php endwhile; ?>
</div>

<?php if (mysqli_num_rows($products) === 0): ?>
    <div class="alert alert-info">No products found. Try a different search or category.</div>
<?php else: ?>
<div class="product-grid">
    <?php while ($p = mysqli_fetch_assoc($products)): ?>
        <div class="product-card">
            <?php if (!empty($p['image']) && $p['image'] !== 'default.jpg' && file_exists(__DIR__ . '/assets/images/' . $p['image'])): ?>
                <div class="product-thumb" style="background-image:url('assets/images/<?php echo urlencode($p['image']); ?>'); background-size:cover; background-position:center; font-size:0;"></div>
            <?php else: ?>
                <div class="product-thumb"><i class="fa-solid fa-image"></i></div>
            <?php endif; ?>
            <div class="product-body">
                <span class="product-cat"><?php e($p['category']); ?></span>
                <span class="product-name"><?php e($p['name']); ?></span>
                <span class="product-price"><?php echo rwf($p['price']); ?></span>
                <div class="product-actions">
                    <a href="product_detail.php?id=<?php echo $p['id']; ?>" class="btn btn-outline btn-small">View</a>
                    <?php if (is_logged_in() && current_role() === 'customer'): ?>
                        <a href="cart_add.php?id=<?php echo $p['id']; ?>" class="btn btn-small"><i class="fa-solid fa-cart-plus"></i> Buy</a>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    <?php endwhile; ?>
</div>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>
