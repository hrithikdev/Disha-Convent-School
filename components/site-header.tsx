'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { navLinks, school } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/logo'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-deep text-primary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="text-primary-foreground/80">
            {'CBSE Affiliated · School Codes '}
            {school.schoolCodes.join(' | ')}
          </p>
          <div className="flex items-center gap-6">
            <a href={`tel:${school.phones[0].replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold">
              <Phone className="size-3.5" aria-hidden="true" />
              {school.phones[0]}
            </a>
            <a href={`mailto:${school.email}`} className="flex items-center gap-2 hover:text-gold">
              <Mail className="size-3.5" aria-hidden="true" />
              {school.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-6">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Disha Convent School home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary',
                      isActive(link.href) && 'bg-secondary text-primary',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/admissions"
              className="hidden whitespace-nowrap rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90 sm:inline-flex"
            >
              Apply Now
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-lg border text-primary xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t bg-background xl:hidden">
            <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-4 py-4 md:px-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'block rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-primary',
                      isActive(link.href) && 'bg-secondary text-primary',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="col-span-2 pt-2 sm:hidden">
                <Link
                  href="/admissions"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg bg-gold px-4 py-3 text-center text-sm font-semibold text-gold-foreground"
                >
                  Apply Now
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
