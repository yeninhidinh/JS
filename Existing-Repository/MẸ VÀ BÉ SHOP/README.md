# Mẹ & Bé Shop

> Giao diện thương mại điện tử mẫu dành cho ngành hàng mẹ và bé, được xây dựng hoàn toàn bằng HTML, CSS và JavaScript.

Đây là một website tĩnh mô phỏng trải nghiệm mua sắm cơ bản: khám phá danh mục, xem khuyến mãi, lọc sản phẩm, xem chi tiết, đánh giá, tăng số lượng trong giỏ và theo dõi trạng thái đơn hàng.

---

## Mục lục

- [Tổng quan](#tổng-quan)
- [Chức năng chính](#chức-năng-chính)
- [Các trang trong dự án](#các-trang-trong-dự-án)
- [Luồng sử dụng](#luồng-sử-dụng)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Chạy dự án](#chạy-dự-án)
- [Hành vi tương tác](#hành-vị-tương-tác)
- [Dữ liệu mẫu](#dữ-liệu-mẫu)
- [Màn hình và bố cục](#màn-hình-và-bố-cục)
- [Ghi chú và giới hạn](#ghi-chú-và-giới-hạn)

---

## Tổng quan

**Mẹ & Bé Shop** là bài tập giao diện ecommerce responsive với phong cách bán hàng mẹ và bé. Dự án tập trung vào việc trình bày sản phẩm trực quan, tạo cảm giác thương mại điện tử thật và cung cấp tương tác phía client.

Điểm nổi bật:

- Giao diện màu hồng chủ đạo, sạch sẽ và dễ nhìn.
- Phân trang trang chủ, chi tiết sản phẩm và trạng thái đơn hàng.
- Bố cục Bootstrap 3 responsive cho mobile, tablet và desktop.
- Liên kết trang qua tham số `id` để thay đổi dữ liệu chi tiết.
- Tương tác lọc danh mục, thêm giỏ hàng, phóng to ảnh và chọn tùy chọn sản phẩm.
- Không cần database, API hoặc framework build.

---

## Chức năng chính

### 1. Trang chủ – khám phá sản phẩm

- Thanh điều hướng đồng nhất giữa các trang.
- Logo thương hiệu và ô tìm kiếm trên desktop/mobile.
- Carousel quảng cáo hiển thị 3 sản phẩm nổi bật.
- Danh sách danh mục có số lượng sản phẩm.
- Lưới 4 thẻ sản phẩm với hình ảnh, tên, mô tả và giá.
- Hiển thị giá gốc, giá khuyến mãi và phần trăm giảm.
- Nhãn `Best Seller`, `New`, `Hết giảm`/`Khuyến mãi`.
- Thanh tiến độ thể hiện tình trạng kho.
- Đánh giá dạng sao bằng Bootstrap Star Rating.
- Lọc sản phẩm theo danh mục bằng hiệu ứng `fadeIn/fadeOut`.
- Nút `+` thêm nhanh sản phẩm vào giỏ.
- Popup đăng nhập bằng Bootstrap Modal.

### 2. Trang chi tiết – xem sản phẩm

- Tự động đọc mã sản phẩm từ URL:

  ```text
  ecommerce-detail.html?id=sua-bot
  ecommerce-detail.html?id=ta-bim
  ecommerce-detail.html?id=khan-uot
  ecommerce-detail.html?id=binh-sua
  ```

- Đổ dữ liệu tên, giá, mô tả, nhãn, giảm giá và tình trạng kho tương ứng.
- Nếu không có `id` hoặc `id` không hợp lệ, trang mặc định hiển thị **Sữa bột 1-3 tuổi**.
- Bộ sưu tập 4 ảnh thumbnail; bấm thumbnail sẽ đổi ảnh chính.
- Rê chuột vào ảnh chính để mở ảnh phóng to ở giữa màn hình.
- Chọn số lượng, màu sắc và kích thước/trọng lượng.
- Nút `Contact Seller` và `Add to Cart`.
- Khi thêm nhiều số lượng, số lượng giỏ hàng tăng theo đúng số nhập.
- Khu vực đánh giá tổng quan.
- Form đánh giá có thể mở/đóng bằng `collapse`.
- Danh sách bình luận mẫu theo thời gian và địa phương.
- Khu vực gợi ý ba sản phẩm liên quan.

### 3. Trang trạng thái đơn hàng

- Sidebar quản lý đơn hàng:
  - `All Order`
  - `Manage Feedback`
  - `My Coupons`
  - `My Shipping Address`
- Danh sách đơn hàng gồm:
  - Hình sản phẩm.
  - Tên sản phẩm.
  - Số lượng.
  - Tổng giá.
  - Trạng thái:
    - `Track` – đang vận chuyển/chưa hoàn tất.
    - `Completed` – đã hoàn tất.
    - `Cancelled` – đã hủy.
  - Số lượng tin nhắn liên quan.
- Bố cục từng đơn hàng responsive trên mobile.

---

## Các trang trong dự án

| Trang | Tên file | Vai trò |
|---|---|---|
| Trang chủ | [`ecommerce.html`](ecommerce.html) | Showcase, carousel, danh mục, lọc và danh sách sản phẩm |
| Chi tiết | [`ecommerce-detail.html`](ecommerce-detail.html) | Hiển thị thông tin sản phẩm động, gallery và đánh giá |
| Đơn hàng | [`ecommerce-status.html`](ecommerce-status.html) | Quản lý giao diện đơn hàng và trạng thái |
| CSS chung | [`css/custom.css`](css/custom.css) | Màu sắc, navbar, card, sản phẩm, kho, carousel và đơn hàng |

---

## Luồng sử dụng

```mermaid
flowchart LR
    A[Trang chủ] -->|Chọn sản phẩm| B[Chi tiết sản phẩm]
    A -->|Chọn danh mục| C[Lọc sản phẩm]
    A -->|Nút +| D[Cập nhật badge giỏ hàng]
    B -->|Chọn thumbnail| E[Đổi ảnh chính]
    B -->|Rê chuột ảnh| F[Phóng to ảnh]
    B -->|Add to Cart| D
    A -->|Biểu tượng giỏ| G[Trang trạng thái đơn hàng]
    B -->|Biểu tượng giỏ| G
    G -->|Quay lại danh mục| A
```

### Liên kết sản phẩm

```mermaid
flowchart TD
    ID[Tham số id trong URL] --> S1[sua-bot]
    ID --> S2[ta-bim]
    ID --> S3[khan-uot]
    ID --> S4[binh-sua]
    ID -->|Không hợp lệ hoặc không có id| DEF[Sữa bột 1-3 tuổi]
```

---

## Cấu trúc thư mục

```text
.
├── ecommerce.html          # Trang chủ: banner, danh mục, sản phẩm
├── ecommerce-detail.html   # Trang chi tiết và đánh giá
├── ecommerce-status.html   # Trang trạng thái/quản lý đơn hàng
├── README.md               # Tài liệu dự án
├── css/
│   └── custom.css          # Hệ thống style chung của toàn website
└── images/
    ├── logo-concung.jpg    # Logo thương hiệu
    ├── product-1.jpg       # Sản phẩm sữa bột
    ├── product-2.jpg       # Sản phẩm tã dán
    ├── product-3.jpg       # Sản phẩm khăn ướt
    └── product-4.jpg       # Sản phẩm bình sữa
```

---

## Công nghệ sử dụng

| Công nghệ | Phiên bản sử dụng | Vai trò |
|---|---|---|
| HTML5 | Chuẩn hiện hành | Cấu trúc nội dung |
| CSS3 | Chuẩn hiện hành | Tùy chỉnh giao diện |
| Bootstrap | 3.3.7 | Grid, navbar, modal, button, thumbnail |
| jQuery | 1.12.4 | Lọc danh mục, event, DOM và animation |
| Bootstrap Star Rating | 4.1.2 | Sao đánh giá đọc-only và tương tác |
| Bootstrap Glyphicons | Gắn trong Bootstrap 3 | Biểu tượng giỏ hàng, tài khoản, mũi tên |

Toàn bộ thư viện Bootstrap và star-rating được tải qua CDN. Dự án vẫn cần tài nguyên CDN để có đầy đủ giao diện và tương tác trên môi trường mạng.

---

## Chạy dự án

### Cách nhanh nhất

1. Mở thư mục dự án.
2. Mở trực tiếp [`ecommerce.html`](ecommerce.html) bằng trình duyệt.

Mở trực tiếp file vẫn chạy được hầu hết tính năng. Tuy nhiên, cách khuyến nghị là chạy một web server nhỏ để URL và tài nguyên ổn định hơn.

### Chạy bằng VS Code Live Server

1. Cài extension **Live Server**.
2. Mở thư mục dự án trong VS Code.
3. Nhấp chuột phải vào [`ecommerce.html`](ecommerce.html).
4. Chọn **Open with Live Server**.

### Chạy bằng Python

```bash
python -m http.server 5500
```

Sau đó truy cập:

```text
http://localhost:5500/ecommerce.html
```

Nếu máy không có Python, có thể dùng bất kỳ web server tĩnh nào như Live Server, `npx serve`, hoặc `php -S localhost:5500`.

---

## Hành vi tương tác

| Vị trí | Hành động | Kết quả |
|---|---|---|
| Sidebar danh mục | Nhấn danh mục | Hiển thị đúng sản phẩm thuộc danh mục |
| Menu ngành hàng | Nhấn danh mục | Gọi bộ lọc sản phẩm tương ứng |
| Nút `+` | Nhấn | Tăng badge giỏ hàng thêm 1 |
| Trang chi tiết | Nhập số lượng và nhấn `Add to Cart` | Tăng giỏ theo số lượng nhập |
| Thumbnail | Nhấn ảnh nhỏ | Đổi ảnh chính |
| Ảnh chính | Rê chuột vào | Hiển thị overlay phóng to |
| Overlay ảnh | Rời chuột hoặc nhấn nền | Đóng ảnh phóng to |
| Chọn size | Nhấn size | Đánh dấu size đang được chọn |
| Đánh giá | Nhấn `Leave a Review` | Mở form đánh giá |
| `Sign in` | Nhấn | Mở modal đăng nhập |

---

## Dữ liệu mẫu

### Sản phẩm

| ID | Sản phẩm | Giá | Giá gốc | Kho | Đánh giá |
|---|---|---:|---:|---:|---:|
| `sua-bot` | Sữa bột 1-3 tuổi | 345.000đ | 450.000đ | 15/100 | 4.5 |
| `ta-bim` | Tã dán size M | 210.000đ | 260.000đ | 70/100 | 5.0 |
| `khan-uot` | Khăn ướt 100 tờ | 25.000đ | 32.000đ | 45/100 | 4.0 |
| `binh-sua` | Bình sữa PPSU 240ml | 185.000đ | Không giảm | 80/100 | 4.5 |

### Đơn hàng

| Sản phẩm | Số lượng | Giá hiển thị | Trạng thái |
|---|---:|---:|---|
| Sữa bột 1-3 tuổi | 1 | 345.000đ | Track |
| Tã dán size M | 1 | 210.000đ | Completed |
| Khăn ướt 100 tờ | 2 | 50.000đ | Cancelled |

---

## Màn hình và bố cục

### Desktop

- Navbar rộng nằm trên cùng.
- Nội dung chia thành sidebar danh mục và phần sản phẩm chính.
- Trang chủ hiển thị 2 card sản phẩm mỗi hàng.
- Trang chi tiết chia ảnh và thông tin thành hai cột.
- Gợi ý sản phẩm hiển thị 3 card cùng hàng.

### Tablet

- Sidebar vẫn tồn tại ở cột trái nhưng hẹp hơn.
- Sản phẩm chuyển sang bố cục linh hoạt theo Bootstrap.

### Mobile

- Navbar thu gọn bằng nút hamburger.
- Ô tìm kiếm nhỏ hiển thị trong phần header.
- Form tìm kiếm lớn bị ẩn.
- Card và đơn hàng xếp theo chiều dọc.
- Đơn hàng hiển thị nhiều cột nhỏ để giữ thông tin rõ ràng.

---

## Ghi chú và giới hạn

- Đây là **frontend demo tĩnh**, không có backend.
- Giỏ hàng chỉ lưu tạm trong DOM; dữ liệu sẽ mất khi tải lại trang.
- Tìm kiếm hiện là giao diện mẫu và chưa xử lý dữ liệu.
- `Sign in` chỉ mở modal, chưa xác thực tài khoản.
- `Leave a Review` chưa lưu đánh giá vào database hoặc localStorage.
- `Contact Seller` chưa mở nền tảng chat hoặc form liên hệ thật.
- Trạng thái đơn hàng là dữ liệu HTML tĩnh.
- Danh mục chưa có sẵn sản phẩm hiện thực (xe đẩy, quần áo, vitamin, đồ chơi) nên liên kết sẽ quay về trang chủ hoặc vẫn chỉ là menu.
- Dự án phụ thuộc internet nếu chưa tự lưu Bootstrap, jQuery và thư viện star-rating.

## Hướng phát triển tiếp

- Thêm JavaScript lưu giỏ hàng bằng `localStorage`.
- Tách dữ liệu sản phẩm ra file JSON.
- Thêm trang tìm kiếm kết quả.
- Kết nối API backend hoặc Firebase.
- Cho phép đăng nhập/đăng ký thật.
- Thêm thanh toán và quản lý voucher.
- Viết lại bằng React/Vue hoặc thêm framework build.
- Thêm unit test hoặc E2E test cho luồng mua hàng.

---

<div align="center">

**Mẹ & Bé Shop — Giao diện ecommerce mẫu dành cho bài tập frontend**

</div>
