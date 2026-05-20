export function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') throw new Error('Vui lòng nhập link YouTube.');
  const value = input.trim();
  const patterns = [
    /youtube\.com\/watch\?.*v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
  ];
  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (match) return match[1];
  }
  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) return value;
  throw new Error('Link YouTube không hợp lệ hoặc không tìm thấy video ID.');
}

export function thumbnailUrls(videoId) {
  return {
    max: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    fallback: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
  };
}

export function analyzeThumbnail({ command, videoId }) {
  const base = command?.trim() || 'Phân tích thumbnail và đề xuất concept mới';
  const lower = base.toLowerCase();
  const niche = lower.includes('tài chính') ? 'tài chính / kiếm tiền' : lower.includes('phim') ? 'giải trí / review phim' : lower.includes('game') ? 'gaming' : 'YouTube discovery';
  return {
    subject: `Chủ thể trung tâm có độ tương phản cao, phù hợp nhóm ${niche}`,
    layout: 'Bố cục 3 lớp: nhân vật/sản phẩm lớn bên trái, text hook lớn bên phải, nền giàu tương phản.',
    colors: ['#E50914', '#111113', '#FACC15', '#FFFFFF'],
    detectedText: lower.includes('đọc') ? 'Text chính nên là hook ngắn 2-5 từ, chữ dày, viền rõ.' : 'Không OCR thật trong MVP; dùng style text đề xuất từ command.',
    emotion: 'Cảm xúc nên mạnh: bất ngờ, cấp bách, tò mò hoặc đối lập trước/sau.',
    ctrHypothesis: `Video ID ${videoId || 'demo'} có thể tăng CTR nếu thumbnail dùng một thông điệp duy nhất, subject lớn và màu nhấn đỏ/vàng.`,
    tags: ['high contrast', 'bold typography', niche, 'dramatic lighting', 'youtube thumbnail', 'red accent']
  };
}

export function createInspirations(analysis) {
  const tags = analysis?.tags || ['youtube thumbnail'];
  return [
    { id: 'pin-1', title: 'Hero Face Close-up', description: 'Cận mặt biểu cảm mạnh, nền tối, chữ hook đỏ/vàng.', tags: [tags[0], 'close-up', 'emotion'], visualHint: 'radial-gradient(circle at 30% 35%, #facc15, #e50914 35%, #111113 72%)' },
    { id: 'pin-2', title: 'Before / After Split', description: 'Chia đôi khung hình tạo đối lập rõ ràng, phù hợp storytelling.', tags: [tags[1], 'split layout', 'comparison'], visualHint: 'linear-gradient(115deg, #111113 0 50%, #e50914 50% 100%)' },
    { id: 'pin-3', title: 'Big Object Pop', description: 'Phóng to vật thể chính, thêm glow và shadow để tạo chiều sâu.', tags: [tags[2], 'object focus', 'glow'], visualHint: 'radial-gradient(circle at center, #ffffff, #f59e0b 28%, #09090b 70%)' },
    { id: 'pin-4', title: 'Minimal Shock Hook', description: 'Ít chữ, khoảng trống lớn, một câu hook gây tò mò.', tags: [tags[3], 'minimal', 'shock hook'], visualHint: 'linear-gradient(145deg, #09090b, #27272a, #e50914)' }
  ];
}

export function generatePrompts(analysis, inspiration) {
  const concept = inspiration?.title || 'High CTR YouTube thumbnail';
  const niche = analysis?.tags?.[2] || 'YouTube content';
  const shared = '16:9 YouTube thumbnail, ultra sharp, professional commercial design, strong red accent, clean text safe area, high contrast, dramatic lighting';
  return [
    { id: 'p1', title: 'Concept Hero CTR', prompt: `${shared}, ${concept}, main subject large in foreground, emotional expression, ${niche}, empty right side for bold Vietnamese headline`, negativePrompt: 'blurry, low contrast, messy text, watermark, extra fingers, distorted face' },
    { id: 'p2', title: 'Concept Split Before After', prompt: `${shared}, split-screen transformation concept, left side problem, right side success result, cinematic depth, ${niche}`, negativePrompt: 'flat design, crowded layout, unreadable typography, logo artifacts' },
    { id: 'p3', title: 'Concept Object Pop', prompt: `${shared}, oversized central object popping out, red glow rim light, premium YouTube SEO thumbnail, ${niche}`, negativePrompt: 'dull colors, tiny subject, excessive details, realistic text gibberish' },
    { id: 'p4', title: 'Concept Minimal Shock', prompt: `${shared}, minimal dark background, one shocking visual symbol, strong negative space for headline, ${niche}`, negativePrompt: 'busy background, weak focal point, noisy image, random letters' }
  ];
}

export async function renderWithFlux({ endpoint, apiKey, model, prompt }) {
  if (!prompt?.trim()) throw new Error('Vui lòng nhập prompt trước khi render.');
  if (!endpoint || !apiKey) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#09090B"/><stop offset="0.55" stop-color="#E50914"/><stop offset="1" stop-color="#FACC15"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="365" cy="330" r="190" fill="#ffffff" opacity="0.18"/><text x="70" y="110" fill="#fff" font-size="44" font-family="Arial" font-weight="700">MOCK FLUX RENDER</text><text x="70" y="610" fill="#fff" font-size="32" font-family="Arial">${escapeXml((model || 'flux-dev') + ' · ' + prompt.slice(0, 70))}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` }, body: JSON.stringify({ model, prompt, aspect_ratio: '16:9' }) });
  if (!res.ok) throw new Error(`Flux API lỗi: ${res.status}`);
  const data = await res.json();
  return data.image_url || data.output?.[0] || data.url;
}

function escapeXml(str) {
  return str.replace(/[<>&'\"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '\"': '&quot;', "'": '&apos;' }[c]));
}
