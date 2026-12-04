# 💻 JavaScript Labs – Phát triển ứng dụng Thương mại điện tử

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-0f4c5c?style=for-the-badge&logo=github)](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/)
[![Course](https://img.shields.io/badge/Môn%20học-Phát%20triển%20ứng%20dụng%20TMĐT-e36f4c?style=for-the-badge)](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/#showcase)
[![Labs](https://img.shields.io/badge/Nội%20dung-Lab%2008%20%E2%80%A2%20Lab%2009%20%E2%80%A2%20Lab%2010-1f7a8c?style=for-the-badge)](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/#exercise)

> **Trang chủ trực tuyến (GitHub Pages):** 👉[https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/)

---

## 👤 1. Thông tin sinh viên

| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Đinh Thị Yến Nhi |
| **Mã số sinh viên (MSSV)** | `88242020348` |
| **Lớp học phần** | `V124TP2EE1` – Phát triển ứng dụng Thương mại điện tử (UEH) |
| **GitHub cá nhân** | [https://github.com/yeninhidinh](https://github.com/yeninhidinh) |
| **GitHub Pages (Demo)** | [https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/) |

---

## 🎯 2. Mục tiêu thực hiện 03 bài Lab

Thư mục **`JavaScript-Labs`** lưu trữ toàn bộ mã nguồn, tài nguyên và trang chủ Portfolio tổng hợp quá trình thực hành lập trình phía trình duyệt (Client-side) qua 03 bài Lab:

1. **Xây dựng nền tảng tư duy JavaScript:** Nắm vững cú pháp cơ bản, cách quản lý biến, hàm, mảng, đối tượng và sinh nội dung động kết hợp HTML/CSS.
2. **Làm chủ thao tác DOM & xử lý sự kiện:** Hiểu rõ cấu trúc cây DOM, vòng đời tải trang và khả năng phản hồi linh hoạt các thao tác người dùng (`click`, `mouseover`, `focus`, `blur`, `submit`) kèm kiểm tra dữ liệu biểu mẫu.
3. **Ứng dụng thư viện jQuery & giao tiếp bất đồng bộ:** Tối ưu thao tác DOM bằng bộ chọn CSS ngắn gọn, xây dựng hiệu ứng chuyển động mượt mà và tải dữ liệu JSON từ API qua `$.get()` và đối tượng `jqXHR`.
4. **Vận dụng vào thực tế Thương mại điện tử:** Tích hợp sản phẩm demo cửa hàng trực tuyến mini ngay trên trang chủ với giỏ hàng động, khung phóng to ảnh sản phẩm và biểu mẫu thanh toán có kiểm lỗi thời gian thực.

---

## 📁 3. Cấu trúc thư mục

```text
JavaScript-Labs/
├── index.html                              # Trang chủ Portfolio & Demo TMĐT
├── README.md                               # Tài liệu mô tả repository
├── 88242020348_DinhThiYenNhi_JavaScript_Labs.docx
├── css/
│   └── style.css                           # Định dạng trang chủ
├── images/
│   ├── avatar.jpg
│   ├── ban-phim-co.jpg
│   ├── chuot-cong-thai-hoc.jpg
│   ├── den-ban-chong-can.jpg
│   └── gia-do-laptop.jpg
├── Lab08/                                  # Lab 08 – JavaScript Foundations
│   ├── Lab08.pdf
│   ├── README.md
│   ├── exercise.html
│   ├── lab08-walkthrough02.html
│   ├── lab08-walkthrough06.html
│   ├── lab08-walkthrough07.html
│   ├── lab08-walkthrough08.html
│   ├── lab08-walkthrough09.html
│   ├── lab08-walkthrough10.html
│   ├── lab08-walkthrough11.html
│   ├── css/                                # lab08.css, theme.css, post-background.jpg
│   ├── flags/                              # Cờ quốc gia dùng trong bài thực hành
│   ├── images/travel/                      # Hình ảnh du lịch
│   └── js/                                 # JavaScript cơ bản và dữ liệu du lịch
├── Lab09/                                  # Lab 09 – DOM and Events
│   ├── Lab09.pdf
│   ├── README.md
│   ├── lab09-walkthrough01.html
│   ├── lab09-walkthrough02.html
│   ├── lab09-walkthrough03.html
│   ├── lab09-walkthrough04.html
│   ├── lab09-walkthrough05.html
│   ├── lab09-walkthrough07.html
│   ├── lab09-walkthrough08.html
│   ├── css/
│   ├── flags/
│   ├── images/
│   │   ├── art/
│   │   └── *.jpg
│   └── js/
└── Lab10/                                  # Lab 10 – jQuery
    ├── Lab10.pdf
    ├── README.md
    ├── lab10-walkthrough01.html
    ├── lab10-walkthrough03.html
    ├── lab10-walkthrough04.html
    ├── lab10-walkthrough05.html
    ├── lab10-walkthrough06.html
    ├── lab10-walkthrough07.html
    ├── lab10-walkthrough08.html
    ├── lab10-walkthrough09.html
    ├── lab10-walkthrough10.html
    ├── css/
    │   ├── consume.css
    │   ├── effects.css
    │   ├── lab10.css
    │   └── popover.css
    ├── images/
    │   ├── art/
    │   └── travel/
    └── js/                                 # jQuery và các script bài thực hành
```

---

## 📚 4. Mô tả ngắn gọn nội dung từng Lab

### 🔹 Lab 08 – JavaScript 1: Language Foundations
* Nhúng mã JavaScript vào trang HTML (Embedded & External) và sử dụng Browser Console để kiểm tra biểu thức.
* Thực hành biến, kiểu dữ liệu, cấu trúc rẽ nhánh (`if/else`), vòng lặp (`for`, `while`).
* Xử lý dữ liệu với các đối tượng dựng sẵn (`String`, `Date`, `Math`), tổ chức mảng (`Array`), đối tượng (`Object`) và xây dựng hàm (`Function`) tái sử dụng.

### 🔹 Lab 09 – JavaScript 2: DOM and Events
* Truy xuất và điều hướng phần tử trên cây DOM (`getElementById`, `querySelector`, quan hệ cha – con – anh em).
* Thay đổi nội dung, thuộc tính, kiểu hiển thị CSS và tạo/thêm/xóa phần tử HTML động (`createElement`, `appendChild`, `removeChild`).
* Lắng nghe sự kiện (`click`, `mouseover`, `mouseout`, `load`), gỡ lỗi bằng Breakpoint trên DevTools và kiểm tra tính hợp lệ dữ liệu Form (`preventDefault()`).

### 🔹 Lab 10 – JavaScript 3: jQuery
* Tích hợp thư viện jQuery và sử dụng bộ chọn CSS cơ bản lẫn nâng cao để truy xuất phần tử nhanh chóng.
* Xâu chuỗi phương thức, gắn/hủy sự kiện với `.on()`, `.off()` và chèn phần tử DOM (`.append()`, `.after()`).
* Tạo hiệu ứng mờ, trượt và hoạt ảnh (`fadeToggle`, `slideToggle`, `.animate()`), đồng thời gửi yêu cầu `GET` bất đồng bộ qua `$.get()` và xử lý trạng thái trả về bằng `jqXHR` (`.done()`, `.fail()`, `.always()`).

---

## 🚀 5. Hướng dẫn truy cập các bài thực hành

### Cách 1: Truy cập trực tuyến qua GitHub Pages (Khuyên dùng)
1. Mở trình duyệt và truy cập đường dẫn: **[https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/](https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs/)**
2. Tại thanh điều hướng trên cùng hoặc mục **Danh sách và liên kết đầy đủ các bài Lab**, nhấp chọn trực tiếp vào từng bài con của **Lab 08**, **Lab 09** hoặc **Lab 10** để xem kết quả chạy thực tế.
3. Kéo xuống mục **Sản phẩm thực tế** để trải nghiệm trực tiếp ứng dụng mini Thương mại điện tử (phóng to ảnh sản phẩm, lọc danh mục, giỏ hàng động và kiểm lỗi biểu mẫu đặt hàng).

### Cách 2: Chạy trực tiếp trên máy cá nhân (Local)
1. Clone hoặc tải repository về máy:
   ```bash
   git clone https://yeninhidinh.github.io/JS/Existing-Repository/JavaScript-Labs.git
   ```
2. Mở thư mục `JavaScript-Labs` bằng **Visual Studio Code**.
3. Chuột phải vào tệp `index.html` và chọn **Open with Live Server** (khuyên dùng để các yêu cầu bất đồng bộ và tải dữ liệu JSON hoạt động đầy đủ), sau đó điều hướng đến từng bài Lab từ trang chủ.