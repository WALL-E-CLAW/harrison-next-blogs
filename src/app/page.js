import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="container">
      <h1>Harrison&apos;s Next.js Blog</h1>
      <p>A multi-page App Router app with a blog section.</p>
      <div className="actions">
        <Link href="/blog" className="button">Read Blog</Link>
        <Link href="/about" className="button buttonAlt">About</Link>
      </div>
    </main>
  );
}
