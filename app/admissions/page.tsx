import type { Metadata } from 'next'
import { FileText, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { EnquiryForm } from '@/components/enquiry-form'
import { school } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Admissions',
  description: 'Admission process, eligibility and documents required for Nursery to Class XII at Disha Convent School, Varanasi.',
}

const steps = [
  { title: 'Enquire', text: 'Submit the enquiry form below or visit the school office at either campus.' },
  { title: 'Collect the form', text: 'Obtain the registration form from the school office and submit it with the required documents.' },
  { title: 'Interaction / test', text: 'An informal interaction for younger children; a written assessment for higher classes.' },
  { title: 'Confirmation', text: 'On selection, complete the fee payment to confirm your child’s seat.' },
]

const documents = [
  'Birth certificate (for Nursery to Class I)',
  'Transfer certificate from the previous school',
  'Report card / mark sheet of the last class passed',
  'Aadhaar card of the student and parents',
  'Recent passport-size photographs of the student',
  'Address proof',
]

const eligibility = [
  { cls: 'Nursery', age: '3+ years' },
  { cls: 'LKG', age: '4+ years' },
  { cls: 'UKG', age: '5+ years' },
  { cls: 'Class I', age: '6+ years' },
  { cls: 'Class II – IX', age: 'Previous class passed' },
  { cls: 'Class XI', age: 'Class X passed (stream as per marks)' },
]

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Admissions open for the 2027–28 session"
        description="Join a school that combines academic rigour with values, care and opportunity, from Nursery to Class XII."
        image="/images/school/primary-celebration.webp"
      />

      <section className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12">
          <SectionHeading eyebrow="How to apply" title="The admission process" />
          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-4 border-t-2 border-primary pt-6">
                <span className="font-serif text-4xl font-semibold text-gold">{`0${i + 1}`}</span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-2xl bg-background p-8">
            <h2 className="font-serif text-2xl font-semibold text-primary">Age & eligibility</h2>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Age and eligibility criteria by class</caption>
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th scope="col" className="py-3 font-medium">Class</th>
                  <th scope="col" className="py-3 font-medium">Eligibility</th>
                </tr>
              </thead>
              <tbody>
                {eligibility.map((e) => (
                  <tr key={e.cls} className="border-b last:border-0">
                    <th scope="row" className="py-3 font-semibold">{e.cls}</th>
                    <td className="py-3 text-muted-foreground">{e.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-6 rounded-2xl bg-background p-8">
            <h2 className="font-serif text-2xl font-semibold text-primary">Documents required</h2>
            <ul className="flex flex-col gap-4">
              {documents.map((d) => (
                <li key={d} className="flex gap-3 text-sm">
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-auto rounded-lg bg-secondary p-4 text-sm text-muted-foreground">
              Please confirm the latest criteria and fee structure with the school office before applying.
            </p>
          </div>
        </div>
      </section>

      <section id="enquiry" className="px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SectionHeading
              eyebrow="Admission enquiry"
              title="Tell us about your child"
              description="Share a few details and our admissions team will get back to you."
            />
            <ul className="flex flex-col gap-3">
              {school.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-3 font-semibold text-primary hover:underline">
                    <Phone className="size-4" aria-hidden="true" />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border p-6 md:p-10 lg:col-span-3">
            <EnquiryForm subject="Admission enquiry - Disha Convent School" showClassField />
          </div>
        </div>
      </section>
    </>
  )
}
