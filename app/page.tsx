import { Hero, PortfolioPreview, ColoristSpotlight, Testimonials, CTA } from '@/components/sections'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <PortfolioPreview />
        <ColoristSpotlight />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
