import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { campuses, navLinks, school } from '@/lib/site'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-5 lg:col-span-1">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-primary-foreground/75">
            A CBSE-affiliated senior secondary school in Varanasi, committed since 2013 to academic excellence,
            character building and strong moral values.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-base font-semibold">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-foreground/75 hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-base font-semibold">Our Campuses</h2>
          <ul className="flex flex-col gap-4 text-sm">
            {campuses.map((c) => (
              <li key={c.name} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="font-medium">{c.name}</span>
                  <span className="text-primary-foreground/75">{c.address}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-base font-semibold">Get In Touch</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {school.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-3 text-primary-foreground/75 hover:text-gold">
                  <Phone className="size-4 text-gold" aria-hidden="true" />
                  {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${school.email}`} className="flex items-center gap-3 break-all text-primary-foreground/75 hover:text-gold">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {school.email}
              </a>
            </li>
          </ul>
          <p className="text-xs text-primary-foreground/60">School Code: {school.schoolCodes.join(' | ')}</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            {'© '}
            {new Date().getFullYear()} Disha Convent School, Varanasi. All rights reserved.
          </p>
          <p>Affiliated to the Central Board of Secondary Education (CBSE)</p>
        </div>
      </div>
    </footer>
  )
}
