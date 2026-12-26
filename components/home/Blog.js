import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { posts, postHref } from '@/lib/blogdata';

export default function Blog() {
  const [featuredPost, ...otherPosts] = posts;

  return (
    <section id="blog" className="relative bg-[#f9f0df] py-16 md:py-20">
      <Reveal className="wrap">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-3xl">
            <Eyebrow>Our guide to luxury travel</Eyebrow>
            <h2 className="mt-4 text-4xl leading-[1.05] text-night md:text-[3.25rem]">
              From Our Journal: Travel Tips, Stories &amp; More
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href="/blog" className="text-xs font-semibold uppercase tracking-wide text-pine underline decoration-gold-dark underline-offset-8 transition hover:text-gold-dark">
            View all blogs
          </a>
          <a
            href="/rooms"
            className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-wide text-night transition-all duration-300 hover:bg-night hover:text-gold"
          >
            Booking today
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {featuredPost && (
            <article className="open-card group/card relative flex flex-col rounded-xl border border-gold/70 p-6 transition-all duration-500 hover:border-gold hover:bg-white/25 sm:p-8 lg:min-h-[32rem]">
              {/* Subtle corner frame accent */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-5 top-5 size-4 border-r border-t border-gold/50 transition-all duration-500 group-hover/card:size-6 group-hover/card:border-gold"
              />

              <div className="flex items-start justify-between gap-4">
                <PostMeta post={featuredPost} />
                <span className="font-mono text-xs tracking-widest text-pine/30 transition-colors duration-300 group-hover/card:text-gold-dark">
                  01
                </span>
              </div>

              <h3 className="mt-5 text-2xl leading-tight text-[#f4b34d] transition-colors duration-300 group-hover/card:text-night sm:text-3xl">
                <a href={postHref(featuredPost)} className="after:absolute after:inset-0 after:content-['']">{featuredPost.title}</a>
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-pine/80">{featuredPost.text}</p>
              <ReadMore />

              <div className="mt-auto pt-7">
              <div className="relative aspect-[2.1/1] w-full overflow-hidden rounded-lg">
                <Image
                  src={featuredPost.img}
                  alt={featuredPost.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover/card:scale-105"
                />
                {/* Vertical editorial stamp */}
                <span
                  aria-hidden
                  className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-night/40 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f9f0df] backdrop-blur-sm transition-all duration-300 group-hover/card:bg-gold group-hover/card:text-night"
                >
                  Featured Entry
                </span>
              </div>
              </div>
            </article>
          )}

          <div className="grid gap-4 lg:grid-rows-2">
            {otherPosts.map((p, i) => (
              <article
                key={p.title}
                className="open-card group/card relative flex min-h-60 gap-4 rounded-xl border border-gold/70 p-4 transition-all duration-500 hover:border-gold hover:bg-white/25 sm:gap-5"
              >
                {/* Faint issue number */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-4 font-mono text-[11px] tracking-widest text-pine/30 transition-colors duration-300 group-hover/card:text-gold-dark"
                >
                  {String(i + 2).padStart(2, '0')}
                </span>

                <div className="relative min-h-[12.5rem] w-[34%] shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, 34vw"
                    className="object-cover transition duration-700 group-hover/card:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 border border-white/0 transition-all duration-500 group-hover/card:inset-2 group-hover/card:rounded-md group-hover/card:border-white/50"
                  />
                </div>

                <div className="flex min-w-0 flex-col items-start justify-center pr-6">
                  <PostMeta post={p} />
                  <h3 className="mt-3 line-clamp-2 text-lg leading-tight text-night transition-colors duration-300 group-hover/card:text-gold-dark sm:text-xl">
                    <a href={postHref(p)} className="after:absolute after:inset-0 after:content-['']">{p.title}</a>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-pine/80">{p.text}</p>
                  <ReadMore />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function PostMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-night">
        <span className="size-1 rounded-full bg-night/60" aria-hidden />
        {post.tag}
      </span>
      <span className="text-[10px] tracking-wider text-pine/70 uppercase">
        The Uttrayan Journal
      </span>
    </div>
  );
}

// Only the visible cue: the whole card opens the post through its title link.
function ReadMore() {
  return (
    <span
      aria-hidden
      className="mt-5 inline-flex w-fit items-center gap-2.5 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-pine/20 transition-colors duration-300 group-hover/card:bg-gold group-hover/card:text-night"
    >
      Read more
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
    </span>
  );
}
