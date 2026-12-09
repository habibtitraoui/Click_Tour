import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Click Tour', description: 'Discover flights, trips, visa offers and travel agencies with Click Tour.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
