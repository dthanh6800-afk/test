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






// login--------------------------------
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
    
        // Lấy tất cả các phần tử nội dung trên trang (bao gồm cả ảnh và văn bản)
        const sections = document.querySelectorAll('.item, .item1, .item2, .item3, .item4, .phanchinh, .phannoidung,.item11,.item311,.item21'); // Các phần tử cần tìm kiếm
    
        let found = false;
    
        // Lặp qua tất cả các phần tử
        sections.forEach(function(section) {
            // Lấy nội dung văn bản và kiểm tra xem từ khóa có khớp không
            const textContent = section.innerText.toLowerCase();
            
            // Kiểm tra nếu phần tử chứa từ khóa tìm kiếm
            if (textContent.includes(query)) {
                section.style.display = 'block';  // Hiển thị phần tử
                found = true;
            } else {
                section.style.display = 'none';   // Ẩn phần tử nếu không chứa từ khóa
            }
        });
    
        // Nếu không tìm thấy kết quả, hiển thị thông báo
        if (!found) {
            alert('Không tìm thấy kết quả!');
        }
    }
    


        
        
    
      
    
    
