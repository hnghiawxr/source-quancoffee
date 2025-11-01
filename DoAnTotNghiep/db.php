<?php
// db.php - kết nối MySQL (procedural)
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = ""; // mặc định XAMPP để trống
$DB_NAME = "quan_cafe";

// tạo kết nối
$connect = mysqli_connect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

// kiểm tra kết nối
if (!$connect) {
    die("Kết nối thất bại: " . mysqli_connect_error());
}

// thiết lập charset để tránh lỗi ký tự
mysqli_set_charset($connect, "utf8mb4");

// (tuỳ chọn) bạn có thể comment dòng test sau khi confirm kết nối
// echo "Kết nối DB thành công!";
?>