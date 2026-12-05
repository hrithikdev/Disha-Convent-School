import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpenCheck, HeartHandshake, Lightbulb } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const pillars = [
  { icon: BookOpenCheck, title: 'Academic excellence', text: 'A structured CBSE curriculum with modern teaching methods.' },
  { icon: HeartHandshake, title: 'Values & character', text: 'Discipline, ethics and respect at the heart of daily school life.' },
  { icon: Lightbulb, title: 'Holistic growth', text: 'Sports, arts and community work that build well-rounded personalities.' },
]

export function AboutPreview() {
  return (
    <section className="bg-background px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[5/6]">
            <Image src="/images/school/assembly-ground.webp" alt="Students seated in rows on the school ground during an assembly" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-4 flex max-w-[240px] flex-col gap-1 rounded-2xl bg-primary p-5 text-primary-foreground shadow-xl md:-right-6">
            <p className="font-serif text-lg font-semibold leading-snug">Personalised learning for every child</p>
            <p className="text-sm text-primary-foreground/75">Individual attention and academic guidance.</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="About Disha"
            title="A leading CBSE school in Varanasi since 2013"
            description="Disha Convent School has emerged as one of the top convent schools in Varanasi. Our student-centric approach, combined with modern teaching methodologies, prepares young minds for future success and competitive challenges."
          />
          <ul className="flex flex-col gap-5">
            {pillars.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">{p.title}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/about" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:underline">
            Read our story
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
