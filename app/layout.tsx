import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Balaji Constructions | The House Journey',
  description: 'A private guided home-planning experience.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
