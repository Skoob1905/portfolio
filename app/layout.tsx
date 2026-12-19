import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Joseph Meyrick | Full Stack Engineer',
  description:
    'Portfolio of Joseph Meyrick, a London-based full stack engineer building enterprise-grade TypeScript, React, Node.js and serverless products.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
