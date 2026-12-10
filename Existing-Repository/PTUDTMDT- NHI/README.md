# Đinh Thị Yến Nhi — Portfolio

Website portfolio/CV online cá nhân của **Đinh Thị Yến Nhi**, được xây dựng theo phong cách hiện đại, tinh tế và responsive trên máy tính, máy tính bảng và điện thoại.

## Xem trực tiếp

Mở file [`index.html`](./index.html) bằng trình duyệt để xem website.

## Tính năng

- Giao diện one-page với navbar cố định và cuộn mượt.
- Thiết kế responsive cho desktop và mobile.
- Các phần nội dung:
  - Giới thiệu cá nhân.
  - Học vấn và các dự án tiêu biểu.
  - Kinh nghiệm làm việc dạng timeline.
  - Kỹ năng chuyên môn và kỹ năng mềm.
  - Form liên hệ nhanh.
- Font chữ Google Fonts: **Be Vietnam Pro**.
- Icon từ Font Awesome.
- Hiệu ứng xuất hiện khi cuộn trang.
- Hiệu ứng chào mừng Ngày Nhà giáo Việt Nam 20/11:
  - Bong bóng đa hình dạng: tròn, trái tim, ngôi sao và bông hoa.
  - Hiệu ứng nổ thành hạt confetti khi click.
  - Popup lời chúc ngẫu nhiên.
  - Nhạc nền tạo bằng Web Audio API.
  - Giai điệu “Baby Shark” khi bong bóng phát nổ.
  - Nút bật/tắt nhạc nền nổi ở góc màn hình.

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần
- Google Fonts
- Font Awesome CDN
- Web Audio API

## Cấu trúc dự án

```text
.
├── index.html
└── README.md
```

Toàn bộ CSS và JavaScript đều được nhúng trực tiếp trong [`index.html`](./index.html), không cần cài đặt package hay framework.

## Chạy dự án

### Cách 1: Mở trực tiếp

Nhấp đúp vào file `index.html` hoặc kéo file vào trình duyệt.

### Cách 2: Chạy bằng Live Server

Nếu sử dụng Visual Studio Code:

1. Cài extension **Live Server**.
2. Mở thư mục dự án.
3. Nhấp chuột phải vào `index.html`.
4. Chọn **Open with Live Server**.

## Tùy chỉnh thông tin cá nhân

Mở [`index.html`](./index.html) và thay thế các nội dung placeholder sau:

- `[Năm bắt đầu]`
- `[Năm dự kiến tốt nghiệp]`
- `[Tên công ty]`
- `[Tên nhà máy]`
- `[Tên trường]`
- `[mm/yyyy]`
- `[X]` trong các số liệu KPI, khách hàng và thành viên nhóm.
- Email, số điện thoại, Zalo và đường dẫn LinkedIn.

Để sử dụng CV PDF thật, thay liên kết của nút **Tải CV PDF** bằng đường dẫn file PDF, ví dụ:

```html
<a href="./cv-dinh-thi-yen-nhi.pdf" class="btn btn-primary" download>
  <i class="fa-solid fa-download"></i> Tải CV PDF
</a>
```

## Triển khai lên GitHub Pages

1. Tạo một repository mới trên GitHub.
2. Đặt tên repository, ví dụ: `portfolio-dinh-thi-yen-nhi`.
3. Upload `index.html` và `README.md` lên repository.
4. Vào **Settings → Pages**.
5. Tại **Build and deployment**, chọn:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
6. Nhấn **Save** và chờ GitHub tạo đường dẫn website.

Sau khi triển khai, website thường có địa chỉ dạng:

```text
https://<username>.github.io/<repository-name>/
```

## Lưu ý về âm thanh

Trình duyệt thường chặn autoplay âm thanh. Vì vậy, nhạc nền sẽ bắt đầu sau lần tương tác đầu tiên của người dùng. Website không cần file MP3 bên ngoài cho các hiệu ứng âm thanh hiện tại.

## Bản quyền

Nội dung portfolio thuộc về **Đinh Thị Yến Nhi**. Vui lòng thay thế các thông tin placeholder trước khi công khai website.
