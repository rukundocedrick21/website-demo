<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
$page_title = "Login";
$base = "";

$error = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    $stmt = mysqli_prepare($conn, "SELECT id, full_name, password, role FROM users WHERE email = ?");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $user = mysqli_fetch_assoc($result);

    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['full_name'] = $user['full_name'];
        $_SESSION['role'] = $user['role'];

        if ($user['role'] === 'admin') {
            header("Location: admin/dashboard.php");
        } elseif ($user['role'] === 'seller') {
            header("Location: seller/dashboard.php");
        } else {
            header("Location: customer/dashboard.php");
        }
        exit;
    } else {
        $error = "Incorrect email or password.";
    }
}

include 'includes/header.php';
?>

<div class="form-card">
    <h2><i class="fa-solid fa-right-to-bracket"></i> Login</h2>

    <?php if ($error): ?><div class="alert alert-error"><?php e($error); ?></div><?php endif; ?>

    <div class="alert alert-info" style="font-size:.85rem;">
        Demo accounts &mdash; Admin: admin@eshop.com / admin123 &nbsp;|&nbsp;
        Seller: seller@eshop.com / seller123 &nbsp;|&nbsp;
        Customer: customer@eshop.com / customer123
    </div>

    <form method="POST" action="login.php">
        <div class="form-group">
            <label>Email</label>
            <input type="email" name="email" required value="<?php e($_POST['email'] ?? ''); ?>">
        </div>
        <div class="form-group">
            <label>Password</label>
            <input type="password" name="password" required>
        </div>
        <button type="submit" class="btn btn-block">Login</button>
    </form>

    <p class="form-footer-text">Don't have an account? <a href="register.php">Register here</a></p>
</div>

<?php include 'includes/footer.php'; ?>
