# Design System - Red One Thumbnail

## 1. Nguyên tắc thiết kế
- Professional: phù hợp môi trường làm việc SEO/creative.
- Fast workflow: chia theo các bước rõ ràng từ input đến export.
- Visual-first: preview lớn, control gọn.
- Brand-aware: nhấn mạnh RED ONE bằng màu đỏ, đen, trắng.

## 2. Màu sắc
- Red One Primary: `#E50914`.
- Deep Black: `#09090B`.
- Surface Dark: `#111113`.
- Surface Card: `#18181B`.
- Text Primary: `#FAFAFA`.
- Text Secondary: `#A1A1AA`.
- Border: `#27272A`.
- Success: `#22C55E`.
- Warning: `#F59E0B`.

## 3. Typography
- Font chính: Inter, system-ui, sans-serif.
- Heading: 24-32px, weight 800.
- Section title: 16-18px, weight 700.
- Body: 14-16px, weight 400-500.
- Label: 12px uppercase tracking.

## 4. Layout
- Desktop: 12-column grid.
- Left panel: workflow controls.
- Right panel: preview/editor.
- Cards bo góc 20px, shadow nhẹ.
- Sticky preview để user luôn thấy kết quả.

## 5. Component styles
- Button primary: nền đỏ, chữ trắng, hover sáng hơn.
- Button secondary: nền card, border xám.
- Input: nền đen/card, border rõ, focus red glow.
- Tag: capsule nhỏ, nền đỏ mờ hoặc xám.
- Inspiration card: thumbnail gradient, title, description, tags.

## 6. Editor visual
- Preview tỷ lệ 16:9.
- Logo badge RED ONE có nền đỏ/đen.
- Text overlay mặc định dạng badge đen hoặc đỏ, chữ trắng lớn, shadow bật.
- Safe area padding tối thiểu 5% chiều rộng.

## 7. Motion
- Hover scale rất nhẹ cho card/button.
- Loading spinner hoặc shimmer khi render.
- Không dùng animation gây phân tâm.
