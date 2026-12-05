import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  image: string
}

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image src={image} alt="" fill priority className="-z-20 object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-navy-deep/85" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-20 md:px-6 md:py-28">
        <nav aria-label="Breadcrumb" className="rise-in">
          <ol className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
            <li>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-gold">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="rise-in max-w-3xl font-serif text-4xl font-semibold tracking-tight text-balance md:text-6xl [animation-delay:80ms]">
          {title}
        </h1>
        <p className="rise-in max-w-2xl text-base leading-relaxed text-primary-foreground/80 text-pretty md:text-lg [animation-delay:160ms]">
          {description}
        </p>
      </div>
    </section>
  )
}
