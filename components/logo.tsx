import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border bg-card">
        <Image src="/images/logo.webp" alt="" fill sizes="48px" className="object-contain p-0.5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            'whitespace-nowrap font-serif text-lg font-semibold tracking-tight',
            inverted ? 'text-primary-foreground' : 'text-primary',
          )}
        >
          Disha Convent School
        </span>
        <span
          className={cn(
            'whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em]',
            inverted ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          Varanasi · CBSE · Est. 2013
        </span>
      </span>
    </span>
  )
}
