# Architecture - Red One Thumbnail

## 1. Tổng quan
MVP được thiết kế dạng frontend-first web app, có thể chạy độc lập để demo và dễ nâng cấp thành production bằng cách thay mock services thành API thật.

## 2. Kiến trúc lớp
```text
UI Layer
  ├── Input Panel
  ├── Analysis Panel
  ├── Inspiration Panel
  ├── Prompt Panel
  ├── Render Panel
  └── Thumbnail Editor

Application State Layer
  ├── videoUrl, thumbnailUrl
  ├── analysisResult
  ├── inspirations
  ├── generatedPrompts
  ├── selectedPrompt
  ├── renderedImage
  └── editorSettings

Domain Services
  ├── youtubeExtractor
  ├── thumbnailAnalyzer
  ├── inspirationService
  ├── promptGenerator
  ├── fluxRenderService
  └── exportService

External Integrations
  ├── YouTube image CDN
  ├── Pinterest API / mock adapter
  └── Flux API / mock adapter
```

## 3. Frontend
- React + Vite.
- Component-based UI.
- Canvas/DOM hybrid preview for thumbnail editing.
- Client-side PNG export bằng html-to-image.

## 4. Services
### youtubeExtractor
- Input: YouTube URL.
- Output: videoId, maxResUrl, fallbackUrl.
- Validate URL và thông báo lỗi.

### thumbnailAnalyzer
- MVP: rule-based/mock analysis từ command + thumbnail context.
- Production: thay bằng Vision/OCR model.
- Output: subject, layout, color palette, text assumptions, emotion, CTR hypothesis, tags.

### inspirationService
- MVP: sinh inspiration cards từ tags.
- Production: Pinterest API hoặc image search provider.

### promptGenerator
- Input: analysis + selected inspiration.
- Output: danh sách Flux prompts có concept khác nhau.

### fluxRenderService
- Nếu có endpoint/API key: gọi API render.
- Nếu chưa có: trả mock rendered image gradient/card.
- Có error handling.

### exportService
- Capture editor preview thành PNG.
- Tên file: `red-one-thumbnail-{timestamp}.png`.

## 5. Dữ liệu chính
```ts
type AnalysisResult = {
  subject: string;
  layout: string;
  colors: string[];
  detectedText: string;
  emotion: string;
  ctrHypothesis: string;
  tags: string[];
};

type Inspiration = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  visualHint: string;
};

type PromptIdea = {
  id: string;
  title: string;
  prompt: string;
  negativePrompt: string;
};

type EditorSettings = {
  logoPosition: 'none' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  overlayText: string;
  textStyle: string;
  fontSize: number;
  textColor: string;
  badgeColor: string;
  shadow: boolean;
};
```

## 6. Luồng dữ liệu
1. URL YouTube → extractor → thumbnailUrl.
2. thumbnailUrl + command → analyzer → analysisResult.
3. analysisResult.tags → inspirationService → inspirations.
4. analysisResult + selected inspiration → promptGenerator → prompts.
5. selectedPrompt → fluxRenderService → renderedImage.
6. renderedImage/thumbnailUrl + editorSettings → editor preview → export PNG.

## 7. Bảo mật
- API key chỉ nằm trong state trình duyệt.
- Không log API key.
- Production nên dùng backend proxy để bảo vệ secret key.

## 8. Khả năng mở rộng
- Thêm backend Node/NestJS khi cần lưu project/history.
- Thêm queue render nếu Flux render lâu.
- Thêm asset library, brand kit, user auth.
- Thay mock Pinterest bằng API thật qua adapter.
