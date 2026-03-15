import type { Metadata, Viewport } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { ClientProviders } from '@/components/ClientProviders';
import TabBar from '@/components/TabBar';
import AdBanner from '@/components/AdBanner';

export const metadata: Metadata = {
  title: 'بصائر - حكم وتفسير أحلام',
  description: 'تطبيق يقدم حكم واقتباسات ملهمة وتفسير الأحلام المستند إلى التراث الإسلامي.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#1B4D3E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ClientProviders>
          <div className="relative flex min-h-screen w-full flex-col bg-secondary">
            <main className="flex-1 pb-28">
              {children}
            </main>
            <div className="fixed bottom-0 left-0 right-0 z-50">
               <AdBanner />
               <TabBar />
            </div>
          </div>
          <Toaster />
        </ClientProviders>
      </body>
    </html>
  );
}
