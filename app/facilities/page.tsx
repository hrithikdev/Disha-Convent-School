import type { Metadata } from 'next'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { facilities } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Facilities',
  description: 'Smart classrooms, science and computer labs, library, music and arts, sports, transport and a secure campus at Disha Convent School, Varanasi.',
}

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Modern infrastructure for a well-rounded education"
        description="State-of-the-art facilities across both campuses that nurture academic excellence, innovation and holistic growth."
        image="/images/school/smart-city-model.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <ul className="mx-auto flex max-w-7xl flex-col gap-16 md:gap-24">
          {facilities.map((f, i) => (
            <li key={f.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className={cn('relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted', i % 2 === 1 && 'md:order-2')}>
                <Image src={f.image} alt={f.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-5">
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-primary md:text-4xl">{f.title}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">{f.description}</p>
                <ul className="flex flex-col gap-3">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-primary">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
