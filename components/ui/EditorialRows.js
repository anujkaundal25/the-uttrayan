import Image from 'next/image';

// Large photo beside its story, alternating sides down the page.
// items: [{ id?, title, subtitle, text, image, alt }] (id makes the row a link target, e.g. /services#paakuyi-dining). action(item): optional button under each story.
export default function EditorialRows({ heading, intro, items, action, className = 'bg-mist' }) {
  return (
    <section className={`sec ${className}`}>
      <div className="wrap">
        {heading && (
          <div className="mb-16 grid gap-6 md:mb-24 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="h2 max-w-xl">{heading}</h2>
            {intro && <p className="max-w-md text-lg leading-8 text-pine/70 lg:justify-self-end">{intro}</p>}
          </div>
        )}

        <div className="space-y-24 md:space-y-32">
          {items.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={item.title} id={item.id} className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
                <div className={`relative lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden ${flip ? 'rounded-t-[10rem] rounded-b-3xl' : 'rounded-3xl'}`}>
                    <Image src={item.image} alt={item.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:pr-16' : 'lg:pl-16'}`}>
                  {item.subtitle && <p className="text-gold-dark">{item.subtitle}</p>}
                  <h3 className="mt-3 font-display text-4xl leading-tight text-pine md:text-5xl">{item.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-8 text-pine/75">{item.text}</p>
                  {action && <div className="mt-8">{action(item)}</div>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
