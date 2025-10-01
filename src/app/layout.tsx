import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { BibleProvider } from '@/context/bible-context';
import { BibleNav } from '@/components/bible-nav';
import { Header } from '@/components/header';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Cebuano Bible Reader',
  description: 'A multi-column Cebuano and English Bible reader.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,700;1,7..72,400;1,7..72,700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased')}>
        <BibleProvider>
          <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
            <BibleNav />
            <div className="flex flex-col">
              <Header />
              <main className="flex flex-1 flex-col gap-4 bg-background p-4 md:gap-8 md:p-8">
                {children}
              </main>
            </div>
          </div>
          <Toaster />
        </BibleProvider>
      </body>
    </html>
  );
}
