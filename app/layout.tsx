import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import './globals.css';
import './subtle.css';
import './cinematic.css';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm', display: 'swap' });

const title = 'Arjun Manivannan — AI Agent Automation × Backend Systems';
const description = 'Arjun Manivannan is a Computer Science student and AI Automation Intern at MeetStream.ai, building AI agent workflows and backend systems.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.arjunmanivannan.com'),
  title,
  description,
  openGraph: {
    type: 'website',
    siteName: 'Arjun Manivannan',
    title,
    description,
    images: [{ url: '/share.png', width: 1200, height: 630, alt: 'Arjun Manivannan. AI agent automation and backend systems.' }],
  },
  twitter: { card: 'summary_large_image', site: '@arjunsh1ps', creator: '@arjunsh1ps' },
};

const themeScript = `try { const saved = localStorage.getItem('arjun-portfolio-theme'); document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light'; } catch { document.documentElement.dataset.theme = 'light'; }`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className={`${dmSans.variable} ${dmSans.className}`}>{children}</body></html>; }
