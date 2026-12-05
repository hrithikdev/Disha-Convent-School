import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { school } from '@/lib/site'

export function CtaBand() {
  return (
    <section className="bg-background px-4 py-20 md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl bg-primary px-8 py-12 text-primary-foreground md:flex-row md:items-center md:px-14">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Admissions Open</p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Give your child the right direction from Nursery to Class XII.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
          >
            Start Admission
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`tel:${school.phones[0].replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call the Office
          </a>
        </div>
      </div>
    </section>
  )
}
