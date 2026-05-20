# PRD - Red One Thumbnail

## 1. Tóm tắt sản phẩm
Red One Thumbnail là web app hỗ trợ nhân viên SEO YouTube phân tích thumbnail hiện có, tìm ý tưởng hình ảnh tương tự từ Pinterest, tạo prompt concept mới và render ảnh mới qua API Flux. Ứng dụng tập trung vào tốc độ, tính nhất quán thương hiệu Red One và giảm thao tác thủ công khi thiết kế thumbnail.

## 2. Mục tiêu
- Lấy thumbnail từ link YouTube nhanh chóng.
- Đọc/diễn giải nội dung thumbnail bằng lệnh ngôn ngữ tự nhiên.
- Đề xuất ý tưởng hình ảnh tương tự theo phong cách Pinterest.
- Sinh prompt mới theo nhiều concept phục vụ render ảnh.
- Kết nối Flux API để render thumbnail mới.
- Cho phép thêm logo ở các góc ảnh.
- Cho phép sao chép style chữ và thay đổi nội dung chữ.
- Xuất bản thiết kế thumbnail ở kích thước chuẩn YouTube.

## 3. Đối tượng người dùng
### Người dùng chính
Nhân viên SEO YouTube tại RED ONE, cần tạo nhiều biến thể thumbnail phục vụ A/B testing, tối ưu CTR và triển khai nhanh theo quy chuẩn thương hiệu.

### Người dùng phụ
- Designer kiểm duyệt hoặc tinh chỉnh visual.
- Quản lý kênh YouTube duyệt concept và prompt.

## 4. Vấn đề cần giải quyết
- Tìm ý tưởng thumbnail thủ công mất thời gian.
- Khó phân tích nhanh một thumbnail đang hoạt động tốt.
- Prompt render ảnh thường thiếu cấu trúc, khó tái sử dụng.
- Việc thêm logo, đổi text, giữ style chữ còn phụ thuộc vào designer.
- Quy trình từ link YouTube đến concept mới bị phân mảnh qua nhiều công cụ.

## 5. Phạm vi MVP
### Có trong MVP
- Nhập link YouTube và tự động lấy thumbnail.
- Hiển thị thumbnail gốc trong workspace.
- Phân tích thumbnail bằng lệnh người dùng.
- Gợi ý keywords, bố cục, mood, màu sắc và thông điệp ảnh.
- Đề xuất danh sách ảnh Pinterest tương tự dạng inspiration cards.
- Sinh nhiều prompt Flux theo concept khác nhau.
- Khu vực nhập Flux API key và render ảnh mới.
- Mock render khi chưa có API key để phục vụ demo/test.
- Thêm logo vào 4 góc hoặc ẩn logo.
- Thêm/sửa text overlay, chọn style chữ, màu nền chữ, shadow.
- Sao chép style chữ từ preset đã phân tích.
- Export thiết kế final dạng PNG.

### Ngoài MVP
- Đăng nhập phân quyền nâng cao.
- Lưu lịch sử dự án theo user.
- Tích hợp trực tiếp Pinterest API production.
- OCR chính xác tuyệt đối từ ảnh gốc.
- Layer editor phức tạp như Photoshop/Canva.

## 6. Luồng người dùng chính
1. User nhập link YouTube.
2. App trích xuất video ID và lấy thumbnail chất lượng cao.
3. User nhập lệnh phân tích, ví dụ: “Đọc nội dung ảnh và đề xuất concept mới cho video tài chính”.
4. App tạo bản phân tích gồm chủ thể, text, bố cục, màu sắc, cảm xúc và rủi ro CTR.
5. App đề xuất inspiration cards theo phong cách Pinterest.
6. App sinh prompt Flux theo 3-5 hướng concept.
7. User chọn prompt, chỉnh sửa nếu muốn.
8. User render ảnh mới bằng Flux hoặc chế độ mock.
9. User thêm logo, đổi text, sao chép style chữ.
10. User export PNG.

## 7. Yêu cầu chức năng
### YouTube thumbnail extractor
- Hỗ trợ URL dạng `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`, `youtube.com/embed/`.
- Ưu tiên ảnh `maxresdefault.jpg`, fallback sang `hqdefault.jpg` nếu lỗi tải.

### Image command analysis
- Cho phép nhập lệnh tự nhiên.
- Trả về phân tích có cấu trúc: subject, layout, color, text, emotion, CTR hypothesis.
- Tạo keyword để tìm ảnh inspiration.

### Pinterest inspiration suggestion
- Hiển thị card gợi ý có tiêu đề, mô tả, tags và preview visual.
- Cho phép copy tag hoặc dùng làm concept cho prompt.

### Prompt generator
- Sinh nhiều prompt Flux có cấu trúc: subject, composition, lighting, style, text-safe area, negative prompt.
- Có nút copy prompt.
- Có nút đưa prompt vào ô render.

### Flux render connector
- Cho phép nhập endpoint/API key/model.
- Gọi API khi có cấu hình.
- Có chế độ mock render khi chưa có cấu hình.
- Hiển thị trạng thái loading, success, error.

### Thumbnail editor
- Canvas preview tỷ lệ 16:9.
- Thêm logo RED ONE vào bốn góc.
- Tùy chỉnh text overlay: nội dung, kích thước, màu, preset style.
- Sao chép style chữ từ preset gợi ý.
- Xuất PNG.

## 8. Yêu cầu phi chức năng
- Giao diện chuyên nghiệp, nhanh, rõ ràng cho workflow SEO.
- Responsive tốt trên desktop và tablet.
- Không lưu API key lên server trong MVP frontend-only.
- Dễ thay thế mock service bằng API thật.
- Code tách module rõ ràng: extractor, analyzer, prompt generator, render service, editor.

## 9. Chỉ số thành công
- User tạo được một thumbnail concept mới trong dưới 5 phút.
- Ít nhất 3 prompt render dùng được cho mỗi thumbnail.
- Export PNG hoạt động ổn định.
- Giảm thao tác qua công cụ ngoài ở giai đoạn ideation.

## 10. Giả định triển khai
- MVP chạy frontend-only để demo nhanh.
- Flux/Pinterest dùng adapter service; khi có credentials thật sẽ thay thế mock.
- Phân tích ảnh trong MVP dựa trên metadata, URL và lệnh người dùng; bản production sẽ tích hợp vision model/OCR.
