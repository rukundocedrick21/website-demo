<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
$base = "";

$id = (int)($_GET['id'] ?? 0);

$stmt = mysqli_prepare($conn, "SELECT p.*, u.full_name AS seller_name, u.location AS seller_location
                                FROM products p JOIN users u ON p.seller_id = u.id
                                WHERE p.id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);
$product = mysqli_stmt_get_result($stmt)->fetch_assoc();

if (!$product) {
    header("Location: products.php");
    exit;
}
$page_title = $product['name'];

// Handle a new comment being submitted
$comment_error = "";
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['comment'])) {
    if (!is_logged_in() || current_role() !== 'customer') {
        $comment_error = "Please log in as a customer to leave a comment.";
    } else {
        $text = trim($_POST['comment']);
        $rating = (int)($_POST['rating'] ?? 5);
        if ($text !== '') {
            $ins = mysqli_prepare($conn, "INSERT INTO comments (product_id, customer_id, comment, rating) VALUES (?,?,?,?)");
            mysqli_stmt_bind_param($ins, "iisi", $id, $_SESSION['user_id'], $text, $rating);
            mysqli_stmt_execute($ins);
            header("Location: product_detail.php?id=$id#comments");
            exit;
        }
    }
}

$comments = mysqli_query($conn, "SELECT c.*, u.full_name FROM comments c JOIN users u ON c.customer_id = u.id
                                  WHERE c.product_id = $id ORDER BY c.created_at DESC");

include 'includes/header.php';
?>

<a href="products.php" style="color:var(--yellow); font-size:.9rem;">&larr; Back to Products</a>

<div style="display:grid; grid-template-columns: 1fr 1.2fr; gap:30px; margin-top:20px;" class="detail-grid">
    <?php if (!empty($product['image']) && $product['image'] !== 'default.jpg' && file_exists(__DIR__ . '/assets/images/' . $product['image'])): ?>
        <div class="product-thumb" style="height:320px; border-radius:12px; background-image:url('assets/images/<?php echo urlencode($product['image']); ?>'); background-size:cover; background-position:center; font-size:0;"></div>
    <?php else: ?>
        <div class="product-thumb" style="height:320px; border-radius:12px; font-size:5rem;"><i class="fa-solid fa-image"></i></div>
    <?php endif; ?>
    <div>
        <span class="product-cat"><?php e($product['category']); ?></span>
        <h1 style="margin:8px 0; color:var(--white);"><?php e($product['name']); ?></h1>
        <p class="product-price" style="font-size:1.6rem;"><?php echo rwf($product['price']); ?></p>
        <p style="color:var(--gray); margin:16px 0;"><?php e($product['description']); ?></p>
        <p style="font-size:.9rem; color:var(--gray);"><i class="fa-solid fa-location-dot"></i> <?php e($product['location']); ?> &nbsp; | &nbsp; Stock: <?php e($product['stock']); ?></p>
        <p style="font-size:.9rem; color:var(--gray); margin-bottom:20px;"><i class="fa-solid fa-store"></i> Sold by <?php e($product['seller_name']); ?></p>

        <?php if (is_logged_in() && current_role() === 'customer'): ?>
            <a href="cart_add.php?id=<?php echo $product['id']; ?>" class="btn"><i class="fa-solid fa-cart-plus"></i> Buy Now</a>
        <?php elseif (!is_logged_in()): ?>
            <a href="login.php" class="btn">Login to Buy</a>
        <?php endif; ?>
    </div>
</div>

<h2 class="section-title" id="comments">Customer Reviews</h2>

<?php if ($comment_error): ?><div class="alert alert-error"><?php e($comment_error); ?></div><?php endif; ?>

<?php if (is_logged_in() && current_role() === 'customer'): ?>
<form method="POST" action="product_detail.php?id=<?php echo $id; ?>#comments" class="form-card" style="max-width:100%; margin-bottom:24px;">
    <div class="form-group">
        <label>Your Rating</label>
        <select name="rating">
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Good</option>
            <option value="3">3 - Average</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Bad</option>
        </select>
    </div>
    <div class="form-group">
        <label>Comment on product quality</label>
        <textarea name="comment" rows="3" required placeholder="Share your experience with this product..."></textarea>
    </div>
    <button type="submit" class="btn">Post Comment</button>
</form>
<?php endif; ?>

<?php if (mysqli_num_rows($comments) === 0): ?>
    <p style="color:var(--gray);">No reviews yet. Be the first to comment!</p>
<?php else: ?>
    <?php while ($c = mysqli_fetch_assoc($comments)): ?>
        <div class="comment">
            <div class="who"><?php e($c['full_name']); ?> <span class="stars"><?php echo str_repeat('★', (int)$c['rating']); ?></span></div>
            <div><?php e($c['comment']); ?></div>
        </div>
    <?php endwhile; ?>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>
