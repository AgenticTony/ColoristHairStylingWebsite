'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations'

// Placeholder services and colorists
const services = [
  'Full Balayage',
  'Partial Balayage',
  'Highlights',
  'Colour Correction',
  'Root Touch-Up',
  'Toner/Gloss',
  'Bridal Colour',
  'Consultation',
]

const colorists = [
  { id: '1', name: 'Elena Moreau' },
  { id: '2', name: 'Marcus Chen' },
  { id: '3', name: 'Sofia Reyes' },
  { id: '4', name: 'James Wright' },
  { id: 'any', name: 'No Preference' },
]

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    colorist: '',
    preferredDate: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (isSubmitted) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md mx-auto px-4"
          >
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-display text-3xl mb-4">Thank You!</h1>
            <p className="text-graphite mb-8">
              Your enquiry has been received. We&apos;ll be in touch within 24 hours to confirm your appointment.
            </p>
            <Link href="/">
              <Button variant="secondary">
                Return Home
              </Button>
            </Link>
          </motion.div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="pt-24 pb-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="container-custom max-w-2xl"
        >
          {/* Header */}
          <motion.div variants={staggerItem} className="text-center mb-12">
            <h1 className="font-display text-3xl md:text-hero mb-4">
              Book Your Transformation
            </h1>
            <div className="line-reveal w-24 bg-copper mx-auto mb-6" />
            <p className="text-graphite">
              Complete the form below and we&apos;ll be in touch within 24 hours to confirm your appointment.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={staggerContainer}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Name */}
            <motion.div variants={staggerItem}>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all"
                placeholder="Your name"
              />
            </motion.div>

            {/* Email & Phone */}
            <motion.div variants={staggerItem} className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all"
                  placeholder="Your phone number"
                />
              </div>
            </motion.div>

            {/* Service Selection */}
            <motion.div variants={staggerItem}>
              <label htmlFor="service" className="block text-sm font-medium mb-2">
                Service *
              </label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Colorist Selection */}
            <motion.div variants={staggerItem}>
              <label htmlFor="colorist" className="block text-sm font-medium mb-2">
                Preferred Colorist
              </label>
              <select
                id="colorist"
                name="colorist"
                value={formData.colorist}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="">Select a colorist (optional)</option>
                {colorists.map((colorist) => (
                  <option key={colorist.id} value={colorist.id}>
                    {colorist.name}
                  </option>
                ))}
              </select>
            </motion.div>

            {/* Preferred Date */}
            <motion.div variants={staggerItem}>
              <label htmlFor="preferredDate" className="block text-sm font-medium mb-2">
                Preferred Date
              </label>
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all"
              />
            </motion.div>

            {/* Message */}
            <motion.div variants={staggerItem}>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Additional Information
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-paper border border-charcoal/10 rounded-md focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent transition-all resize-none"
                placeholder="Tell us about your hair goals, any allergies, or specific requirements..."
              />
            </motion.div>

            {/* Submit */}
            <motion.div variants={staggerItem}>
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Submit Enquiry'
                )}
              </Button>
            </motion.div>
          </motion.form>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}
