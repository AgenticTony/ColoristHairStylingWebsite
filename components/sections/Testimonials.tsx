'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import { fadeUp, staggerContainer, easings, durations } from '@/lib/animations'

// Testimonial Data (placeholder content)
const testimonials = [
  {
    id: '1',
    quote: 'Absolutely transformed my look! Victoria understood exactly what I wanted and delivered beyond my expectations. The balayage is so natural and lived-in, I wake up feeling like a different person every day.',
    client: 'Alexandra M.',
    service: 'Balayage & Toning',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    quote: 'After years of box dye disasters, Marcus did a complete colour correction that saved my hair. The patience and expertise shown was incredible. I finally have healthy, beautiful hair again.',
    client: 'Jennifer K.',
    service: 'Colour Correction',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    quote: 'The attention to detail is unmatched. Isabella creates dimensional colour that catches the light beautifully. Every time I leave the salon, I feel like I\'ve been in a magazine editorial.',
    client: 'Sophie L.',
    service: 'Dimensional Brunette',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
  },
  {
    id: '4',
    quote: 'James brought my vision to life with a creative vivid colour that\'s uniquely me. The consultation process was thorough, and the result was even better than I imagined. Truly an artist.',
    client: 'Riley T.',
    service: 'Vivid Colour',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: '5',
    quote: 'First time trying lived-in colour and I\'m obsessed! Sofia listened to my lifestyle and created something that requires minimal maintenance but looks intentional and chic. Best salon experience ever.',
    client: 'Morgan P.',
    service: 'Lived-in Colour',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
  {
    id: '6',
    quote: 'From the moment I walked in, I felt special. The copper tones Olivia created for me are absolutely stunning—rich, multidimensional, and exactly what I\'ve been searching for. Worth every penny.',
    client: 'Taylor R.',
    service: 'Copper Transformation',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=100&h=100&fit=crop',
  },
]

// Star Rating Component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-champagne' : 'text-champagne/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  // Auto-scroll every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (canScrollRight) {
        scrollNext()
      }
    }, 6000)
    return () => clearInterval(interval)
  }, [canScrollRight])

  // Check scroll position
  const checkScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  // Scroll handlers
  const scrollPrev = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.querySelector('[data-testimonial-card]')?.clientWidth || 340
      carouselRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' })
    }
  }

  const scrollNext = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.querySelector('[data-testimonial-card]')?.clientWidth || 340
      carouselRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' })
    }
  }

  // Update current index based on scroll
  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const handleScroll = () => {
      checkScroll()
      const cardWidth = carousel.querySelector('[data-testimonial-card]')?.clientWidth || 340
      const newIndex = Math.round(carousel.scrollLeft / cardWidth)
      setCurrentIndex(newIndex)
    }

    carousel.addEventListener('scroll', handleScroll)
    return () => carousel.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 md:py-24 lg:py-32 bg-paper overflow-hidden">
      <motion.div style={{ opacity }} className="relative z-10">
        <div className="container-custom">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="text-center mb-12 md:mb-16"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 bg-copper/50" />
              <span className="text-sm font-medium tracking-widest uppercase text-copper font-body">
                Client Love
              </span>
              <div className="h-px w-16 bg-copper/50" />
            </motion.div>

            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4">
              What Our Clients Say
            </motion.h2>

            <motion.p variants={fadeUp} className="font-body text-base md:text-lg text-graphite max-w-2xl mx-auto">
              Real transformations, real stories. Hear from those who\'ve experienced the artistry firsthand.
            </motion.p>
          </motion.div>

          {/* Testimonials Carousel */}
          <div className="relative">
            {/* Fade Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-paper to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-paper to-transparent z-10 pointer-events-none" />

            {/* Navigation Buttons */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={scrollPrev}
              disabled={!canScrollLeft}
              className={`absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-paper shadow-lg flex items-center justify-center transition-all duration-300 ${
                canScrollLeft ? 'hover:bg-charcoal hover:text-cream text-charcoal cursor-pointer' : 'opacity-30 cursor-not-allowed'
              }`}
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={scrollNext}
              disabled={!canScrollRight}
              className={`absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-paper shadow-lg flex items-center justify-center transition-all duration-300 ${
                canScrollRight ? 'hover:bg-charcoal hover:text-cream text-charcoal cursor-pointer' : 'opacity-30 cursor-not-allowed'
              }`}
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>

            {/* Carousel Container */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={staggerContainer}
            >
              <div
                ref={carouselRef}
                className="flex overflow-x-auto gap-6 pb-8 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar snap-x snap-mandatory"
                onScroll={checkScroll}
              >
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    variants={fadeUp}
                    data-testimonial-card
                    className="flex-none w-[300px] md:w-[360px] snap-start"
                  >
                    <div className="bg-cream rounded-lg p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
                      {/* Opening Quote Mark */}
                      <div className="mb-4">
                        <svg className="w-10 h-10 text-copper/30" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                      </div>

                      {/* Quote */}
                      <blockquote className="font-display text-lg md:text-xl text-charcoal mb-6 flex-grow leading-relaxed italic">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Rating */}
                      <div className="mb-4">
                        <StarRating rating={testimonial.rating} />
                      </div>

                      {/* Client Info */}
                      <div className="flex items-center gap-3 pt-4 border-t border-copper/10">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.client}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-body text-base font-medium text-charcoal">
                            {testimonial.client}
                          </p>
                          <p className="font-body text-sm text-graphite">
                            {testimonial.service}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Carousel Indicators */}
            <div className="flex justify-center items-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (carouselRef.current) {
                      const cardWidth = carouselRef.current.querySelector('[data-testimonial-card]')?.clientWidth || 340
                      carouselRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' })
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-8 bg-copper' : 'w-2 bg-copper/30 hover:bg-copper/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
