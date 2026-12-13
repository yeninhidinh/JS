# 🎬 Nhi Cinema

> **Website xem danh sách phim, quản lý thể loại và đặt vé trực tuyến**  
> Giao diện tiếng Việt, responsive trên máy tính và điện thoại.

![.NET 10](https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white)
![ASP.NET Core MVC](https://img.shields.io/badge/ASP.NET_Core-MVC-512BD4)
![SQL Server](https://img.shields.io/badge/Database-SQL_Server-CC2927?logo=microsoftsqlserver&logoColor=white)
![Bootstrap](https://img.shields.io/badge/UI-Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## 📌 Giới thiệu

Nhi Cinema là ứng dụng web quản lý và giới thiệu phim được xây dựng bằng ASP.NET Core MVC. Người dùng có thể xem phim đang chiếu, tìm hiểu thông tin, thêm phim vào giỏ hàng và gửi thông tin giao hàng để hoàn tất đơn đặt vé.

Trang chủ và trang phim sử dụng chung danh sách dữ liệu, hiện có **8 phim mẫu** cùng poster tương ứng. Giao diện được thiết kế theo hướng gọn gàng, dễ thao tác và thích ứng với nhiều kích thước màn hình.

## ✨ Chức năng chính

| Chức năng | Mô tả |
|---|---|
| Danh sách phim | Hiển thị poster, tên phim, thể loại, tóm tắt, ngày phát hành, xếp hạng và giá vé. |
| Chi tiết phim | Xem thông tin chi tiết của phim đã chọn. |
| Quản lý phim | Thêm, chỉnh sửa và xóa phim; hỗ trợ tải poster lên. |
| Quản lý thể loại | Thêm, chỉnh sửa, xem và xóa thể loại phim. |
| Giỏ hàng | Lưu phim và số lượng trong session, tính tổng tiền và cho phép xóa phim khỏi giỏ. |
| Đặt vé | Nhập thông tin giao hàng, lưu đơn hàng và chi tiết đơn vào cơ sở dữ liệu. |
| Email đơn hàng | Gửi thông báo qua Gmail SMTP sau khi đặt hàng nếu đã cấu hình thông tin SMTP hợp lệ. |
| Tài khoản | Tích hợp các trang đăng ký, đăng nhập và quản lý tài khoản bằng ASP.NET Core Identity. |
| Giao diện responsive | Bố cục tự điều chỉnh giữa điện thoại, máy tính bảng và máy tính. |

## 🧰 Công nghệ sử dụng

- **C# / .NET 10**
- **ASP.NET Core MVC**, Razor Views và Razor Pages
- **Entity Framework Core** với **SQL Server**
- **ASP.NET Core Identity** cho tài khoản người dùng
- **Session** để lưu giỏ hàng
- **Bootstrap**, CSS và JavaScript
- **Newtonsoft.Json** để tuần tự hóa dữ liệu session
- **SMTP Gmail** để gửi email đơn hàng

## 🗂️ Cấu trúc dự án

```text
88242020348_DinhThiYenNhi/
├── Areas/
│   └── Identity/Pages/       # Các trang tài khoản Identity
├── Controllers/              # Home, Movies và Genres
├── Data/
│   └── ApplicationDbContext.cs
│                             # DbContext và dữ liệu khởi tạo
├── Extension/                 # Tiện ích session và gửi email
├── Migrations/                # Các migration EF Core
├── Models/                    # Movie, Genre, HoaDon, ShippingDetail...
├── Views/
│   ├── Home/
│   ├── Movies/
│   ├── Genres/
│   └── Shared/                # Layout và partial dùng chung
├── wwwroot/
│   ├── css/
│   ├── images/                # Poster phim và ảnh tĩnh
│   └── js/
├── Program.cs                 # Cấu hình và khởi chạy ứng dụng
└── 88242020348_DinhThiYenNhi.csproj
```

### Luồng dữ liệu chính

- `Movie` liên kết với `Genre` thông qua `GenreID`.
- `HoaDon` lưu tổng tiền và các `ChiTietHoaDon`; mỗi chi tiết tham chiếu đến một phim.
- Thông tin giao hàng được lưu trong `ShippingDetail`.
- Poster được lưu trong `wwwroot/images`; đường dẫn ảnh được lưu cùng dữ liệu phim.
- Danh sách phim ở Trang chủ và trang Phim dùng chung partial view `Views/Shared/_MovieCatalog.cshtml`.

## 🚀 Hướng dẫn chạy

### Yêu cầu

- Windows
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- SQL Server có thể kết nối từ máy chạy ứng dụng
- Gmail App Password nếu muốn gửi email khi đặt vé

### 1. Mở thư mục dự án

Mở terminal tại thư mục chứa file `88242020348_DinhThiYenNhi.csproj`.

### 2. Cấu hình kết nối và email

Ứng dụng đọc các khóa cấu hình sau:

- `ConnectionStrings:DefaultConnection`
- `Email:Address`
- `Email:AppPassword`

Trong môi trường Development, nên lưu giá trị bằng **User Secrets** thay vì ghi thông tin đăng nhập vào file hoặc commit lên Git:

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<SQL_SERVER_CONNECTION_STRING>"
dotnet user-secrets set "Email:Address" "<GMAIL_ADDRESS>"
dotnet user-secrets set "Email:AppPassword" "<GMAIL_APP_PASSWORD>"
```

Thay các placeholder bằng thông tin của môi trường của bạn. Tài khoản Gmail cần sử dụng App Password đã tạo cho ứng dụng.

Khi triển khai, có thể cấu hình qua biến môi trường:

```text
ConnectionStrings__DefaultConnection
Email__Address
Email__AppPassword
```

### 3. Khôi phục package và chạy

```powershell
dotnet restore
dotnet build
dotnet run --launch-profile http
```

Mở trình duyệt tại:

```text
http://localhost:5241
```

Route mặc định đưa người dùng đến danh sách phim. Khi ứng dụng khởi động, `SeedData` đảm bảo cơ sở dữ liệu được tạo và bổ sung các thể loại, phim mẫu còn thiếu.

### 4. Publish (tùy chọn)

```powershell
dotnet publish -c Release -o .\publish
```

Chạy file `publish\88242020348_DinhThiYenNhi.exe` để mở bản publish. Khi thêm hoặc thay poster, hãy publish lại để ảnh và static asset manifest được cập nhật.

## 🛠️ Xử lý lỗi thường gặp

### Build báo `MSB3021` hoặc `MSB3027`, file `.exe` đang được sử dụng

Ứng dụng cũ vẫn đang chạy và khóa file đầu ra. Dừng phiên chạy bằng **Ctrl+C** trong terminal hoặc **Shift+F5** trong VS Code, sau đó chạy lại:

```powershell
dotnet build
dotnet run --launch-profile http
```

### Poster không hiển thị sau khi publish

Kiểm tra file ảnh có trong `wwwroot\images`, đường dẫn `PicturePath` có đúng tên file, sau đó publish lại. Tên file có dấu và khoảng trắng phải khớp chính xác với đường dẫn đã lưu.

### Không kết nối được cơ sở dữ liệu

Kiểm tra SQL Server đang hoạt động, máy có thể truy cập máy chủ cơ sở dữ liệu và `ConnectionStrings:DefaultConnection` đã được cấu hình đúng.

## 🔐 Lưu ý bảo mật

- Không đưa connection string, mật khẩu Gmail hoặc App Password lên Git.
- Ưu tiên User Secrets khi phát triển và biến môi trường hoặc secret store khi triển khai.
- Không commit dữ liệu bí mật vào README, `appsettings*.json` hoặc mã nguồn.
