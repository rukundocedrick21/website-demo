<?php
// ============================================================
// Database connection
// Change these 4 values ONLY if your MySQL setup is different.
// Default XAMPP values are already set below.
// ============================================================
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = "";
$DB_NAME = "cedric_eshop";

$conn = mysqli_connect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error() .
        "<br>Make sure you imported database/schema.sql and that the database name is '$DB_NAME'.");
}
