import { HeroHeader } from '@/components/header'
import HeroSection from '@/components/hero-section'
import Features from '@/components/features-2'
import { TestimonialsComponent } from '@/components/testimonials'
import FooterSection from '@/components/footer'

export default function Home() {
  return <>
    <HeroHeader />
    <HeroSection />
    <Features />
    <TestimonialsComponent />
    <FooterSection/>
  </>
}
