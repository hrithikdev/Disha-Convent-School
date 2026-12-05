import { Hero } from '@/components/home/hero'
import { AboutPreview } from '@/components/home/about-preview'
import { Stages } from '@/components/home/stages'
import { FacilitiesPreview } from '@/components/home/facilities-preview'
import { LeadershipPreview } from '@/components/home/leadership-preview'
import { Campuses } from '@/components/campuses'
import { CtaBand } from '@/components/cta-band'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Stages />
      <FacilitiesPreview />
      <LeadershipPreview />
      <Campuses />
      <CtaBand />
    </>
  )
}
