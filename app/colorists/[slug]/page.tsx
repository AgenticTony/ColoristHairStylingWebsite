import { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Colorist Profile',
  description: 'Elite hair colorist specializing in transformative colour services.',
}

// Placeholder data
const colorist = {
  name: 'Elena Moreau',
  title: 'Master Colorist & Founder',
  bio: 'With over 15 years of experience in the art of hair colouring, Elena has established herself as one of the UK\'s most sought-after colorists. Her signature "lived-in luxury" approach to balayage has earned her a devoted clientele and recognition in top publications including Vogue, Elle, and Harper\'s Bazaar.',
  image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&h=1000&fit=crop',
  specialties: ['Balayage', 'Colour Correction', 'Bridal', 'Blonde Specialist'],
  signatureStyles: ['Sun-Kissed Balayage', 'Creamy Blonde', 'Dimensional Brunette', 'Copper Glow'],
  location: {
    city: 'London',
    region: 'Mayfair',
    country: 'UK',
  },
  pricing: [
    { service: 'Consultation', price: 'Complimentary', duration: '30 min' },
    { service: 'Full Balayage', price: 'From £280', duration: '3-4 hours' },
    { service: 'Colour Correction', price: 'From £350', duration: '4-6 hours' },
    { service: 'Bridal Colour', price: 'From £400', duration: '3-5 hours' },
    { service: 'Root Touch-Up', price: 'From £120', duration: '1-2 hours' },
    { service: 'Toner/Gloss', price: 'From £85', duration: '45 min' },
  ],
  portfolio: [
    { id: 1, image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=750&fit=crop' },
    { id: 2, image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=750&fit=crop' },
    { id: 3, image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=750&fit=crop' },
  ],
  press: ['Vogue', 'Elle', 'Harper\'s Bazaar', 'Glamour'],
}

export default function ColoristProfilePage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-end">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={colorist.image}
              alt={colorist.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative container-custom pb-16 md:pb-24">
            <div className="max-w-2xl">
              <h1 className="text-hero font-display text-cream mb-4">
                {colorist.name}
              </h1>
              <p className="text-xl text-cream/80 mb-6">{colorist.title}</p>
              <div className="flex flex-wrap gap-3">
                {colorist.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="bg-copper/90 text-cream text-sm px-4 py-2 rounded-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bio Section */}
        <section className="section">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Bio */}
              <div>
                <h2 className="font-display text-3xl mb-6">About</h2>
                <div className="line-reveal w-16 bg-copper mb-8" />
                <p className="text-lg text-graphite leading-relaxed mb-8">
                  {colorist.bio}
                </p>
                <Link href="/booking">
                  <Button variant="primary">
                    Book a Consultation
                  </Button>
                </Link>
              </div>

              {/* Signature Styles */}
              <div>
                <h2 className="font-display text-3xl mb-6">Signature Styles</h2>
                <div className="line-reveal w-16 bg-copper mb-8" />
                <div className="space-y-4">
                  {colorist.signatureStyles.map((style, index) => (
                    <div
                      key={style}
                      className="flex items-center gap-4 p-4 bg-paper rounded-lg"
                    >
                      <span className="w-8 h-8 bg-copper/10 text-copper rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <span className="font-medium">{style}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="section bg-paper">
          <div className="container-custom">
            <h2 className="font-display text-3xl text-center mb-4">Services & Pricing</h2>
            <div className="line-reveal w-16 bg-copper mx-auto mb-12" />
            <div className="max-w-2xl mx-auto">
              <div className="space-y-4">
                {colorist.pricing.map((item) => (
                  <div
                    key={item.service}
                    className="flex justify-between items-center py-4 border-b border-charcoal/10 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{item.service}</p>
                      <p className="text-sm text-graphite">{item.duration}</p>
                    </div>
                    <p className="font-display text-xl text-copper">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="section">
          <div className="container-custom">
            <h2 className="font-display text-3xl text-center mb-4">Recent Work</h2>
            <div className="line-reveal w-16 bg-copper mx-auto mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {colorist.portfolio.map((item) => (
                <div key={item.id} className="aspect-[4/5] overflow-hidden rounded-lg">
                  <img
                    src={item.image}
                    alt={`Portfolio work ${item.id}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-slower"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Press Section */}
        <section className="section bg-charcoal text-cream">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl mb-4">As Featured In</h2>
            <div className="line-reveal w-16 bg-copper mx-auto mb-12" />
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              {colorist.press.map((publication) => (
                <span
                  key={publication}
                  className="font-display text-2xl md:text-3xl text-cream/60 hover:text-copper transition-colors cursor-default"
                >
                  {publication}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section">
          <div className="container-custom text-center">
            <h2 className="font-display text-3xl mb-4">Ready for Your Transformation?</h2>
            <p className="text-graphite mb-8 max-w-md mx-auto">
              Book a complimentary consultation with {colorist.name} to discuss your colour goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button variant="primary">
                  Book Now
                </Button>
              </Link>
              <Link href="/consult">
                <Button variant="secondary">
                  Try AI Colour Match
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
