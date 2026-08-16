<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
$page_title = "Home";
$base = "";

// Pull a handful of products to feature on the homepage
$featured = mysqli_query($conn, "SELECT * FROM products ORDER BY created_at DESC LIMIT 8");

// Distinct categories for the category chips
$cats = mysqli_query($conn, "SELECT DISTINCT category FROM products ORDER BY category");

include 'includes/header.php';
?>

<section class="hero">
    <h1>Shop Everything You Need, In One Place</h1>
    <p>Baseball gear, socks, iPhones, t-shirts, pants and more — from trusted local sellers in Rwanda.</p>
    <a href="products.php" class="btn">Browse Products</a>
</section>

<div class="categories">
    <a href="products.php" class="category-chip active">All</a>
    <?php while ($c = mysqli_fetch_assoc($cats)): ?>
        <a href="products.php?category=<?php echo urlencode($c['category']); ?>" class="category-chip">
            <?php e($c['category']); ?>
        </a>
    <?php endwhile; ?>
</div>

<h2 class="section-title">Latest Products</h2>
<div class="product-grid">
    <?php while ($p = mysqli_fetch_assoc($featured)): ?>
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
                </div>
            </div>
        </div>
    <?php endwhile; ?>
</div>

<?php include 'includes/footer.php'; ?>
