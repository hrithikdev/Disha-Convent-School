import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { leaders } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Messages',
  description: 'Messages from the Chairman, Director and Principal of Disha Convent School, Varanasi.',
}

export default function MessagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Messages"
        title="Messages from our leadership"
        description="Words from the Chairman, Director and Principal on the vision that guides Disha Convent School."
        image="/images/school/felicitation.webp"
      />

      <nav aria-label="Jump to message" className="sticky top-[73px] z-30 border-b bg-background/95 backdrop-blur md:top-[105px]">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 md:px-6">
          {leaders.map((l) => (
            <li key={l.slug}>
              <a href={`#${l.slug}`} className="block whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary">
                {l.role}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-4 md:px-6">
        {leaders.map((l) => (
          <article key={l.slug} id={l.slug} className="mx-auto grid max-w-7xl scroll-mt-44 gap-10 border-b py-20 last:border-0 md:grid-cols-12 md:py-24">
            <header className="flex flex-col gap-5 md:col-span-4">
              <span className="flex size-24 items-center justify-center rounded-full border-4 border-gold bg-primary font-serif text-3xl font-semibold text-primary-foreground">
                {l.initials}
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{`${l.role}'s Message`}</p>
                <h2 className="font-serif text-3xl font-semibold text-primary">{l.name}</h2>
                <p className="text-muted-foreground">{l.role}, Disha Convent School</p>
              </div>
            </header>
            <div className="flex flex-col gap-5 md:col-span-8">
              <p className="font-serif text-2xl leading-snug text-foreground text-pretty">{l.message[0]}</p>
              {l.message.slice(1).map((para) => (
                <p key={para.slice(0, 32)} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
              <p className="pt-2 font-serif text-lg italic text-primary">{`— ${l.name}`}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
