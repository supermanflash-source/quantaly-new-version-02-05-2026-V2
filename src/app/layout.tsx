import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Quantaly — Studia meglio con l\'AI',
  description: 'Quantaly è la web app AI definitiva per studenti. Tutor AI, flashcard, quiz e simulazioni d\'esame.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
        {/* Anti-flash script for settings and themes */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              const settingsStr = localStorage.getItem('quantaly-settings');
              if (settingsStr) {
                const settings = JSON.parse(settingsStr);
                if (settings.textSize) {
                  document.documentElement.style.fontSize = settings.textSize + 'px';
                }
                if (settings.theme === 'solarized') {
                  document.documentElement.classList.add('theme-solarized');
                }
              }
            } catch (e) {
              console.error('Settings bootstrap error:', e);
            }
          })();
        `}} />
      </head>
      <body className="font-body antialiased selection:bg-primary/30 selection:text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}