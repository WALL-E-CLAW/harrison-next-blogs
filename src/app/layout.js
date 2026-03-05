import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: "Harrison's Next.js Blog",
  description: 'A multi-page App Router blog app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="siteHeader">
          <nav className="nav container">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
