import Link from 'next/link';
import { posts } from '@/lib/posts';

export default function BlogIndexPage() {
  return (
    <main className="container">
      <h1>Blog</h1>
      <p>Pick a post:</p>
      <ul className="postList">
        {posts.map((post) => (
          <li key={post.slug} className="postItem">
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
