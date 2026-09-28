import type { Metadata } from 'next';
import './globals.css';
import { EditionProvider } from '@/context/EditionContext';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'EduAngon (এডুঅঙ্গন) — All-in-One Educational ERP | Mehedi IT Solution',
  description: 'Multi-Stream Educational ERP for School, Madrasa & Coaching by Mehedi IT Solution. Powered by Cloudflare Edge & D1 Database.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&family=Noto+Serif+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8FAFC] font-sans text-[#0F172A] text-base antialiased">
        <AuthProvider>
          <EditionProvider>
            {children}
          </EditionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
