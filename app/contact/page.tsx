import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { EnquiryForm } from '@/components/enquiry-form'
import { campuses, school } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Disha Convent School, Varanasi. Phone, email and addresses of the Mahmoorganj and Marhauli campuses.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We’d love to hear from you"
        description="Reach our office by phone or email, or visit either of our campuses in Varanasi."
        image="/images/school/playground-games.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <SectionHeading eyebrow="Get in touch" title="School office" />
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">Phone</span>
                  {school.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="text-muted-foreground hover:text-primary">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">Email</span>
                  <a href={`mailto:${school.email}`} className="break-all text-muted-foreground hover:text-primary">
                    {school.email}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">Meeting the Principal</span>
                  <span className="text-muted-foreground">09:00 AM – 10:00 AM, with prior appointment</span>
                </span>
              </li>
              {campuses.map((c) => (
                <li key={c.name} className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-col gap-1">
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-muted-foreground">{c.address}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">School Code: {school.schoolCodes.join(' | ')}</p>
          </div>
          <div className="rounded-3xl border p-6 md:p-10 lg:col-span-3">
            <h2 className="mb-6 font-serif text-2xl font-semibold text-primary">Send us a message</h2>
            <EnquiryForm subject="General enquiry - Disha Convent School" />
          </div>
        </div>
      </section>

      <section className="bg-secondary px-4 py-20 md:px-6">
        <ul className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {campuses.map((c) => (
            <li key={c.name} className="flex flex-col gap-4">
              <h2 className="font-serif text-xl font-semibold text-primary">{c.name}</h2>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border bg-background">
                <iframe
                  title={`Map of ${c.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
                  className="size-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
