import { Metadata } from 'next'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Our Colorists',
  description: 'Meet our elite hair colorists specializing in balayage, colour corrections, and signature transformations.',
}

// Placeholder data - will be replaced with Sanity data
const colorists = [
  {
    id: '1',
    name: 'Elena Moreau',
    title: 'Master Colorist & Founder',
    slug: 'elena-moreau',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=750&fit=crop',
    specialties: ['Balayage', 'Colour Correction', 'Bridal'],
    location: 'London, UK',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    title: 'Senior Colour Specialist',
    slug: 'marcus-chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop',
    specialties: ['Vivid Colours', 'Platinum Blonde', 'Creative'],
    location: 'Manchester, UK',
  },
  {
    id: '3',
    name: 'Sofia Reyes',
    title: 'Balayage Expert',
    slug: 'sofia-reyes',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=750&fit=crop',
    specialties: ['Balayage', 'Ombre', 'Natural Highlights'],
    location: 'Edinburgh, UK',
  },
  {
    id: '4',
    name: 'James Wright',
    title: 'Hair Transformation Artist',
    slug: 'james-wright',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=750&fit=crop',
    specialties: ['Complete Transformations', 'Colour Corrections', 'Men\'s Colour'],
    location: 'Birmingham, UK',
  },
]

export default function ColoristsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        {/* Hero */}
        <section className="section">
          <div className="container-custom">
            <h1 className="text-3xl md:text-hero font-display text-center mb-6">
              Our Artists
            </h1>
            <div className="line-reveal w-24 mx-auto bg-copper mb-8" />
            <p className="text-center text-lg text-graphite max-w-2xl mx-auto">
              Meet the masters of their craft. Each colorist brings a unique artistic vision
              and years of expertise to every transformation.
            </p>
          </div>
        </section>

        {/* Colorists Grid */}
        <section className="section pt-0">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {colorists.map((colorist) => (
                <a
                  key={colorist.id}
                  href={`/colorists/${colorist.slug}`}
                  className="group card cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={colorist.image}
                      alt={colorist.name}
                      className="w-full h-full object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl mb-1 group-hover:text-copper transition-colors">
                      {colorist.name}
                    </h3>
                    <p className="text-sm text-graphite mb-3">{colorist.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {colorist.specialties.slice(0, 2).map((specialty) => (
                        <span
                          key={specialty}
                          className="text-xs bg-blush text-charcoal px-3 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-graphite mt-3 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {colorist.location}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
