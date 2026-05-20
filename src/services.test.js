import { describe, expect, it } from 'vitest';
import { extractYouTubeId, analyzeThumbnail, createInspirations, generatePrompts } from './services.js';

describe('Red One Thumbnail services', () => {
  it('extracts youtube ids from common URL formats', () => {
    expect(extractYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeId('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });
  it('rejects invalid links', () => {
    expect(() => extractYouTubeId('not-a-youtube-link')).toThrow();
  });
  it('generates analysis, inspirations and prompts', () => {
    const analysis = analyzeThumbnail({ command: 'đọc ảnh tài chính', videoId: 'dQw4w9WgXcQ' });
    expect(analysis.tags.length).toBeGreaterThan(3);
    expect(createInspirations(analysis)).toHaveLength(4);
    expect(generatePrompts(analysis, createInspirations(analysis)[0]).length).toBeGreaterThanOrEqual(3);
  });
});
