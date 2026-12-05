import type { Metadata } from 'next'
import Image from 'next/image'
import { Atom, BookA, Calculator, Globe2, Laptop, Music, Palette, Trophy } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { EnquiryForm } from '@/components/enquiry-form'
import { leaders } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Faculty',
  description: 'Meet the leadership and departments of Disha Convent School, Varanasi, and apply to join our teaching team.',
}

const departments = [
  { icon: BookA, name: 'Languages', text: 'English, Hindi and Sanskrit' },
  { icon: Calculator, name: 'Mathematics', text: 'From number sense to calculus' },
  { icon: Atom, name: 'Science', text: 'Physics, Chemistry and Biology' },
  { icon: Globe2, name: 'Social Science', text: 'History, Geography, Civics, Economics' },
  { icon: Laptop, name: 'Computer Science', text: 'Digital literacy and programming' },
  { icon: Palette, name: 'Art & Craft', text: 'Drawing, painting and craft' },
  { icon: Music, name: 'Music & Dance', text: 'Vocal, instrumental and dance' },
  { icon: Trophy, name: 'Physical Education', text: 'Sports, yoga and fitness' },
]

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Dedicated educators, dynamic leadership"
        description="Our outstanding faculty bring modern teaching methodologies and personal care to every classroom."
        image="/images/school/rangoli.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading eyebrow="Leadership" title="School management" />
          <ul className="grid gap-6 md:grid-cols-3">
            {leaders.map((l) => (
              <li key={l.slug} className="flex items-center gap-5 rounded-2xl border p-6">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-xl font-semibold text-primary-foreground">
                  {l.initials}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-serif text-xl font-semibold text-primary">{l.name}</span>
                  <span className="text-sm text-muted-foreground">{l.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading
            eyebrow="Departments"
            title="Subject experts across every discipline"
            description="Qualified, experienced teachers lead each department, with regular training to keep teaching current."
          />
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {departments.map((d) => (
              <li key={d.name} className="flex flex-col gap-3 rounded-2xl bg-background p-6">
                <d.icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="font-semibold">{d.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="careers" className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Careers"
              title="Join our teaching team!"
              description="We’re hiring passionate educators to inspire the next generation. If you’re committed to making a difference in students’ lives, apply now to become part of our exceptional team."
            />
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src="/images/school/classroom-celebration.webp" alt="Young students celebrating with their teachers in a decorated classroom" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="rounded-3xl border bg-background p-6 md:p-10">
            <h3 className="mb-6 font-serif text-2xl font-semibold text-primary">Apply to teach</h3>
            <EnquiryForm subject="Teaching application - Disha Convent School" />
          </div>
        </div>
      </section>
    </>
  )
}
