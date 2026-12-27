'use client';
import { useState, type FormEvent } from 'react';
export default function RequestForm() {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: data.get('name'), phone: data.get('phone'), quantity: Number(data.get('quantity')) }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setMessage(result.message);
    } catch (error) { setError(error instanceof Error ? error.message : 'மீண்டும் முயற்சிக்கவும்.'); }
    finally { setBusy(false); }
  }
  if (message || choice === 'no') return <div className="done" role="status"><span className="done-icon">{message ? '✓' : '♡'}</span><h2>{message ? 'பதிவு நிறைவு' : 'சரி, பரவாயில்லை!'}</h2><p>{message || 'மாவு தேவைப்படும் நாளில் மீண்டும் வாருங்கள்.'}</p>{message ? <p className="collection-reminder">இன்று மாலை மறக்காமல் பெற்றுக் கொள்ளவும்.</p> : <button className="text-button" onClick={() => { setMessage(''); setChoice(null); setError(''); }}>முகப்புக்குத் திரும்பு ←</button>}</div>;
  return <><div className="question"><span className="step">ஒரு சிறிய கேள்வி</span><h2>இன்றைக்கு மாவு<br />வேண்டுமா?</h2><p>உங்கள் விருப்பத்தைத் தேர்வு செய்யுங்கள்.</p></div><div className="choices"><button type="button" aria-pressed={choice === 'yes'} className={`choice ${choice === 'yes' ? 'selected' : ''}`} onClick={() => setChoice('yes')}><span className="choice-symbol">✓</span><strong>ஆம், வேண்டும்</strong><span className="radio" /></button><button type="button" className="choice no" aria-pressed={false} onClick={() => setChoice('no')}><span className="choice-symbol">−</span><strong>இன்று வேண்டாம்</strong><span className="radio" /></button></div>{choice === 'yes' ? <form onSubmit={submit} className="details"><div className="form-heading"><span>உங்கள் விவரங்கள்</span><span>உங்கள் மாவு தேவையைப் பதிவு செய்யுங்கள்</span></div><label htmlFor="name">உங்கள் பெயர்</label><input id="name" name="name" autoComplete="name" maxLength={80} required placeholder="பெயரை உள்ளிடவும்" /><label htmlFor="phone">அலைபேசி எண்</label><div className="phone-input"><span>+91</span><input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} required placeholder="10 இலக்க எண்" title="6, 7, 8 அல்லது 9 இல் தொடங்கும் 10 இலக்க எண்" /></div><label htmlFor="quantity">எத்தனை பாக்கெட்டுகள் வேண்டும்?</label><input id="quantity" name="quantity" type="number" inputMode="numeric" min={1} max={2147483647} step={1} defaultValue={1} required />{error && <p role="alert" className="error">{error}</p>}<button className="primary" disabled={busy}>{busy ? 'பதிவு செய்யப்படுகிறது…' : 'உறுதி செய்யுங்கள்'}<span>→</span></button></form> : <p className="hint">“ஆம்” என்பதைத் தேர்வு செய்து,<br />பெயர் மற்றும் அலைபேசி எண்ணைப் பதிவு செய்யுங்கள்.</p>}</>;
}
