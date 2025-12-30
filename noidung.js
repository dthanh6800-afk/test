// số lương truy cập-----------------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function() {
    // Hàm tăng số lượt truy cập cho mỗi trang
    function increaseVisitCount(pageName) {
        let currentCount = parseInt(localStorage.getItem(pageName)) || 0;  // Lấy số lượt truy cập hiện tại (hoặc 0 nếu chưa có)
        currentCount++;  
        localStorage.setItem(pageName, currentCount);  // Lưu số lượt truy cập vào localStorage
        document.getElementById(pageName + "VisitCount").textContent = 'Số lượt truy cập: ' + currentCount;  
    }

    // Lấy tên trang từ URL
    let pageName = window.location.pathname.split("/").pop().replace(".html", "");  

    // Gọi hàm tăng số lượt truy cập cho trang hiện tại
    increaseVisitCount(pageName);
});
// hàm tính thời gian----------------------------------------------------------------------------------------------------------------

function timeAgo(timeString) {
    const now = new Date();
    const postDate = new Date(timeString);
    const diffInSeconds = Math.floor((now - postDate) / 1000); // Chênh lệch thời gian tính theo giây

    // Nếu khác biệt dưới 1 phút
    if (diffInSeconds < 60) {
        return 'Vài giây trước';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    // Nếu khác biệt dưới 1 giờ
    if (diffInMinutes < 60) {
        return `${diffInMinutes} phút trước`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    // Nếu khác biệt dưới 1 ngày
    if (diffInHours < 24) {
        return `${diffInHours} giờ trước`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    // Nếu khác biệt dưới 1 tuần
    if (diffInDays < 7) {
        return `${diffInDays} ngày trước`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    // Nếu khác biệt dưới 1 tháng
    if (diffInWeeks < 4) {
        return `${diffInWeeks} tuần trước`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    // Nếu khác biệt dưới 1 năm
    if (diffInMonths < 12) {
        return `${diffInMonths} tháng trước`;
    }

    const diffInYears = Math.floor(diffInDays / 365);
    // Nếu khác biệt trên 1 năm
    return `${diffInYears} năm trước`;
}

// Áp dụng vào từng bài báo
document.querySelectorAll('.phannoidung').forEach(function(item) {
    const timeString = item.getAttribute('data-time'); // Lấy thời gian từ data-time
    const timeElement = item.querySelector('.time-ago'); // Vị trí cần hiển thị thời gian
    if (timeElement) {
        timeElement.textContent = timeAgo(timeString); // Hiển thị thời gian
    }
});



// login----------------------------------------------------------------------------------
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


