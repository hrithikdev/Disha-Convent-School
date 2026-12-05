import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Compass } from 'lucide-react'

const facts = [
  { label: 'Established', value: '2013' },
  { label: 'Board', value: 'CBSE' },
  { label: 'Classes', value: 'Nursery – XII' },
  { label: 'Campuses', value: 'Two in Varanasi' },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
      <Image
        src="/images/school/cultural-programme.webp"
        alt="Disha Convent School students in traditional costumes at a cultural programme"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pb-16 pt-20 md:px-6 md:pb-20 md:pt-32">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="rise-in flex items-center gap-2 text-sm font-medium text-gold">
            <Compass className="size-4" aria-hidden="true" />
            Disha &mdash; meaning &ldquo;direction&rdquo;
          </p>
          <h1 className="rise-in font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-balance md:text-7xl [animation-delay:80ms]">
            Giving young minds of Varanasi the right direction.
          </h1>
          <p className="rise-in max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty [animation-delay:160ms]">
            A CBSE-affiliated senior secondary school committed to academic excellence, character building and strong
            moral values, from pre-primary to Class XII.
          </p>
          <div className="rise-in flex flex-col gap-3 sm:flex-row [animation-delay:240ms]">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
            >
              Admissions 2027–28
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
            >
              Discover Disha
            </Link>
          </div>
        </div>

        <dl className="rise-in grid grid-cols-2 overflow-hidden rounded-2xl border border-primary-foreground/15 bg-navy-deep/60 backdrop-blur md:grid-cols-4 [animation-delay:320ms]">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 border-primary-foreground/15 px-5 py-5 odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0">
              <dt className="text-xs uppercase tracking-[0.18em] text-primary-foreground/60">{f.label}</dt>
              <dd className="font-serif text-xl font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
