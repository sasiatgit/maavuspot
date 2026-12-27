import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
export async function POST(request: Request) {
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'சரியான விவரங்களை உள்ளிடவும்.' }, { status: 400 }); }
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const phone = typeof body?.phone === 'string' ? body.phone.replace(/[\s-]/g, '') : '';
  if (!name || name.length > 80 || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: 'பெயரையும் சரியான 10 இலக்க அலைபேசி எண்ணையும் உள்ளிடவும்.' }, { status: 400 });
  }
  const quantity = body.quantity === undefined ? 1 : body.quantity;
  if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 2147483647) {
    return NextResponse.json({ error: 'பாக்கெட் எண்ணிக்கையை 1 அல்லது அதற்கு மேற்பட்ட முழு எண்ணாக உள்ளிடவும்.' }, { status: 400 });
  }
  try {
    const result = await db().query('INSERT INTO requests (name, phone, quantity) VALUES ($1, $2, $3) ON CONFLICT (request_date, phone) DO NOTHING RETURNING id', [name, phone, quantity]);
    return NextResponse.json({ message: result.rowCount ? 'உங்கள் பதிவு ஏற்றுக்கொள்ளப்பட்டது. நன்றி!' : 'இந்த எண்ணில் இன்றைய கோரிக்கை ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது.' });
  } catch (error) {
    console.error('Request save failed:', error instanceof Error ? error.message : 'Unknown database error');
    return NextResponse.json({ error: 'இப்போது பதிவு செய்ய முடியவில்லை. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.' }, { status: 503 });
  }
}
