import { MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { campuses } from '@/lib/site'

export function Campuses() {
  return (
    <section className="bg-secondary px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Two campuses"
          title="Close to home, wherever you are in Varanasi"
          align="center"
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {campuses.map((c) => (
            <li key={c.name} className="flex flex-col gap-5 rounded-2xl bg-background p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-2xl font-semibold text-primary">{c.name}</h3>
                <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-foreground">
                  {c.classes}
                </span>
              </div>
              <p className="leading-relaxed text-muted-foreground">{c.description}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <MapPin className="size-4" aria-hidden="true" />
                {c.address}
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
