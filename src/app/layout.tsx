import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Quantaly — AI Power-User Studio',
  description: 'La piattaforma AI definitiva per lo studio avanzato. Evolved, futuristic, powerful.',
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
        {/* Anti-flash critical script for settings persistence */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              const settingsStr = localStorage.getItem('quantaly-settings');
              if (settingsStr) {
                const settings = JSON.parse(settingsStr);
                const html = document.documentElement;
                
                if (settings.textSize) {
                  html.style.fontSize = settings.textSize + 'px';
                }
                
                if (settings.theme === 'solarized') {
                  html.classList.add('theme-solarized');
                  html.classList.remove('dark');
                } else {
                  html.classList.add('dark');
                  html.classList.remove('theme-solarized');
                }
              } else {
                document.documentElement.classList.add('dark');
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