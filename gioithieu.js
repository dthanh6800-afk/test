window.onload = function() {
    var username = localStorage.getItem('loggedInUser');
    
    if (username) {
        // Nếu người dùng đã đăng nhập, hiển thị tên và nút đăng xuất
        document.getElementById('userMenu').style.display = 'none';
        document.getElementById('welcomeMessage').style.display = 'inline';
        document.getElementById('usernameDisplay').textContent = username;
    } else {
        // Nếu chưa đăng nhập, hiển thị nút Đăng Nhập
        document.getElementById('loginButton').style.display = 'inline';
        document.getElementById('welcomeMessage').style.display = 'none';
    }
};

function logout() {
    // Xóa thông tin người dùng khỏi localStorage và chuyển hướng về trang đăng nhập
    localStorage.removeItem('loggedInUser');
    window.location.href = 'home.html'; // Chuyển hướng về trang chủ sau khi đăng xuất
}



    






document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Ngừng gửi form để xử lý qua JavaScript

    // Lấy dữ liệu từ form
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Kiểm tra xem người dùng có điền đầy đủ thông tin không
    if (name && email && message) {
        // Thực hiện xử lý gửi form (ví dụ gửi email hoặc lưu dữ liệu)
        alert("Cảm ơn bạn đã gửi thông tin! Chúng tôi sẽ liên hệ lại sớm.");
        
        // Reset form sau khi gửi
        document.getElementById("contact-form").reset();
    } else {
        alert("Vui lòng điền đầy đủ thông tin.");
    }
});
