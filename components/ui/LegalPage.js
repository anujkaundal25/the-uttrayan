import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { contact, mail } from '@/lib/data';

// Simple layout for policy pages: a dark title band, then a contents list and numbered sections.
export default function LegalPage({ page }) {
  const { crumb, title, intro, updated, sections } = page;
  return (
    <>
      <Header />
      <main>
        <section className="bg-night text-white">
          <div className="wrap flex flex-col items-center pb-16 pt-36 text-center md:pt-44">
            <nav aria-label="Breadcrumb" className="text-sm text-white/70">
              <a href="/" className="transition hover:text-gold">Home</a>
              <span aria-hidden className="mx-3 text-gold">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] font-medium leading-none">{title}</h1>
            <p className="mt-5 max-w-2xl text-white/75">{intro}</p>
            <p className="mt-6 text-xs uppercase tracking-[0.28em] text-gold">Last updated: {updated}</p>
          </div>
        </section>

        <section className="bg-white text-pine">
          <div className="wrap grid gap-12 py-16 lg:grid-cols-[16rem_1fr] lg:py-20">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">On this page</h2>
              <ol className="space-y-2 border-l border-pine/15 text-sm">
                {sections.map((sec, i) => (
                  <li key={sec.title}>
                    <a href={`#section-${i + 1}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-pine/70 transition hover:border-gold hover:text-pine">
                      {i + 1}. {sec.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="max-w-3xl space-y-12">
              {sections.map((sec, i) => (
                <article key={sec.title} id={`section-${i + 1}`} className="scroll-mt-28">
                  <h2 className="font-display text-3xl font-medium">
                    <span className="mr-3 text-gold-dark">{String(i + 1).padStart(2, '0')}</span>{sec.title}
                  </h2>
                  {sec.text?.map((t) => <p key={t} className="mt-4 leading-relaxed text-pine/80">{t}</p>)}
                  {sec.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-pine/80 marker:text-gold-dark">
                      {sec.list.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                </article>
              ))}

              <div className="rounded-2xl border border-pine/15 bg-[#fbfaf5] p-8">
                <h2 className="font-display text-2xl font-medium">Questions?</h2>
                <p className="mt-3 text-pine/80">
                  Write to us at <a href={mail(crumb)} className="font-semibold text-gold-dark underline underline-offset-4">{contact.email}</a> or
                  call <a href={`tel:${contact.tel}`} className="font-semibold text-gold-dark underline underline-offset-4">{contact.phone}</a>.
                </p>
                <p className="mt-2 text-sm text-pine/60">{contact.address}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
