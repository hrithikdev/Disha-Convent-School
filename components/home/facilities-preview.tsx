import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { facilities } from '@/lib/site'

export function FacilitiesPreview() {
  const featured = facilities.slice(0, 4)
  return (
    <section className="bg-background px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Facilities"
          title="Spaces designed for learning, safety and creativity"
          description="Both campuses feature state-of-the-art infrastructure, spacious classrooms and modern technology."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((f) => (
            <li key={f.title} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-serif text-xl font-semibold text-primary">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link
          href="/facilities"
          className="inline-flex items-center gap-2 self-start rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Explore all facilities
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
