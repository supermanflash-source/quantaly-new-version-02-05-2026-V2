import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Quantaly — Studia meglio con l\'AI',
  description: 'Quantaly è la web app AI gratuita per studenti italiani. Tutor AI conversazionale, flashcard, quiz multiplayer e altro.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              const settings = JSON.parse(localStorage.getItem('quantaly-settings') || '{}');
              if (settings.textSize) {
                document.documentElement.style.fontSize = settings.textSize + 'px';
              }
              if (settings.theme === 'solarized') {
                document.documentElement.classList.add('theme-solarized');
              }
            } catch (e) {}
          })();
        `}} />
      </head>
      <body className="font-body antialiased bg-[#05040a] text-white selection:bg-primary/30 selection:text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}