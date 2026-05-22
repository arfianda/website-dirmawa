import './globals.css';
import LayoutClient from './layout-client';

export const metadata = {
  title: 'Direktorat Kemahasiswaan Universitas Pelita Bangsa',
  description: 'Portal resmi Direktorat Kemahasiswaan Universitas Pelita Bangsa',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col justify-between bg-gray-50 text-gray-800 font-sans selection:bg-amber-500/30">
        <LayoutClient />
      </body>
    </html>
  );
}