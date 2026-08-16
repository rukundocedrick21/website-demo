<?php
require_once 'includes/db_connect.php';
require_once 'includes/functions.php';
$page_title = "Register";
$base = "";

$error = "";
$success = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $full_name = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';
    $role = $_POST['role'] ?? 'customer';
    $location = trim($_POST['location'] ?? '');

    if (!in_array($role, ['seller', 'customer'])) {
        $role = 'customer'; // nobody can register as admin from this form
    }

    if ($full_name === '' || $email === '' || $password === '') {
        $error = "Please fill in all required fields.";
    } elseif ($password !== $confirm_password) {
        $error = "Passwords do not match.";
    } elseif (strlen($password) < 6) {
        $error = "Password must be at least 6 characters.";
    } else {
        // check if email already used
        $stmt = mysqli_prepare($conn, "SELECT id FROM users WHERE email = ?");
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_store_result($stmt);

        if (mysqli_stmt_num_rows($stmt) > 0) {
            $error = "An account with that email already exists.";
        } else {
            $hashed = password_hash($password, PASSWORD_DEFAULT);
            $insert = mysqli_prepare($conn, "INSERT INTO users (full_name, email, password, role, location) VALUES (?,?,?,?,?)");
            mysqli_stmt_bind_param($insert, "sssss", $full_name, $email, $hashed, $role, $location);
            if (mysqli_stmt_execute($insert)) {
                $success = "Account created! You can now log in.";
            } else {
                $error = "Something went wrong. Please try again.";
            }
        }
    }
}

include 'includes/header.php';
?>

<div class="form-card">
    <h2><i class="fa-solid fa-user-plus"></i> Create an Account</h2>

    <?php if ($error): ?><div class="alert alert-error"><?php e($error); ?></div><?php endif; ?>
    <?php if ($success): ?><div class="alert alert-success"><?php e($success); ?> <a href="login.php">Go to Login</a></div><?php endif; ?>

    <form method="POST" action="register.php">
        <div class="form-group">
            <label>Full Name</label>
            <input type="text" name="full_name" required value="<?php e($_POST['full_name'] ?? ''); ?>">
        </div>
        <div class="form-group">
            <label>Email</label>
            <input type="email" name="email" required value="<?php e($_POST['email'] ?? ''); ?>">
        </div>
        <div class="form-group">
            <label>I want to register as</label>
            <select name="role">
                <option value="customer">Customer (buy products)</option>
                <option value="seller">Seller (sell products)</option>
            </select>
        </div>
        <div class="form-group">
            <label>Location</label>
            <input type="text" name="location" placeholder="e.g. Kigali" value="<?php e($_POST['location'] ?? ''); ?>">
        </div>
        <div class="form-group">
            <label>Password</label>
            <input type="password" name="password" required>
        </div>
        <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" name="confirm_password" required>
        </div>
        <button type="submit" class="btn btn-block">Register</button>
    </form>

    <p class="form-footer-text">Already have an account? <a href="login.php">Login here</a></p>
</div>

<?php include 'includes/footer.php'; ?>
