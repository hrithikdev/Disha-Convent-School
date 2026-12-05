import type { Metadata } from 'next'
import Image from 'next/image'
import { Eye, Target, Users } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Campuses } from '@/components/campuses'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Disha Convent School, a CBSE school in Varanasi established in 2013, its vision, values and two campuses.',
}

const values = [
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To shape confident, responsible and future-ready leaders through education rooted in values, innovation and excellence.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To provide personalised learning with individual attention, nurturing intellectual growth, critical thinking and ethical values in every student.',
  },
  {
    icon: Users,
    title: 'Our Community',
    text: 'Active parental involvement and open communication create a supportive partnership between home and school.',
  },
]

const lifeSkills = ['Time management', 'Teamwork', 'Leadership', 'Problem-solving', 'Communication', 'Moral values']

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Welcome to Disha Convent School, Varanasi"
        description="Established in 2013, a leading CBSE school committed to academic excellence and holistic development."
        image="/images/school/independence-day.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-3">
            <SectionHeading eyebrow="Our story" title="Quality education, character building and strong moral values" />
            <div className="flex flex-col gap-5 leading-relaxed text-muted-foreground">
              <p>
                Established in 2013, Disha Convent School has emerged as a leading CBSE school in Varanasi, Uttar Pradesh,
                committed to academic excellence and holistic development. We focus on quality education, character
                building and strong moral values, fostering a dynamic and engaging learning environment.
              </p>
              <p>
                Affiliated with the CBSE board, we offer a structured and innovative curriculum from pre-primary to twelfth
                grade, emphasising intellectual growth, critical thinking and ethical values. We provide personalised
                learning experiences, ensuring that every student receives individual attention and academic guidance.
              </p>
              <p>
                At Disha, education goes beyond textbooks. We encourage students to engage in cultural programmes, sports and
                community initiatives, fostering well-rounded personalities equipped for real-world challenges.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-2">
            <Image src="/images/school/craft-activity.webp" alt="A student showing a handmade craft project" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-secondary px-4 py-20 md:px-6">
        <ul className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title} className="flex flex-col gap-4 rounded-2xl bg-background p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <v.icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-primary">{v.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 text-center">
          <SectionHeading
            eyebrow="Value-based education"
            title="Life skills we build every day"
            description="Our value-based education system instils essential skills that prepare students for life beyond school."
            align="center"
          />
          <ul className="flex flex-wrap justify-center gap-3">
            {lifeSkills.map((s) => (
              <li key={s} className="rounded-full border border-primary/20 bg-secondary px-5 py-2.5 text-sm font-medium text-primary">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Campuses />
      <CtaBand />
    </>
  )
}
