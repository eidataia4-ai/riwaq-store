import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'رِواق | بيتك يبدأ من هنا',
  description: 'اكتشف الأثاث والأدوات المنزلية من رِواق.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
