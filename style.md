# TruyenVui.com — Hướng dẫn phong cách thiết kế

Tài liệu này là nguồn tham chiếu giao diện cho các trang mới của TruyenVui.com. Giữ trải nghiệm trẻ trung, gần gũi và giàu cá tính như một cuốn truyện được chăm chút: thoáng, sáng, dễ đọc và có những chi tiết minh họa vui mắt.

## Tinh thần thương hiệu

- **Từ khóa:** vui tươi, hiện đại, sáng tạo, ấm áp, khám phá.
- **Giọng điệu:** thân thiện, tự nhiên, tích cực; ưu tiên câu ngắn và cách xưng hô gần gũi.
- **Nguyên tắc:** nội dung truyện là trung tâm. Dùng minh họa và chi tiết trang trí để tạo cảm xúc, không làm giảm khả năng đọc.
- **Font chữ:** Roboto từ Google Fonts; dùng `400` cho nội dung, `500–700` cho điều hướng và nhãn, `800–900` cho tiêu đề hoặc điểm nhấn.

## Bảng màu

| Tên | Mã màu | Cách sử dụng |
| --- | --- | --- |
| Xanh sương | `#B3C8CF` | Khối nhấn, banner, trạng thái chọn nhẹ, nền phụ |
| Xanh bạc hà | `#BED7DC` | Nút phụ, thẻ trích dẫn, điểm nhấn mềm |
| Kem giấy | `#F1EEDC` | Nền ấm, vùng nội dung nổi bật |
| Cát nhạt | `#E5DDC5` | Viền ấm, nền phụ, chi tiết minh họa |
| Mực xanh đậm | `#293B3E` | Tiêu đề, chữ chính, nút chính |
| Xám xanh | `#7A8989` | Chữ phụ, mô tả, nhãn |
| Trắng ngà | `#FAF9F4` | Nền trang mặc định |

Bốn màu thương hiệu đầu tiên là bảng màu chủ đạo; các màu mực và trung tính hỗ trợ độ tương phản, khả năng đọc. Minh họa bìa truyện có thể có sắc độ riêng, nhưng nên hài hòa với nền xanh/kem và không lấn át nội dung. Không dùng màu neon hoặc thêm màu nhấn bão hòa cho giao diện dùng chung.

### CSS tokens

Các token dùng chung nằm trong `src/index.css`. Tái sử dụng chúng thay vì khai báo các biến thể màu gần giống:

```css
--blue: #b3c8cf;
--mint: #bed7dc;
--paper: #f1eedc;
--sand: #e5ddc5;
--ink: #293b3e;
--ink-soft: #52666a;
--muted: #7a8989;
--line: #e7e5da;
```

## Bố cục và hình khối

- Trang desktop dùng vùng nội dung căn giữa, chiều rộng tối đa khoảng `1280px`; giữ lề trang linh hoạt.
- Dùng lưới rõ ràng: nội dung chính kết hợp sidebar khi phù hợp; thu số cột khi vùng nội dung hẹp và chuyển về một cột trên mobile.
- Tạo nhịp thở bằng khoảng cách nhất quán: khoảng `8px` cho chi tiết nhỏ, `16–24px` cho nhóm nội dung, `40–72px` giữa các khu vực.
- Thẻ và nút có góc bo mềm khoảng `8–14px`; pill dành cho bộ lọc và nhãn ngắn.
- Nền trang nên là trắng ngà/kem; ưu tiên bề mặt phẳng, đường viền mảnh và bóng đổ nhẹ.
- Trang trí kiểu doodle, ngôi sao, nét vẽ và hình học được dùng tiết chế, tránh làm rối vùng đọc.

## Thành phần giao diện

- **Header:** logo dễ nhận diện, điều hướng ngắn, tìm kiếm dễ thấy; ưu tiên thu gọn hợp lý trên màn hình nhỏ.
- **Hero:** một thông điệp chính, mô tả ngắn và một hành động nổi bật; minh họa có thể mang chất bìa truyện hoặc panel comic.
- **Danh sách truyện:** bìa comic là ảnh dọc tỷ lệ `2:3`; giữ trọn bìa, không kéo giãn hoặc phóng kín một thẻ lớn. Dùng thumbnail nhỏ (khoảng `82px` rộng trên desktop), đặt cạnh tên truyện và thông tin phụ trong một thẻ ngang. Tác giả/thể loại là thông tin phụ; nhãn, điểm đánh giá và nút lưu không che tiêu đề in trên bìa.
- **Bộ lọc:** dạng chip; trạng thái chọn phải khác biệt rõ, dùng nền mực đậm và chữ sáng.
- **Nút chính:** nền `--ink`, chữ sáng; nút phụ dùng `--mint` hoặc nền trong suốt có viền.
- **Trạng thái tương tác:** hover nhẹ, chuyển động ngắn; trạng thái focus bàn phím luôn rõ ràng. Không chỉ dựa vào màu để truyền đạt trạng thái.
- **Nội dung mới/đang tải/trống:** giữ cùng cấu trúc và ngôn ngữ thân thiện; không để vùng nội dung trống mà thiếu hướng dẫn tiếp theo.

## Responsive và khả năng truy cập

- Thiết kế từ desktop đến mobile; thử tối thiểu ở các mốc `1050px`, `760px`, `520px` và chiều rộng `320px`.
- Ở mobile, ưu tiên tiêu đề, tìm kiếm và hành động chính; thẻ truyện giữ bìa thumbnail dọc cạnh thông tin, lưới chuyển một cột trên màn hình hẹp.
- Dùng phần tử HTML đúng ngữ nghĩa, nhãn cho input, tên truy cập được cho nút chỉ có icon và trạng thái `:focus-visible`.
- Duy trì tương phản chữ dễ đọc trên nền sáng. Tôn trọng `prefers-reduced-motion`.
- Văn bản mặc định bằng tiếng Việt; đặt `lang="vi"` cho tài liệu HTML.

## Hướng dẫn nhanh cho AI agent

Khi tạo trang hoặc component mới cho dự án:

1. Đọc hướng dẫn này và kiểm tra token hiện có trong `src/index.css`.
2. Dùng Roboto và các màu thương hiệu đã định nghĩa; tránh hard-code màu lặp lại.
3. Giữ nội dung dễ đọc, bố cục thoáng và tính cách minh họa trẻ trung đồng nhất với trang chủ.
4. Thiết kế trạng thái mặc định, hover, focus, trống và mobile khi các trạng thái đó áp dụng.
5. Tái sử dụng component hoặc pattern sẵn có; không thêm thư viện chỉ để tạo một chi tiết trang trí nhỏ.
6. Giữ giao diện và microcopy bằng tiếng Việt trừ khi sản phẩm yêu cầu ngôn ngữ khác.
