
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { BootSequence } from "@/components/BootSequence";
import { BackgroundParticles } from "@/components/BackgroundParticles";
import { FirebaseClientProvider } from '@/firebase';
import { AuthGuard } from '@/components/AuthGuard';

export const metadata: Metadata = {
  title: 'Quantaly',
  description: 'Interfaccia AI Privata per Studenti Avanzati.',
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
  themeColor: '#0052CC',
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
      </head>
      <body className="font-body antialiased scanlines">
        <FirebaseClientProvider>
          <AuthGuard>
            <BootSequence />
            <div className="mesh-background" />
            <BackgroundParticles />
            {children}
            <Toaster />
          </AuthGuard>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
