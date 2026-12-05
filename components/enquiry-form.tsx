'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { school } from '@/lib/site'

type EnquiryFormProps = {
  subject: string
  showClassField?: boolean
}

const classOptions = [
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
  'Class XI',
  'Class XII',
]

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/20'

export function EnquiryForm({ subject, showClassField = false }: EnquiryFormProps) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lines = [
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || '-'}`,
      showClassField ? `Class sought: ${data.get('class')}` : null,
      showClassField ? `Preferred campus: ${data.get('campus')}` : null,
      '',
      String(data.get('message') || ''),
    ].filter((l) => l !== null)
    const href = `mailto:${school.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    window.location.href = href
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            {showClassField ? 'Parent / Guardian name' : 'Full name'}
          </label>
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            pattern="[0-9+\s-]{10,15}"
            placeholder="+91"
            className={fieldClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} />
      </div>
      {showClassField && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="class" className="text-sm font-medium">
              Class sought
            </label>
            <select id="class" name="class" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select a class
              </option>
              {classOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="campus" className="text-sm font-medium">
              Preferred campus
            </label>
            <select id="campus" name="campus" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select a campus
              </option>
              <option>Mahmoorganj (up to VIII)</option>
              <option>Marhauli (up to XII)</option>
            </select>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" rows={4} className={fieldClass} />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Send className="size-4" aria-hidden="true" />
        Send Enquiry
      </button>
      <p role="status" className="text-sm text-muted-foreground">
        {sent
          ? 'Your email app should now open with your enquiry ready to send. You can also call us directly.'
          : `Submitting opens your email app addressed to ${school.email}.`}
      </p>
    </form>
  )
}
