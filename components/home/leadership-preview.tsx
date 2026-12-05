import Link from 'next/link'
import { Quote } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { leaders } from '@/lib/site'

export function LeadershipPreview() {
  return (
    <section className="bg-navy-deep px-4 py-20 text-primary-foreground md:px-6 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/75 [&_p:first-child]:text-gold">
          <SectionHeading eyebrow="Messages from our leadership" title="The people who guide Disha" />
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {leaders.map((l) => (
            <li key={l.slug} className="flex flex-col gap-6 rounded-2xl border border-primary-foreground/15 bg-primary/40 p-7">
              <Quote className="size-8 text-gold" aria-hidden="true" />
              <blockquote className="flex-1 font-serif text-lg leading-relaxed text-primary-foreground/90">
                {l.excerpt}
              </blockquote>
              <div className="flex items-center justify-between gap-4 border-t border-primary-foreground/15 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-primary-foreground font-serif font-semibold text-primary">
                    {l.initials}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">{l.name}</span>
                    <span className="text-sm text-primary-foreground/65">{l.role}</span>
                  </span>
                </div>
                <Link
                  href={`/messages#${l.slug}`}
                  className="text-sm font-semibold text-gold hover:underline"
                  aria-label={`Read the full message from ${l.name}, ${l.role}`}
                >
                  Read
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
