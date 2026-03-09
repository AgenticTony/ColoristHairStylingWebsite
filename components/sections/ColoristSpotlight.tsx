'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { fadeUp, staggerContainer, scaleIn, easings, durations } from '@/lib/animations'

// Featured Colorist Data (placeholder content)
const featuredColorists = [
  {
    id: '1',
    name: 'Victoria Laurent',
    title: 'Master Colourist',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=750&fit=crop',
    specialties: ['Balayage', 'Colour Correction', 'Blonding'],
    slug: 'victoria-laurent',
    featured: true,
  },
  {
    id: '2',
    name: 'Marcus Chen',
    title: 'Senior Colourist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop',
    specialties: ['Vivid Colours', 'Creative Techniques', 'Men\'s Grooming'],
    slug: 'marcus-chen',
    featured: true,
  },
  {
    id: '3',
    name: 'Isabella Rose',
    title: 'Colour Specialist',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=750&fit=crop',
    specialties: ['Brunette Specialist', 'Dimensional Colour', 'Glossing'],
    slug: 'isabella-rose',
    featured: true,
  },
  {
    id: '4',
    name: 'James Morrison',
    title: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=750&fit=crop',
    specialties: ['Editorial Looks', 'Colour Melting', 'Trend Forecasting'],
    slug: 'james-morrison',
    featured: true,
  },
  {
    id: '5',
    name: 'Sofia Andersson',
    title: 'Senior Colourist',
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&h=750&fit=crop',
    specialties: ['Natural Enhancement', 'Grey Blending', 'Lived-in Colour'],
    slug: 'sofia-andersson',
    featured: true,
  },
  {
    id: '6',
    name: 'Olivia Bennett',
    title: 'Colour Specialist',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=750&fit=crop',
    specialties: ['Red Specialist', 'Copper Tones', 'Dimensional Colour'],
    slug: 'olivia-bennett',
    featured: true,
  },
]

export default function ColoristSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const containerVariants = {
    ...staggerContainer,
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: durations.slow,
        ease: easings.outExpo,
      },
    },
  }

  return (
    <section ref={sectionRef} className="relative py-20 md:py-24 lg:py-32 bg-cream overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${'rgba(184, 115, 51, 0.15)'} 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }} />
      </div>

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
                Our Team
              </span>
              <div className="h-px w-16 bg-copper/50" />
            </motion.div>

            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4">
              Meet Our Artists
            </motion.h2>

            <motion.p variants={fadeUp} className="font-body text-base md:text-lg text-graphite max-w-2xl mx-auto">
              World-class colourists, each bringing their unique artistry and expertise to create your perfect look.
            </motion.p>
          </motion.div>

          {/* Horizontal Scroll Carousel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={containerVariants}
            className="relative"
          >
            {/* Scroll container */}
            <div className="flex overflow-x-auto gap-6 pb-8 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar snap-x snap-mandatory">
              {featuredColorists.map((colorist, index) => (
                <motion.div
                  key={colorist.id}
                  variants={cardVariants}
                  className="flex-none w-[280px] md:w-[320px] snap-start"
                >
                  <Link href={`/colorists/${colorist.slug}`}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: durations.normal, ease: easings.outQuart }}
                      className="group relative bg-paper rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 cursor-pointer"
                    >
                      {/* Colorist Image - 4:5 aspect ratio */}
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: durations.slow, ease: easings.outExpo }}
                          className="w-full h-full"
                        >
                          <Image
                            src={colorist.image}
                            alt={colorist.name}
                            fill
                            sizes="(max-width: 640px) 280px, 320px"
                            className="object-cover"
                          />
                        </motion.div>

                        {/* Featured Badge */}
                        {colorist.featured && (
                          <div className="absolute top-4 right-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-copper/95 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-cream uppercase">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              Featured
                            </span>
                          </div>
                        )}

                        {/* Overlay on Hover */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: durations.fast }}
                          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent flex items-end justify-center pb-6 pointer-events-none"
                        >
                          <span className="text-paper text-sm font-medium tracking-wider uppercase">
                            View Profile
                          </span>
                        </motion.div>
                      </div>

                      {/* Colorist Info */}
                      <div className="p-5">
                        <h3 className="font-display text-xl text-charcoal mb-1 group-hover:text-copper transition-colors duration-300">
                          {colorist.name}
                        </h3>
                        <p className="text-sm text-graphite mb-3">{colorist.title}</p>

                        {/* Specialties */}
                        <div className="flex flex-wrap gap-2">
                          {colorist.specialties.slice(0, 2).map((specialty) => (
                            <span
                              key={specialty}
                              className="text-xs px-2.5 py-1 bg-cream rounded-full text-charcoal/80 font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                          {colorist.specialties.length > 2 && (
                            <span className="text-xs px-2.5 py-1 bg-cream rounded-full text-copper font-medium">
                              +{colorist.specialties.length - 2}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Fade edges indicator */}
            <div className="absolute right-0 top-0 bottom-8 w-24 bg-gradient-to-l from-cream to-transparent pointer-events-none hidden md:block" />
          </motion.div>

          {/* View All Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: durations.slow, ease: easings.outExpo }}
            className="text-center mt-12"
          >
            <Link href="/colorists" className="btn-ghost">
              View All Artists
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative corner element */}
      <motion.div
        style={{ y }}
        className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-copper/10 rounded-br-3xl pointer-events-none"
      />
    </section>
  )
}
