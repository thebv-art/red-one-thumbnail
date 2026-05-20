# Backlog - Red One Thumbnail

## Sprint 1 - Foundation
1. Tạo project React + Vite.
2. Thiết lập design tokens theo design system.
3. Xây layout chính gồm header, control column, preview/editor column.
4. Tạo state model cho thumbnailUrl, analysis, inspirations, prompts, render config, editor settings.

## Sprint 2 - YouTube extractor
1. Viết hàm extractYouTubeId hỗ trợ watch, youtu.be, shorts, embed.
2. Tạo ThumbnailInput component.
3. Implement load thumbnail với maxresdefault và fallback hqdefault.
4. Thêm validation và error message.

## Sprint 3 - Analysis & inspiration
1. Tạo command input.
2. Viết mock thumbnailAnalyzer trả analysis có cấu trúc.
3. Tạo AnalysisPanel.
4. Viết inspirationService sinh Pinterest-style cards.
5. Tạo InspirationGrid và selected inspiration state.

## Sprint 4 - Prompt generator
1. Viết promptGenerator sinh ít nhất 4 prompt Flux.
2. Tạo PromptPanel với Use Prompt và Copy Prompt.
3. Tạo RenderPromptBox để chỉnh prompt trước khi render.
4. Thêm negative prompt hiển thị/copy.

## Sprint 5 - Flux render
1. Tạo FluxSettings component cho endpoint, API key, model.
2. Viết fluxRenderService có API mode và mock mode.
3. Thêm loading/success/error states.
4. Hiển thị rendered image trong editor.

## Sprint 6 - Thumbnail editor
1. Tạo 16:9 preview canvas bằng DOM.
2. Thêm logo RED ONE ở 4 góc.
3. Thêm text overlay editor.
4. Thêm style presets và nút Apply analyzed style.
5. Cho phép chọn ảnh nguồn: original hoặc rendered.

## Sprint 7 - Export & QA
1. Cài html-to-image để export PNG.
2. Implement exportService.
3. Viết smoke tests cho extractor/service logic.
4. Kiểm thử theo test scenarios.
5. Fix lỗi UI, responsive và edge cases.

## Definition of Done
- App chạy được bằng `npm run dev`.
- Build production thành công bằng `npm run build`.
- Tối thiểu các test service logic pass.
- User hoàn thành workflow: URL → analysis → inspiration → prompt → render → edit → export.
