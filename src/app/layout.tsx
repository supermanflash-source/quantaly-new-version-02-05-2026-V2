
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Quantaly',
  description: 'Piattaforma AI privata e locale per studenti avanzati.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Quantaly',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#FF2D78',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              // Registrazione Service Worker per Offline Mode
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch(err => console.error('SW Error:', err));
                });
              }

              const settingsStr = localStorage.getItem('quantaly-settings');
              const html = document.documentElement;
              if (settingsStr) {
                const settings = JSON.parse(settingsStr);
                if (settings.textSize) html.style.fontSize = settings.textSize + 'px';
                html.classList.remove('dark', 'theme-solarized');
                if (settings.theme === 'solarized') {
                  html.classList.add('theme-solarized');
                } else {
                  html.classList.add('dark');
                }
              } else {
                html.classList.add('dark');
              }
            } catch (e) {
              console.error('Bootstrap error:', e);
            }
          })();
        `}} />
      </head>
      <body className="font-body antialiased selection:bg-primary/40 selection:text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
