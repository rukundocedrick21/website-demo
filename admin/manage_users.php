<?php
require_once '../includes/db_connect.php';
require_once '../includes/functions.php';
require_role('admin');
$page_title = "Manage Users";
$base = "../";

$users = mysqli_query($conn, "SELECT * FROM users ORDER BY created_at DESC");

include '../includes/header.php';
?>

<h2 class="section-title"><i class="fa-solid fa-users"></i> Manage Users</h2>

<div class="table-wrap">
<table>
    <tr><th>Name</th><th>Email</th><th>Role</th><th>Location</th><th>Joined</th><th>Actions</th></tr>
    <?php while ($u = mysqli_fetch_assoc($users)): ?>
    <tr>
        <td><?php e($u['full_name']); ?></td>
        <td><?php e($u['email']); ?></td>
        <td><span class="badge badge-<?php echo $u['role']; ?>"><?php e($u['role']); ?></span></td>
        <td><?php e($u['location']); ?></td>
        <td><?php echo date('M d, Y', strtotime($u['created_at'])); ?></td>
        <td>
            <?php if ($u['role'] !== 'admin'): ?>
                <a href="delete_user.php?id=<?php echo $u['id']; ?>" class="btn btn-danger btn-small confirm-delete">Delete</a>
            <?php else: ?>
                <span style="color:var(--gray); font-size:.8rem;">Protected</span>
            <?php endif; ?>
        </td>
    </tr>
    <?php endwhile; ?>
</table>
</div>

<?php include '../includes/footer.php'; ?>
