import Image from 'next/image';
import { Clock } from 'lucide-react';
import { slugify } from '@/lib/data';
import { readingTime } from '@/lib/blogdata';
import { SplitTitle, TagIcon, Wave } from '../Sections';

// Turns [words](/page) inside a text into a link.
function Rich({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link
      ? <a key={i} href={link[2]} className="font-semibold text-gold-dark underline decoration-gold underline-offset-4 transition hover:text-pine">{link[1]}</a>
      : part;
  });
}

const paragraphs = (list = []) => list.map((t) => <p key={t} className="mt-5"><Rich text={t} /></p>);

/* 1. Photo with the title, category and reading time. */
export function ArticleHero({ post }) {
  return (
    <header className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-night text-white md:h-[78svh]">
      <Image src={post.img} alt={post.alt} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/60 to-night/25" />
      <div className="wrap w-full pb-28 pt-44 md:pb-36">
        <nav aria-label="Breadcrumb" className="text-sm text-white/75">
          <a href="/" className="transition hover:text-gold">Home</a>
          <span aria-hidden className="mx-3 text-gold">/</span>
          <a href="/blog" className="transition hover:text-gold">Blog</a>
          <span aria-hidden className="mx-3 text-gold">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <SplitTitle as="h1" text={post.title} light className="rise mt-6 max-w-4xl text-5xl md:text-7xl lg:text-8xl" />
        <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 font-semibold text-night">
            <TagIcon tag={post.tag} className="size-4" />{post.tag}
          </span>
          <span className="inline-flex items-center gap-2"><Clock className="size-4 text-gold" aria-hidden />{readingTime(post)} min read</span>
          <span>The Uttrayan Journal</span>
        </p>
      </div>
      <Wave />
    </header>
  );
}

/* 2. The article, with a list of its sections beside it on wide screens and above it on phones. */
export function ArticleBody({ post }) {
  const middle = Math.floor(post.sections.length / 2);
  const contents = [...post.sections.map((s) => s.h), 'Common questions'];
  return (
    <div className="bg-[#f6f0e4] pb-20 pt-10 md:pt-14">
      <div className="wrap grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="In this story" className="self-start rounded-3xl border border-gold-dark/20 bg-white/70 p-6 lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">In this story</p>
          <ol className="mt-4 space-y-3 text-[15px] leading-snug text-pine/85">
            {contents.map((h) => (
              <li key={h}><a href={`#${slugify(h)}`} className="transition hover:text-gold-dark hover:underline">{h}</a></li>
            ))}
          </ol>
        </nav>

        <div className="max-w-2xl text-lg leading-8 text-pine/90">
          <div className="text-xl leading-9 text-night [&>p:first-child]:mt-0">{paragraphs(post.intro)}</div>

          {post.sections.map((s, i) => (
            <section key={s.h} id={slugify(s.h)} className="mt-14 scroll-mt-28">
              {i === middle && (
                <figure className="mb-14">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
                    <Image src={post.photo.src} alt={post.photo.alt} fill sizes="(min-width:1024px) 42rem, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-sm text-pine/75">{post.photo.caption}</figcaption>
                </figure>
              )}
              <h2 className="font-display text-4xl font-medium text-night">{s.h}</h2>
              {paragraphs(s.p)}
              {s.list && (
                <ul className="mt-5 list-disc space-y-3 pl-6 marker:text-gold-dark">
                  {s.list.map((t) => <li key={t}><Rich text={t} /></li>)}
                </ul>
              )}
              {paragraphs(s.after)}
            </section>
          ))}

          <section id="common-questions" className="mt-14 scroll-mt-28">
            <h2 className="font-display text-4xl font-medium text-night">Common questions</h2>
            <div className="mt-6 divide-y divide-gold-dark/25 border-y border-gold-dark/25">
              {post.faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="text-xl leading-snug text-night">{f.q}</h3>
                  <p className="mt-2"><Rich text={f.a} /></p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
