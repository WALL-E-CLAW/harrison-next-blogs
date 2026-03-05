export const posts = [
  {
    slug: 'welcome-to-the-blog',
    title: 'Welcome to the Blog',
    excerpt: 'A quick intro to this new multi-page Next.js app.',
    content:
      'Welcome! This blog was built with the Next.js App Router. It has multiple pages, dynamic routes, and a clean structure that is easy to extend.',
  },
  {
    slug: 'why-app-router-is-great',
    title: 'Why the App Router is Great',
    excerpt: 'Layouts, nested routes, and server components make life easier.',
    content:
      'The App Router gives us flexible layouts, dynamic segments, and modern React patterns out of the box. It makes scaling from tiny projects to larger apps feel natural.',
  },
  {
    slug: 'deploying-to-vercel',
    title: 'Deploying to Vercel',
    excerpt: 'From local development to a live URL in minutes.',
    content:
      'Vercel integrates perfectly with Next.js. Deployment is fast and straightforward with the CLI or GitHub integration, making iteration super quick.',
  },
];

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
