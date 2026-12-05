import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { GalleryGrid } from '@/components/gallery-grid'
import { galleryItems } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of campus life, academics, events and sports at Disha Convent School, Varanasi.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from campus life"
        description="Classrooms, laboratories, celebrations and sports days at Disha Convent School."
        image="/images/school/janmashtami.webp"
      />
      <section className="px-4 py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </>
  )
}
