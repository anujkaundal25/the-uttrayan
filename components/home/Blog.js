'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { posts } from '@/lib/data';

export default function Blog() {
  const [post, setPost] = useState(null);
  return (
    <section id="blog" className="sec">
      <Reveal className="wrap">
        <SectionHeading eyebrow="From the journal" title="News and stories" />
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((p, i) => (
            <article key={p.title} className={`group flex flex-col ${i === 1 ? 'md:translate-y-12' : ''}`}>
              <button onClick={() => setPost(p)} className="relative block aspect-4/5 overflow-hidden rounded-4xl text-left" aria-label={`Read: ${p.title}`}>
                <Image src={`/images/${p.img}.jpg`} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="zoom" />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-pine backdrop-blur">{p.tag}</span>
                <span className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full bg-gold text-night transition duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
              </button>
              <h3 className="mt-6 text-3xl text-pine">{p.title}</h3>
              <p className="mt-2 leading-7 text-pine/70">{p.text}</p>
              <button onClick={() => setPost(p)}
                className="mt-4 self-start text-sm uppercase tracking-[0.25em] text-pine underline decoration-pine/30 underline-offset-8 transition hover:text-gold">
                Read more
              </button>
            </article>
          ))}
        </div>
      </Reveal>
      {post && <Modal title={post.title} onClose={() => setPost(null)}><p className="leading-7">{post.text} {post.more}</p></Modal>}
    </section>
  );
}
