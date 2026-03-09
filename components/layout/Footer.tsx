'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'

// Social Media Icons as SVG Components
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
)

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const ArrowUpIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 10l7-7m0 0l7 7m-7-7v18"
    />
  </svg>
)

// Newsletter Form Component
const NewsletterForm = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      if (!email.trim()) {
        setStatus('error')
        setMessage('Please enter your email address')
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        setStatus('error')
        setMessage('Please enter a valid email address')
        return
      }

      setStatus('loading')
      setMessage('')

      // Placeholder for actual newsletter subscription logic
      // Simulate API call
      setTimeout(() => {
        setStatus('success')
        setMessage('Thank you for subscribing!')
        setEmail('')

        // Reset status after 3 seconds
        setTimeout(() => {
          setStatus('idle')
          setMessage('')
        }, 3000)
      }, 1000)
    },
    [email]
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={`
            flex-1 px-4 py-3 bg-charcoal/50 border border-copper/30
            text-cream placeholder:text-cream/40
            rounded-sm
            transition-all duration-300
            focus:outline-none focus:border-copper focus:bg-charcoal/70
            ${status === 'error' ? 'border-error/50' : ''}
          `}
          disabled={status === 'loading' || status === 'success'}
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? 'newsletter-error' : status === 'success' ? 'newsletter-success' : undefined}
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className={`
            px-6 py-3 bg-copper text-cream text-sm font-medium
            tracking-wider uppercase rounded-sm
            transition-all duration-300 ease-out-quart
            hover:bg-copper/90 hover:-translate-y-0.5 hover:shadow-lg
            active:translate-y-0
            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
            ${status === 'success' ? 'bg-success' : ''}
          `}
        >
          {status === 'loading' ? 'Subscribing...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
        </button>
      </div>
      {message && (
        <p
          id={status === 'error' ? 'newsletter-error' : 'newsletter-success'}
          className={`text-sm ${status === 'error' ? 'text-error' : 'text-success'}`}
          role={status === 'error' ? 'alert' : 'status'}
        >
          {message}
        </p>
      )}
    </form>
  )
}

// Footer Link Component
const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="
      text-cream/70 hover:text-copper
      transition-colors duration-300
      text-sm leading-relaxed
      block
    "
  >
    {children}
  </Link>
)

// Social Link Component
const SocialLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: React.FC<{ className?: string }> }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className="
      group p-2 text-cream/60 hover:text-copper
      transition-all duration-300
      hover:scale-110
    "
  >
    <Icon className="w-5 h-5" />
  </a>
)

// Main Footer Component
export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="bg-charcoal text-cream" role="contentinfo">
      {/* Decorative Line Separator */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-copper/50 to-transparent" />

      {/* Main Footer Content */}
      <div className="container-custom px-4 md:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Navigation Column */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-copper tracking-wide">Navigation</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                <li><FooterLink href="/colorists">Colorists</FooterLink></li>
                <li><FooterLink href="/portfolio">Portfolio</FooterLink></li>
                <li><FooterLink href="/consultation">Consultation</FooterLink></li>
                <li><FooterLink href="/booking">Booking</FooterLink></li>
              </ul>
            </nav>
          </div>

          {/* Services Column */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-copper tracking-wide">Services</h3>
            <nav aria-label="Footer services">
              <ul className="space-y-3">
                <li><FooterLink href="/services/balayage">Balayage</FooterLink></li>
                <li><FooterLink href="/services/colour-correction">Colour Correction</FooterLink></li>
                <li><FooterLink href="/services/highlights">Highlights</FooterLink></li>
                <li><FooterLink href="/services/bridal">Bridal</FooterLink></li>
              </ul>
            </nav>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-copper tracking-wide">Contact</h3>
            <address className="not-italic space-y-3">
              <a
                href="mailto:hello@luminoushair.com"
                className="block text-cream/70 hover:text-copper transition-colors duration-300 text-sm"
              >
                hello@luminoushair.com
              </a>
              <a
                href="tel:+1234567890"
                className="block text-cream/70 hover:text-copper transition-colors duration-300 text-sm"
              >
                +1 (234) 567-890
              </a>
              <p className="text-cream/70 text-sm leading-relaxed">
                123 Luxury Lane<br />
                Suite 100<br />
                New York, NY 10001
              </p>
            </address>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2 pt-2" aria-label="Social media links">
              <SocialLink
                href="https://instagram.com/luminoushair"
                label="Follow us on Instagram"
                icon={InstagramIcon}
              />
              <SocialLink
                href="https://tiktok.com/@luminoushair"
                label="Follow us on TikTok"
                icon={TikTokIcon}
              />
              <SocialLink
                href="https://facebook.com/luminoushair"
                label="Follow us on Facebook"
                icon={FacebookIcon}
              />
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-copper tracking-wide">Newsletter</h3>
            <p className="text-cream/70 text-sm leading-relaxed">
              Subscribe for exclusive colour tips, trends, and special offers.
            </p>
            <NewsletterForm />
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container-custom px-4 md:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-cream/50 text-sm">
              © {currentYear} Luminous Hair. All rights reserved.
            </p>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="
                group flex items-center gap-2
                text-cream/60 hover:text-copper
                text-sm font-medium tracking-wider uppercase
                transition-all duration-300
                hover:gap-3
              "
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUpIcon className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Optional: Bottom decorative line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-copper/30 to-transparent" />
    </footer>
  )
}
