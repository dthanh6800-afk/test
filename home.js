// số lượng truy cập----------------------------------------------------------------------------------------------------------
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


// login-------------------------------------------------------------------------------------------------------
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


    

    // tìm kiếm--------------------------------------------------------------------------------------------------
    
    function searchContent() {
        // Lấy giá trị tìm kiếm từ input
        const query = document.getElementById('search-input').value.toLowerCase();
    
        // Lấy tất cả các phần tử nội dung trên trang
        const sections = document.querySelectorAll('section, h2, h3, h5, p'); // Bạn có thể thay đổi các phần tử để phù hợp với yêu cầu
    
        let found = false;
    
        // Lặp qua tất cả các phần tử
        sections.forEach(function(section) {
            // Lấy nội dung của phần tử
            const textContent = section.innerText.toLowerCase();
    
            // Kiểm tra xem từ khóa có trong nội dung không
            if (textContent.includes(query)) {
                section.style.display = 'block';  // Hiển thị phần tử
                found = true;
            } else {
                section.style.display = 'none';   // Ẩn phần tử
            }
        });
    
        // Nếu không tìm thấy, hiển thị thông báo
        if (!found) {
            alert('Không tìm thấy kết quả!');
        }
    }
    
// số lượng truy cập----------------------------------------------------------------------------------------------------------


        
        
    
      
    
    
