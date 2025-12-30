function toggleForms() {
    var loginForm = document.getElementById("loginForm");
    var signupForm = document.getElementById("signupForm");

    // Chuyển đổi giữa form đăng nhập và đăng ký
    if (loginForm.style.display === "none") {
        loginForm.style.display = "block";
        signupForm.style.display = "none";
    } else {
        loginForm.style.display = "none";
        signupForm.style.display = "block";
    }
}

function signup() {
    var username = document.getElementById("newUsername").value;
    var password = document.getElementById("newPassword").value;

    // Kiểm tra nếu tài khoản đã được tạo
    if (localStorage.getItem(username)) {
        alert("Tài khoản đã tồn tại!");
        return;
    }

    // Lưu tài khoản mới vào localStorage
    localStorage.setItem(username, password);
    alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
    toggleForms();
}

function login() {
    var username = document.getElementById("loginUsername").value;
    var password = document.getElementById("loginPassword").value;

    // Kiểm tra tài khoản và mật khẩu
    var storedPassword = localStorage.getItem(username);
    if (storedPassword && storedPassword === password) {
        // Lưu tên người dùng vào localStorage và chuyển hướng
        localStorage.setItem('loggedInUser', username);
        window.location.href = 'home.html'; // Chuyển đến trang home
    } else {
        alert("Tài khoản hoặc mật khẩu sai!");
    }
}
