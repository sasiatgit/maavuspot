import { Pool } from 'pg';
const globalDb = globalThis as unknown as { maavuPool?: Pool };
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!globalDb.maavuPool) globalDb.maavuPool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
  return globalDb.maavuPool;
}
export function today() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
export function tamilDate(date: string) {
  return new Intl.DateTimeFormat('ta-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(`${date}T12:00:00+05:30`));
}
