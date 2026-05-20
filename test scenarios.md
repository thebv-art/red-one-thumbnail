# Test Scenarios - Red One Thumbnail

## 1. YouTube thumbnail extractor
- Given user nhập URL `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, when bấm Load Thumbnail, then app hiển thị thumbnail URL hợp lệ.
- Given user nhập URL `https://youtu.be/dQw4w9WgXcQ`, when bấm Load Thumbnail, then app trích xuất đúng video ID.
- Given user nhập URL không hợp lệ, when bấm Load Thumbnail, then app hiển thị lỗi dễ hiểu.

## 2. Analysis command
- Given đã có thumbnail, when user nhập lệnh phân tích và bấm Analyze, then app hiển thị subject, layout, colors, detected text, emotion, CTR hypothesis và tags.
- Given chưa có thumbnail, when user bấm Analyze, then app yêu cầu nhập thumbnail trước.

## 3. Inspiration suggestions
- Given analysis đã hoàn tất, when app sinh suggestions, then có ít nhất 4 inspiration cards.
- Given user chọn một inspiration, then concept đó được dùng để tạo prompt hoặc cập nhật trạng thái selected.

## 4. Prompt generation
- Given analysis đã hoàn tất, when bấm Generate Prompts, then app tạo ít nhất 3 prompt Flux.
- Given user bấm Use Prompt, then prompt được đưa vào ô render.
- Given user bấm Copy, then prompt được copy vào clipboard nếu trình duyệt hỗ trợ.

## 5. Flux render
- Given không có API key/endpoint, when bấm Render, then app tạo mock render thành công.
- Given có endpoint/API key sai, when bấm Render, then app hiển thị lỗi render.
- Given prompt rỗng, when bấm Render, then app báo cần nhập prompt.

## 6. Thumbnail editor
- Given có ảnh preview, when user chọn logo position, then logo xuất hiện đúng góc.
- Given user nhập overlay text mới, then text trên preview cập nhật ngay.
- Given user đổi preset style, font size, màu, badge, shadow, then preview phản ánh đúng thay đổi.
- Given user bấm Apply analyzed style, then style chữ được cập nhật theo preset.

## 7. Export
- Given preview có ảnh, text và logo, when bấm Export PNG, then trình duyệt tải file PNG.
- Given export lỗi do browser không hỗ trợ, then app hiển thị thông báo lỗi.

## 8. Responsive/UI
- Given màn hình desktop, then control panel và preview panel hiển thị cạnh nhau.
- Given màn hình nhỏ, then layout chuyển thành một cột dễ dùng.
