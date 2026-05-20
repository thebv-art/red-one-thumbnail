import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { toPng } from 'html-to-image';
import { Download, Wand2, ImagePlus, Copy, Play, Sparkles } from 'lucide-react';
import { analyzeThumbnail, createInspirations, extractYouTubeId, generatePrompts, renderWithFlux, thumbnailUrls } from './services.js';
import './styles.css';

const textPresets = {
  shock: { label: 'Shock Red', textColor: '#FFFFFF', badgeColor: '#E50914', fontSize: 58, shadow: true },
  premium: { label: 'Premium Black', textColor: '#FAFAFA', badgeColor: '#09090B', fontSize: 52, shadow: true },
  viral: { label: 'Viral Yellow', textColor: '#09090B', badgeColor: '#FACC15', fontSize: 56, shadow: true }
};

function App() {
  const [url, setUrl] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [videoId, setVideoId] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [source, setSource] = useState('original');
  const [command, setCommand] = useState('Đọc nội dung ảnh và đề xuất concept mới cho video tài chính');
  const [analysis, setAnalysis] = useState(null);
  const [inspirations, setInspirations] = useState([]);
  const [selectedInspiration, setSelectedInspiration] = useState(null);
  const [prompts, setPrompts] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [rendered, setRendered] = useState('');
  const [flux, setFlux] = useState({ endpoint: '', apiKey: '', model: 'flux-dev' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [editor, setEditor] = useState({ logoPosition: 'top-right', overlayText: 'ĐỔI CUỘC CHƠI', preset: 'shock', ...textPresets.shock });
  const previewRef = useRef(null);

  function loadThumbnail() {
    setError('');
    try {
      const id = extractYouTubeId(url);
      setVideoId(id);
      setThumbnail(thumbnailUrls(id).max);
      setStatus('Đã lấy thumbnail YouTube.');
    } catch (e) { setError(e.message); }
  }

  function handleImgError(e) {
    if (videoId && !e.currentTarget.dataset.fallback) {
      e.currentTarget.dataset.fallback = '1';
      setThumbnail(thumbnailUrls(videoId).fallback);
    }
  }

  function runAnalysis() {
    if (!thumbnail) { setError('Hãy load thumbnail trước khi phân tích.'); return; }
    setError('');
    const result = analyzeThumbnail({ command, videoId });
    setAnalysis(result);
    const pins = createInspirations(result);
    setInspirations(pins);
    setSelectedInspiration(pins[0]);
    const nextPrompts = generatePrompts(result, pins[0]);
    setPrompts(nextPrompts);
    setSelectedPrompt(nextPrompts[0].prompt);
    setStatus('Đã phân tích thumbnail và sinh inspiration/prompt.');
  }

  function chooseInspiration(item) {
    setSelectedInspiration(item);
    const next = generatePrompts(analysis, item);
    setPrompts(next);
    setSelectedPrompt(next[0].prompt);
  }

  async function renderImage() {
    setError(''); setStatus('Đang render...');
    try {
      const image = await renderWithFlux({ ...flux, prompt: selectedPrompt });
      setRendered(image); setSource('rendered'); setStatus(flux.endpoint && flux.apiKey ? 'Render Flux thành công.' : 'Đã tạo mock render vì chưa có Flux API.');
    } catch (e) { setError(e.message); setStatus(''); }
  }

  async function exportPng() {
    if (!previewRef.current) return;
    try {
      const dataUrl = await toPng(previewRef.current, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement('a');
      link.download = `red-one-thumbnail-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      setStatus('Đã export PNG.');
    } catch (e) { setError('Không thể export PNG trong trình duyệt này.'); }
  }

  function applyPreset(key) {
    setEditor(prev => ({ ...prev, preset: key, ...textPresets[key] }));
  }

  const imageForPreview = source === 'rendered' && rendered ? rendered : thumbnail;

  return <div className="app">
    <header className="hero">
      <div><div className="eyebrow">RED ONE SEO TOOLKIT</div><h1>Red One Thumbnail</h1><p>Từ link YouTube đến phân tích, inspiration, prompt Flux, render và export thumbnail trong một workflow.</p></div>
      <button className="primary" onClick={exportPng}><Download size={18}/> Export PNG</button>
    </header>

    {error && <div className="alert error">{error}</div>}
    {status && <div className="alert ok">{status}</div>}

    <main className="grid">
      <section className="stack">
        <Card title="1. Lấy thumbnail từ YouTube" icon={<ImagePlus size={18}/>}>
          <label>Link YouTube</label><div className="row"><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://youtu.be/..."/><button onClick={loadThumbnail}>Load</button></div>
          {videoId && <p className="muted">Video ID: {videoId}</p>}
        </Card>

        <Card title="2. Phân tích bằng lệnh" icon={<Wand2 size={18}/>}>
          <textarea value={command} onChange={e=>setCommand(e.target.value)} rows={3}/>
          <button className="primary full" onClick={runAnalysis}><Sparkles size={16}/> Analyze & Generate</button>
          {analysis && <div className="analysis">
            <Info label="Subject" value={analysis.subject}/><Info label="Layout" value={analysis.layout}/><Info label="Text" value={analysis.detectedText}/><Info label="CTR" value={analysis.ctrHypothesis}/>
            <div className="tags">{analysis.tags.map(t => <span key={t}>{t}</span>)}</div>
          </div>}
        </Card>

        <Card title="3. Inspiration kiểu Pinterest">
          <div className="pins">{inspirations.map(item => <button key={item.id} className={`pin ${selectedInspiration?.id===item.id?'active':''}`} onClick={()=>chooseInspiration(item)}>
            <div className="pinArt" style={{background:item.visualHint}}/><strong>{item.title}</strong><p>{item.description}</p><small>{item.tags.join(' · ')}</small>
          </button>)}</div>
        </Card>

        <Card title="4. Prompt Flux & Render" icon={<Play size={18}/>}>
          <div className="promptList">{prompts.map(p => <div key={p.id} className="promptCard"><div><strong>{p.title}</strong><p>{p.prompt}</p><small>Negative: {p.negativePrompt}</small></div><div className="miniBtns"><button onClick={()=>setSelectedPrompt(p.prompt)}>Use</button><button onClick={()=>navigator.clipboard?.writeText(p.prompt)}><Copy size={14}/></button></div></div>)}</div>
          <label>Prompt render</label><textarea rows={4} value={selectedPrompt} onChange={e=>setSelectedPrompt(e.target.value)} placeholder="Chọn hoặc nhập prompt Flux"/>
          <div className="two"><input placeholder="Flux endpoint" value={flux.endpoint} onChange={e=>setFlux({...flux, endpoint:e.target.value})}/><input placeholder="Flux model" value={flux.model} onChange={e=>setFlux({...flux, model:e.target.value})}/></div>
          <input type="password" placeholder="Flux API key (không lưu lên server)" value={flux.apiKey} onChange={e=>setFlux({...flux, apiKey:e.target.value})}/>
          <button className="primary full" onClick={renderImage}>Render / Mock Render</button>
        </Card>
      </section>

      <aside className="stack sticky">
        <Card title="5. Thumbnail Editor">
          <div className="toolbar two"><select value={source} onChange={e=>setSource(e.target.value)}><option value="original">Original thumbnail</option><option value="rendered">Rendered image</option></select><select value={editor.logoPosition} onChange={e=>setEditor({...editor, logoPosition:e.target.value})}><option value="none">No logo</option><option value="top-left">Logo top-left</option><option value="top-right">Logo top-right</option><option value="bottom-left">Logo bottom-left</option><option value="bottom-right">Logo bottom-right</option></select></div>
          <div className="preview" ref={previewRef}>{imageForPreview ? <img src={imageForPreview} onError={handleImgError} crossOrigin="anonymous"/> : <div className="empty">Load thumbnail để bắt đầu</div>}{editor.logoPosition !== 'none' && <div className={`logo ${editor.logoPosition}`}>RED<br/>ONE</div>}<div className="overlayText" style={{fontSize:editor.fontSize, color:editor.textColor, background:editor.badgeColor, textShadow:editor.shadow?'0 5px 18px #000':'none'}}>{editor.overlayText}</div></div>
          <label>Text overlay</label><input value={editor.overlayText} onChange={e=>setEditor({...editor, overlayText:e.target.value})}/>
          <div className="two"><select value={editor.preset} onChange={e=>applyPreset(e.target.value)}>{Object.entries(textPresets).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select><input type="number" value={editor.fontSize} onChange={e=>setEditor({...editor, fontSize:Number(e.target.value)})}/></div>
          <div className="two"><label className="color">Text <input type="color" value={editor.textColor} onChange={e=>setEditor({...editor, textColor:e.target.value})}/></label><label className="color">Badge <input type="color" value={editor.badgeColor} onChange={e=>setEditor({...editor, badgeColor:e.target.value})}/></label></div>
          <label className="check"><input type="checkbox" checked={editor.shadow} onChange={e=>setEditor({...editor, shadow:e.target.checked})}/> Bật shadow chữ</label>
          <button onClick={()=>applyPreset('shock')} className="full">Sao chép style chữ đã phân tích</button>
        </Card>
      </aside>
    </main>
  </div>;
}

function Card({ title, icon, children }) { return <section className="card"><h2>{icon}{title}</h2>{children}</section>; }
function Info({ label, value }) { return <div className="info"><b>{label}</b><span>{value}</span></div>; }

createRoot(document.getElementById('root')).render(<App />);
