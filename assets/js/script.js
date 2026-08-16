// Cedric E-Shop - front-end helper script

// Confirm before deleting something (used on admin/seller delete buttons)
document.addEventListener('click', function (e) {
    const target = e.target.closest('.confirm-delete');
    if (target) {
        const ok = confirm('Are you sure you want to delete this? This cannot be undone.');
        if (!ok) {
            e.preventDefault();
        }
    }
});

// Simple client-side check: password and confirm-password must match
document.addEventListener('submit', function (e) {
    const form = e.target;
    const pass = form.querySelector('[name="password"]');
    const confirm = form.querySelector('[name="confirm_password"]');
    if (pass && confirm && pass.value !== confirm.value) {
        e.preventDefault();
        alert('Passwords do not match. Please check and try again.');
    }
});

// Auto-hide alert boxes after a few seconds
window.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.alert').forEach(function (alertBox) {
        setTimeout(function () {
            alertBox.style.transition = 'opacity .5s';
            alertBox.style.opacity = '0';
            setTimeout(() => alertBox.remove(), 500);
        }, 4000);
    });
});
