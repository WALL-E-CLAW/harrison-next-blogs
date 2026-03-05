import { notFound } from 'next/navigation';
import { getPostBySlug, posts } from '@/lib/posts';

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return notFound();

  return (
    <main className="container">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </main>
  );
}
