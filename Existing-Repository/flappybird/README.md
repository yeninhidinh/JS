# Flappy Bird Nâng Cao

Một trò chơi Flappy Bird chạy trên trình duyệt, được xây dựng bằng HTML, CSS, JavaScript và jQuery.

Người chơi điều khiển chim bay qua khoảng trống giữa hai ống. Khi đạt 50 điểm, trò chơi hiện thông báo chiến thắng. Trò chơi có 4 cấp độ, điểm cao lưu trên trình duyệt và hỗ trợ cả bàn phím lẫn cảm ứng.

## Mục lục

- [Tổng quan](#tổng-quan)
- [Chức năng](#chức-năng)
- [Điều khiển](#điều-khiển)
- [Luật chơi](#luật-chơi)
- [Hệ thống cấp độ](#hệ-thống-cấp-độ)
- [Điểm số và điểm cao](#điểm-số-và-điểm-cao)
- [Âm thanh](#âm-thanh)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cách chạy](#cách-chạy)
- [Cách hoạt động trong code](#cách-hoạt-động-trong-code)
- [Cách tùy biến](#cách-tùy-biến)
- [Vấn đề đã biết](#vấn-đề-đã-biết)

## Tổng quan

Giao diện game gồm một khung chơi kích thước `350 x 480` pixel:

- Chim nằm ở phần trái khung chơi.
- Hai ống nằm ở hai nửa trên và dưới của khung.
- Điểm số và level hiển thị ở phía trên.
- Điểm cao hiển thị ở góc trên bên phải.
- Khung game dùng ảnh nền trong `sprites/ảnh nền.jpg`.
- Chim sử dụng ảnh `sprites/bird.png`.

Khi nhấn **Click vào để chơi**, trò chơi bắt đầu. Chim sẽ liên tục rơi xuống trừ khi người chơi giữ thao tác để bay lên.

## Chức năng

- Bắt đầu và chơi lại trò chơi.
- Điều khiển chim bằng bàn phím, chuột hoặc cảm ứng.
- Tạo ngẫu nhiên khoảng trống giữa hai ống.
- Cộng điểm khi chim vượt qua một cặp ống.
- Tăng level ở các mốc 5, 20 và 40 điểm.
- Tăng tốc độ game ở các level cao hơn.
- Lưu điểm cao bằng `localStorage`.
- Tạm dừng hoặc tiếp tục bằng phím `P`.
- Phát âm thanh cho bay, cộng điểm, tăng level, chiến thắng và va chạm.
- Hiện thông báo chiến thắng tại 50 điểm.
- Hiện nút **Chơi lại** sau khi thua hoặc thắng.
- Kiểm tra va chạm với ống và ranh giới khung chơi.

## Điều khiển

| Thao tác | Chức năng |
|---|---|
| Nhấn và giữ `ArrowDown` | Chim bay lên |
| Thả `ArrowDown` | Chim rơi xuống |
| Nhấn chuột trái trong khung game | Chim bay lên |
| Thả chuột trái | Chim rơi xuống |
| Chạm và giữ màn hình | Chim bay lên |
| Thả tay khỏi màn hình | Chim rơi xuống |
| Nhấn `P` hoặc `p` | Tạm dừng hoặc tiếp tục |
| Nhấn nút **Chơi lại** | Tải lại trang và bắt đầu ván mới |

Độ cao của chim phụ thuộc vào thời gian người chơi giữ thao tác:

- Khi giữ: chim di lên `11` pixel mỗi `30 ms`.
- Khi thả: chim rơi xuống `6` pixel trong mỗi chu kỳ game.
- Chim cũng đổi góc xoay: rơi xuống `25 độ`, bay lên `-15 độ`.

## Luật chơi

1. Khi mở trang, điểm bằng `0`, level bằng `1` và điểm cao mặc định bằng `0`.
2. Người chơi nhấn **Click vào để chơi** để bắt đầu.
3. Hai ống di chuyển từ phải sang trái.
4. Chim rơi xuống nếu người chơi không giữ thao tác điều khiển.
5. Mỗi khi chim vượt qua một cặp ống, điểm tăng `1`.
6. Khoảng cách và độ cao của ống được tạo lại ngẫu nhiên sau khi ống rời khỏi màn hình.
7. Trò chơi kết thúc khi chim:
   - Va chạm với ống trên.
   - Va chạm với ống dưới.
   - Chạm ranh giới trên của khung.
   - Chạm ranh giới dưới của khung.
8. Khi đạt `50` điểm, trò chơi dừng và hiển thị thông báo chiến thắng.
9. Sau khi thua hoặc thắng, người chơi có thể nhấn **Chơi lại**.

## Hệ thống cấp độ

Mức độ khó được tăng bằng cách rút ngắn thời gian cập nhật trong `setInterval`.

| Level | Điểm bắt đầu | Chu kỳ cập nhật |
|---|---:|---:|
| 1 | 0 | 40 ms |
| 2 | 5 | 30 ms |
| 3 | 20 | 25 ms |
| 4 | 40 | 20 ms |

Ngoài việc đổi chu kỳ cập nhật, ống vẫn di chuyển `8` pixel mỗi lần cập nhật. Khi chu kỳ ngắn hơn, tổng tốc độ di chuyển của ống tăng nhanh hơn.

Mỗi lần lên level:

- Nhãn level được cập nhật.
- Chu kỳ cập nhật được thay đổi.
- Vòng lặp game cũ được dừng.
- Vòng lặp game mới được khởi động.
- Một âm báo được phát.

## Điểm số và điểm cao

Điểm hiện tại được hiển thị bằng phần tử `#score`.

Điểm chỉ được cộng một lần cho mỗi cặp ống:

- Lần đầu ống vượt qua vị trí kiểm tra điểm, `score_updated` được đặt thành `false`.
- Code cộng điểm và đặt `score_updated = true`.
- Khi ống được tạo lại ở bên phải, biến này được đặt về `false`.

Điểm cao được lưu với khóa:

```text
flappy_high_score
```

Mã xử lý:

```javascript
localStorage.setItem('flappy_high_score', high_score);
```

Khi mở lại trang, code đọc điểm cao bằng:

```javascript
localStorage.getItem('flappy_high_score');
```

Nếu trình duyệt chặn `localStorage`, game vẫn chạy bình thường nhưng điểm cao sẽ không được giữ sau khi tải lại trang.

## Âm thanh

Âm thanh được tạo trực tiếp bằng `Web Audio API`, không cần tải các file âm thanh riêng.

| Sự kiện | Tần số | Thời lượng | Dạng sóng |
|---|---:|---:|---|
| Bay lên | 420 Hz | 0.06 giây | sine |
| Cộng điểm | 650 Hz | 0.10 giây | triangle |
| Lên Level 2 | 700 Hz | 0.20 giây | sine |
| Lên Level 3 | 740 Hz | 0.20 giây | sine |
| Lên Level 4 | 780 Hz | 0.20 giây | sine |
| Chiến thắng | 880 Hz | 0.40 giây | sine |
| Va chạm | 150 Hz | 0.30 giây | sawtooth |

`AudioContext` được tạo lần đầu khi có âm thanh cần phát. Nếu trình duyệt không hỗ trợ hoặc chặn `Web Audio API`, phần trò chơi vẫn tiếp tục chạy.

## Cấu trúc thư mục

```text
flappybird/
├── index.html        # Cấu trúc HTML và các thành phần giao diện
├── css/
│   └── style.css     # Kích thước, màu sắc, hình nền và trạng thái giao diện
├── js/
│   └── script.js     # Vòng lặp game, va chạm, điểm, level và âm thanh
├── sprites/
│   ├── bird.png      # Hình chim
│   └── ảnh nền.jpg   # Hình nền khung game
└── README.md         # Tài liệu dự án
```

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript thuần
- jQuery 3.7.1
- Web Audio API
- Web Storage API
- Sự kiện bàn phím, chuột và cảm ứng

Trong `index.html`, jQuery được tải từ CDN:

```html
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
```

Vì thế project cần kết nối Internet khi chưa tải jQuery về máy. Nếu dùng offline, tải file jQuery và đổi đường dẫn `src` trong `index.html`.

## Cách chạy

### Yêu cầu

- Một trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari.
- Truy cập Internet nếu chưa tải jQuery về máy.
- Không cần Node.js, npm hoặc framework.

### Chạy bằng VS Code và Live Server

1. Mở thư mục project trong VS Code.
2. Nhấn chuột phải vào `index.html`.
3. Chọn **Open with Live Server**.
4. Trình duyệt mở địa chỉ dạng `http://127.0.0.1:5500/index.html`.
5. Nhấn nút **Click vào để chơi** để bắt đầu.

### Mở trực tiếp

Mở `index.html` bằng trình duyệt. Cách này có thể hoạt động nhưng chạy qua Live Server hoặc một server HTTP đơn giản sẽ ổn định hơn.

## Cách hoạt động trong code

### Khởi tạo

Khi trang tải, `$(function () { ... })` khởi tạo game sau khi DOM sẵn sàng.

Code lấy các thành phần bằng jQuery:

- `#container`: khung game.
- `#bird`: chim.
- `.pole`: hai ống.
- `#score`: điểm hiện tại.
- `#level`: level.
- `#high_score`: điểm cao.
- `#play_btn`: nút bắt đầu.
- `#restart_btn`: nút chơi lại.

Sau đó code đọc kích thước khung, kích thước chim, vị trí ban đầu và điểm cao đã lưu.

### Vòng lặp game

`playGame()` tạo một `setInterval`. Mỗi chu kỳ:

1. Bỏ qua xử lý nếu đang tạm dừng.
2. Đọc vị trí chim trên trục dọc.
3. Kiểm tra va chạm với hai ống.
4. Kiểm tra chim có chạm ranh giới khung không.
5. Kiểm tra chim đã vượt qua ống chưa.
6. Cộng điểm và kiểm tra level nếu cần.
7. Thắng ngay nếu điểm đạt 50.
8. Tạo độ cao mới cho ống khi ống rời khỏi màn hình.
9. Di chuyển ống sang phải.
10. Cho chim rơi xuống nếu người chơi không đang giữ thao tác bay.

### Kiểm tra va chạm

Hàm `collision($div1, $div2)`:

- Lấy tọa độ của chim và ống.
- Giảm kích thước chim bằng `pad = 4` để va chạm dễ chịu hơn.
- Tính ranh giới trên, dưới, trái và phải.
- Trả về `true` nếu hai phần tử giao nhau.
- Trả về `false` nếu không giao nhau.

### Tạm dừng

Khi nhấn `P`:

- `is_paused` được đảo ngược.
- Thông báo `#pause_msg` được hiện hoặc ẩn.
- Vòng lặp game vẫn tồn tại nhưng không cập nhật vị trí hoặc va chạm khi đang tạm dừng.

### Thua và thắng

Khi va chạm hoặc ra khỏi khung:

- Dừng `setInterval` chính.
- Dừng interval của thao tác bay.
- Đặt trạng thái game là kết thúc.
- Hiện nút **Chơi lại**.

Khi đạt 50 điểm:

- Dừng vòng lặp game.
- Hiện `#win_msg`.
- Hiện nút **Chơi lại**.
- Phát âm chiến thắng.

## Cách tùy biến

### Đổi hình chim

Thay thế:

```text
sprites/bird.png
```

Nếu ảnh không có kích thước `44 x 44`, chỉnh trong `css/style.css`:

```css
#bird {
    height: 44px;
    width: 44px;
}
```

### Đổi ảnh nền

Thay ảnh trong `sprites/` và sửa đường dẫn trong `css/style.css`:

```css
background: #70c5ce url('../sprites/ten-anh-moi.jpg') no-repeat center/cover;
```

### Đổi điểm chiến thắng

Trong `js/script.js` tìm:

```javascript
if (new_score >= 50) {
```

Sau đó đổi `50` thành giá trị mong muốn. Nên đổi luôn dòng chữ trong `index.html`:

```html
Bạn đã đạt 50 điểm
```

### Đổi mốc tăng level

Trong `js/script.js` thay các điều kiện:

```javascript
new_score >= 5
new_score >= 20
new_score >= 40
```

Nên đổi cùng giá trị `current_interval` tương ứng để mức độ khó giữ đúng.

### Đổi lực bay và rơi

Trong `js/script.js`:

- `- 11`: tốc độ bay lên.
- `+ 6`: tốc độ rơi xuống.
- `30`: chu kỳ chạy của thao tác bay lên.

Tăng hoặc giảm các số này để điều chỉnh độ khó.

### Đổi tốc độ ống

Trong `js/script.js` thay:

```javascript
const speed = 8;
```

Số lớn hơn làm ống di chuyển nhanh hơn.

## Vấn đề đã biết

### Thiếu file `pipe.png`

`css/style.css` đang tham chiếu:

```css
sprites/pipe.png
```

Nhưng thư mục `sprites/` trong project hiện không có file `pipe.png`. Khi thiếu ảnh:

- Hai ống vẫn xuất hiện.
- Ống dùng màu nền xanh `#73bf2e`.
- Viền và màu nền vẫn hoạt động.
- Hình ảnh ống không hiển thị.

Cần bổ sung file `sprites/pipe.png` để ống có hình ảnh riêng.

### Phụ thuộc jQuery CDN

Nếu không truy cập được `https://code.jquery.com`, code jQuery trong `script.js` không thể chạy. Trong trường hợp offline, tải jQuery vào project và đổi đường dẫn trong `index.html`.

### Trình duyệt có thể chặn âm thanh

Một số trình duyệt yêu cầu người dùng tương tác với trang trước khi phát âm thanh. Âm thanh thường hoạt động sau lần nhấn nút, nhấn phím hoặc chạm đầu tiên.

### Điểm cao không đồng nhất giữa các môi trường

`localStorage` lưu riêng theo origin. Khung `http://127.0.0.1:5500`, `file://` hoặc tên miền khởi chạy khác có thể có giá trị điểm cao khác nhau.
