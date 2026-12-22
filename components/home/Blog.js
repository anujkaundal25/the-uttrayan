'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { posts } from '@/lib/data';

export default function Blog() {
  const [post, setPost] = useState(null);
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
          <a
            href="#rooms"
            className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-wide text-night transition-all duration-300 hover:bg-night hover:text-gold"
          >
            Booking today
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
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
                {featuredPost.title}
              </h3>

              <ReadMore onClick={() => setPost(featuredPost)} />

              <button
                type="button"
                onClick={() => setPost(featuredPost)}
                className="group relative mt-auto block aspect-[2.1/1] w-full overflow-hidden rounded-lg"
                aria-label={`Read: ${featuredPost.title}`}
              >
                <Image
                  src={`/images/${featuredPost.img}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Vertical editorial stamp */}
                <span
                  aria-hidden
                  className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-night/40 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f9f0df] backdrop-blur-sm transition-all duration-300 group-hover:bg-gold group-hover:text-night"
                >
                  Featured Entry
                </span>
              </button>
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

                <button
                  type="button"
                  onClick={() => setPost(p)}
                  className="group relative min-h-[12.5rem] w-[34%] shrink-0 overflow-hidden rounded-lg"
                  aria-label={`Read: ${p.title}`}
                >
                  <Image
                    src={`/images/${p.img}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 16vw, 34vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 border border-white/0 transition-all duration-500 group-hover:inset-2 group-hover:rounded-md group-hover:border-white/50"
                  />
                </button>

                <div className="flex min-w-0 flex-col items-start justify-center pr-6">
                  <PostMeta post={p} />
                  <h3 className="mt-3 line-clamp-2 text-lg leading-tight text-night transition-colors duration-300 group-hover/card:text-gold-dark sm:text-xl">
                    {p.title}
                  </h3>
                  <ReadMore onClick={() => setPost(p)} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      {post && (
        <Modal title={post.title} onClose={() => setPost(null)}>
          <p className="leading-7">
            {post.text} {post.more}
          </p>
        </Modal>
      )}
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

function ReadMore({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/btn mt-3 inline-flex items-center gap-2 text-[11px] font-medium text-pine transition hover:text-gold-dark"
    >
      <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold-dark after:transition-all after:duration-300 group-hover/btn:after:w-full">
        Read more
      </span>
      <span className="grid size-5 place-items-center rounded-full border border-pine/20 transition-all duration-300 group-hover/btn:border-gold group-hover/btn:bg-gold group-hover/btn:text-night">
        <ArrowUpRight
          className="size-3 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden
        />
      </span>
    </button>
  );
}