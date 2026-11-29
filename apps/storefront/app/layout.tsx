import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'نوفارو | بيتك يبدأ من هنا',
  description: 'اكتشف منتجات متنوعة من متاجر وبائعين متعددين على نوفارو.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
