import { notFound } from 'next/navigation';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { posts, postSlug } from '@/lib/blogdata';
import { PlanYourStay, StoryCards } from '../Sections';
import { ArticleBody, ArticleHero } from './Article';

const findPost = (slug) => posts.find((p) => postSlug(p) === slug);

// One page per post, built ahead of time: /blog/packing-for-the-hills, ...
export function generateStaticParams() {
  return posts.map((p) => ({ slug: postSlug(p) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const post = findPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.seoTitle} | The Uttrayan`,
    description: post.seoDescription,
    openGraph: { type: 'article', title: post.seoTitle, description: post.seoDescription, siteName: 'The Uttrayan', images: [{ url: post.img, alt: post.alt }] },
  };
}

export default async function BlogPostPage({ params }) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  // Tells search engines that this page is a blog article.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription,
    articleSection: post.tag,
    inLanguage: 'en-IN',
    author: { '@type': 'Organization', name: 'The Uttrayan' },
    publisher: { '@type': 'Organization', name: 'The Uttrayan' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <article>
          <ArticleHero post={post} />
          <ArticleBody post={post} />
        </article>
        <StoryCards heading="More stories" items={posts.filter((p) => p !== post)} />
        <PlanYourStay />
      </main>
      <Footer />
    </>
  );
}
