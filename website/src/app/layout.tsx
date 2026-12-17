import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

const description =
  'A fast, modern terminal client for YouTube Music — search, play, queue, and manage your library without leaving the shell.';

export const metadata: Metadata = {
  metadataBase: new URL('https://github.com/arynothic/ytmusic-cli'),
  title: { default: 'ytmusic — YouTube Music, right in your terminal', template: '%s · ytmusic' },
  description,
  keywords: ['youtube music', 'terminal', 'tui', 'cli', 'mpv', 'yt-dlp', 'ytmusic-tui'],
  openGraph: {
    title: 'ytmusic — YouTube Music, right in your terminal',
    description,
    type: 'website',
    siteName: 'ytmusic-tui',
  },
  twitter: { card: 'summary_large_image', title: 'ytmusic-tui', description },
};

export const viewport: Viewport = { themeColor: '#0a0c10' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint to avoid a flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('ytmusic-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
