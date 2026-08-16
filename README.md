# Eco E-Shopping

A full e-commerce website built for the Mount Kigali University CAT 2 assignment.
Black & yellow theme, 3 user roles (Admin, Seller, Customer), and 20+ pages.

## What's included

- **Home page** with featured products and category browsing
- **Register / Login / Logout** with secure password hashing
- **Products page** with search + category filter
- **Product detail page** with customer reviews/comments
- **Shopping cart + Buy Now / Checkout** flow for customers
- **Customer dashboard** + order history
- **Seller dashboard** + add / edit / delete their own products (with photo upload)
- **Admin dashboard** + manage all users and all products
- Pre-loaded sample products: Baseball gear, Socks, iPhones, T-Shirts, Pants, Shoes, Watches

## Step-by-step setup (XAMPP)

1. **Copy the folder.** Copy the whole `cedric-e-shopping` folder into your XAMPP
   `htdocs` folder, so it looks like: `C:\xampp\htdocs\cedric-e-shopping`
   (on Mac: `/Applications/XAMPP/htdocs/cedric-e-shopping`)

2. **Start Apache and MySQL** in the XAMPP Control Panel.

3. **Create the database — this is the step that fixes your old error.**
   - Open `http://localhost/phpmyadmin`
   - Click **New** on the left to create a fresh, empty database (don't type a name here,
     just click **Import** next — the SQL file creates the database for you)
   - Click the **Import** tab (top menu, not inside a specific database)
   - Click **Choose File**, select `database/schema.sql` from this project
   - Click **Go**

   This file creates the `cedric_eshop` database and **all tables first**
   (`users`, `products`, `orders`, `order_items`, `comments`) **before** inserting
   any sample data — so you will not get the
   `Table 'products' doesn't exist` error again.

4. **Open the site:** go to `http://localhost/cedric-e-shopping/`

## Demo login accounts (already in the database)

| Role     | Email                  | Password      |
|----------|-------------------------|---------------|
| Admin    | admin@eshop.com          | admin123      |
| Seller   | seller@eshop.com         | seller123     |
| Customer | customer@eshop.com       | customer123   |

You can also register new Seller or Customer accounts from the Register page.

## If phpMyAdmin still shows a connection error

Open `includes/db_connect.php` and check these 4 lines match your MySQL setup
(the defaults below are correct for a normal XAMPP install):

```php
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = "";
$DB_NAME = "cedric_eshop";
```

## Putting this online (hosting)

To host this on the internet later, you need:
1. A hosting provider that supports **PHP + MySQL** (e.g. InfinityFree, 000webhost,
   Hostinger, or a VPS).
2. Upload all these files via FTP or the host's File Manager.
3. Create a MySQL database on the host's control panel (e.g. cPanel), then import
   `database/schema.sql` the same way you did in phpMyAdmin.
4. Update `includes/db_connect.php` with the database host, username, password,
   and database name your hosting provider gives you (these are usually different
   from `localhost` / `root` once you're online).
5. Point your domain to the folder where you uploaded the files.

## Project structure

```
cedric-e-shopping/
  database/schema.sql        <- import this first
  includes/                  <- db connection, header, footer, helper functions
  assets/css/style.css       <- black & yellow theme
  assets/js/script.js
  assets/images/             <- seller-uploaded product photos land here
  index.php, login.php, register.php, logout.php
  products.php, product_detail.php
  cart.php, cart_add.php, cart_remove.php, checkout.php, order_success.php
  customer/  (dashboard.php, my_orders.php)
  seller/    (dashboard.php, add_product.php, my_products.php, edit_product.php, delete_product.php)
  admin/     (dashboard.php, manage_users.php, delete_user.php, manage_products.php, delete_product.php)
```
