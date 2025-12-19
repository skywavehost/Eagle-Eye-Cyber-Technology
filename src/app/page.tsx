import { Hero } from '@/components/home/Hero'
import { ValuePillars } from '@/components/home/ValuePillars'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { IndustriesServed } from '@/components/home/IndustriesServed'
import { SecurityPhilosophy } from '@/components/home/SecurityPhilosophy'
import { ResourcesPreview } from '@/components/home/ResourcesPreview'
import { FinalCTA } from '@/components/home/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValuePillars />
      <ServicesOverview />
      <IndustriesServed />
      <SecurityPhilosophy />
      <ResourcesPreview />
      <FinalCTA />
    </>
  )
}
