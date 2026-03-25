import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { Cloud } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AWS Nexus | Premium Dashboard',
  description: 'Next.js application interacting with AWS via serverless API routes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="glass-nav">
          <div className="container nav-content">
            <Link href="/" className="logo">
              <Cloud color="#00e5ff" />
              AWS <span className="text-gradient">Nexus</span>
            </Link>
            <div className="nav-links">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/dashboard" className="nav-link">Dashboard</Link>
              <Link href="/about" className="nav-link">About</Link>
            </div>
          </div>
        </nav>
        <main className="container animate-fade-in delay-100">
          {children}
        </main>
        <footer>
          <div className="container">
            <p className="mb-1">Built with Next.js, Vanilla CSS, and AWS SDK</p>
            <p>&copy; {new Date().getFullYear()} AWS Nexus. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
