import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'மாவு ஸ்பாட் | இன்றைக்கு மாவு வேண்டுமா?', description: 'உங்கள் இன்றைய மாவு தேவையை எளிதாகப் பதிவு செய்யுங்கள்.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ta"><body>{children}</body></html>;
}
