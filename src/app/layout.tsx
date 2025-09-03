import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Toaster } from '@/components/ui/toaster'
import Chatbot from '@/components/chatbot'
import './globals.css'
import AnimatedCursor from '@/components/animated-cursor'

export const metadata: Metadata = {
  title: 'The Shining Lights - Premier Event Planning',
  description: 'The Shining Lights offers premier event planning services for weddings, corporate events, and parties. Let us make your event unforgettable.',
  keywords: ['event planning', 'weddings', 'corporate events', 'party planner', 'The Shining Lights'],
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
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AnimatedCursor />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Chatbot />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
