import type { Metadata } from 'next';
import { db, today, tamilDate } from '@/lib/db';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'நிர்வாகம் | மாவு ஸ்பாட்', robots: { index: false, follow: false } };
type Entry = { id: string; name: string; phone: string; quantity: number; created_at: Date };
export default async function Admin({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const params = await searchParams;
  const current = today();
  const candidate = params.date || '';
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(candidate) && !isNaN(Date.parse(candidate)) && new Date(candidate).toISOString().slice(0, 10) === candidate;
  const date = valid ? candidate : current;
  let entries: Entry[] = [], count = 0, packets = 0, failed = false;
  try {
    const results = await Promise.all([db().query<Entry>('SELECT id, name, phone, quantity, created_at FROM requests WHERE request_date = $1 ORDER BY created_at DESC', [date]), db().query('SELECT count(*)::int AS count, COALESCE(sum(quantity), 0)::text AS packets FROM requests WHERE request_date = $1', [current])]);
    entries = results[0].rows; count = results[1].rows[0].count; packets = Number(results[1].rows[0].packets);
  } catch { failed = true; }
  return <div className="site admin"><header className="header"><a href="/" className="brand"><span className="brand-icon">மாஸ்</span>மாவு ஸ்பாட்</a><span className="admin-label">நிர்வாகம்</span></header><main className="admin-main"><div className="admin-title"><div><span className="eyebrow">இன்றைய ஒரு பார்வை</span><h1>மாவு கோரிக்கைகள்</h1><p>{tamilDate(current)}</p></div><a className="refresh" href={`/admin/sivakan?date=${date}`}>↻ புதுப்பிக்க</a></div><section className="stat"><span className="stat-icon">✓</span><div><p>இன்று உறுதி செய்தவர்கள்</p><strong>{failed ? '—' : count}<small>பேர்</small></strong></div><div className="packet-total"><p>இன்றைய பாக்கெட்டுகள்</p><strong>{failed ? '—' : packets}</strong></div></section><section className="admin-table"><div className="table-heading"><div><h2>உறுதி செய்தவர்கள்</h2><p>{tamilDate(date)} · {failed ? '—' : entries.length} பதிவுகள் · {failed ? '—' : entries.reduce((sum, entry) => sum + entry.quantity, 0)} பாக்கெட்டுகள்</p></div><form className="date-filter"><label htmlFor="date">தேதி</label><input id="date" type="date" name="date" defaultValue={date} required /><button type="submit">காட்டு →</button></form></div>{failed ? <div className="empty error" role="alert">தகவல்களைப் பெற முடியவில்லை. தரவுத்தள இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.</div> : entries.length === 0 ? <div className="empty"><span>☀</span><h3>இன்னும் பதிவுகள் இல்லை</h3><p>இந்தத் தேதியில் உறுதி செய்யப்படும் கோரிக்கைகள் இங்கே தெரியும்.</p></div> : <div className="table-scroll"><table><thead><tr><th>எண்</th><th>பெயர்</th><th>அலைபேசி எண்</th><th>பாக்கெட்டுகள்</th><th>பதிவு நேரம்</th><th>நிலை</th></tr></thead><tbody>{entries.map((entry, index) => <tr key={entry.id}><td>{index + 1}</td><td className="person">{entry.name}</td><td><a href={`tel:+91${entry.phone}`}>{entry.phone}</a></td><td>{entry.quantity}</td><td>{new Intl.DateTimeFormat('ta-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(entry.created_at)}</td><td><span className="badge">✓ உறுதி</span></td></tr>)}</tbody></table></div>}</section><p className="admin-foot">தேதி மற்றும் நேரம் இந்திய நேரப்படி காட்டப்படுகின்றன.</p></main></div>;
}
