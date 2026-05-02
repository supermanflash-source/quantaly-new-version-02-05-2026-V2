import type {Metadata} from 'next';
import './globals.css';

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
      </head>
      <body className="font-body antialiased bg-[#0A0A0A] text-white selection:bg-primary/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}