'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '@/lib/site'
import { cn } from '@/lib/utils'

const categories = ['All', 'Campus', 'Academics', 'Events', 'Sports'] as const

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [index, setIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const visible = filter === 'All' ? items : items.filter((i) => i.category === filter)
  const current = visible[index]

  function openAt(i: number) {
    setIndex(i)
    dialogRef.current?.showModal()
  }

  function step(delta: number) {
    setIndex((i) => (i + delta + visible.length) % visible.length)
  }

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              filter === c
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-background text-foreground/75 hover:border-primary hover:text-primary',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {visible.map((item, i) => (
          <li key={item.src} className={cn(i % 5 === 0 && 'md:col-span-2 md:row-span-2')}>
            <button
              type="button"
              onClick={() => openAt(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-navy-deep/80 px-3 py-2 text-left text-xs font-medium text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto w-[min(92vw,1100px)] rounded-2xl bg-navy-deep p-0 text-primary-foreground backdrop:bg-navy-deep/90"
      >
        {current && (
          <figure className="flex flex-col">
            <div className="relative aspect-[3/2] w-full">
              <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <span>
                {current.alt}
                <span className="ml-2 text-primary-foreground/60">
                  {index + 1} / {visible.length}
                </span>
              </span>
              <span className="flex items-center gap-1">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="rounded-md p-2 hover:bg-primary-foreground/10">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="rounded-md p-2 hover:bg-primary-foreground/10">
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close viewer"
                  className="rounded-md p-2 hover:bg-primary-foreground/10"
                >
                  <X className="size-5" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}
