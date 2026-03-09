'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { navMenuVariants, navItemVariants } from '@/lib/animations'

// Navigation link type
interface NavLink {
  label: string
  href: string
  isCTA?: boolean
}

// Navigation links configuration
const navLinks: NavLink[] = [
  { label: 'Colorists', href: '/colorists' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Consult', href: '/consult' },
  { label: 'Book Now', href: '/booking', isCTA: true },
]

// Backdrop variants
const backdropVariants: Variants = {
  open: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
  closed: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activePath, setActivePath] = useState('/')

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Get current path for active state
  useEffect(() => {
    setActivePath(window.location.pathname)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Fixed Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-out-expo
          ${isScrolled
            ? 'bg-cream/80 backdrop-blur-md shadow-sm border-b border-charcoal/5'
            : 'bg-transparent'
          }
        `}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className={`
                font-display text-2xl tracking-wide font-medium
                transition-colors duration-normal
                ${isScrolled ? 'text-charcoal' : 'text-charcoal'}
                hover:text-copper
                relative group
              `}
              onClick={closeMenu}
            >
              LUMINOUS
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-copper transition-all duration-normal ease-out-quart group-hover:w-full" />
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8 lg:gap-12">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`
                      relative group
                      ${link.isCTA
                        ? 'btn-primary'
                        : 'font-body text-sm font-medium tracking-wider uppercase text-charcoal hover:text-copper transition-colors duration-normal'
                      }
                    `}
                    onClick={closeMenu}
                  >
                    {link.label}
                    {!link.isCTA && (
                      <>
                        <span className="absolute -bottom-2 left-0 w-0 h-px bg-copper transition-all duration-normal ease-out-quart group-hover:w-full" />
                        {activePath === link.href && (
                          <motion.span
                            layoutId="activeNav"
                            className="absolute -bottom-2 left-0 right-0 h-px bg-copper"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMenu}
              className={`
                md:hidden relative z-50 w-12 h-12
                flex items-center justify-center
                rounded-sm transition-colors duration-normal
                ${isOpen ? 'bg-cream/90' : 'hover:bg-cream/50'}
              `}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <div className="relative w-6 h-5 flex flex-col justify-center gap-1.5">
                <motion.div
                  animate={{
                    rotate: isOpen ? 45 : 0,
                    y: isOpen ? 6 : 0,
                  }}
                  transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  className="w-full h-px bg-charcoal origin-center"
                />
                <motion.div
                  animate={{
                    opacity: isOpen ? 0 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-px bg-charcoal"
                />
                <motion.div
                  animate={{
                    rotate: isOpen ? -45 : 0,
                    y: isOpen ? -6 : 0,
                  }}
                  transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  className="w-full h-px bg-charcoal origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              variants={backdropVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-40 md:hidden"
              onClick={closeMenu}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              variants={navMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 bottom-0 w-3/4 max-w-sm bg-cream z-40 md:hidden shadow-xl"
            >
              {/* Close button area */}
              <div className="h-20 flex items-center justify-end px-6">
                <button
                  onClick={closeMenu}
                  className="font-body text-sm tracking-wider uppercase text-charcoal hover:text-copper transition-colors"
                >
                  Close
                </button>
              </div>

              {/* Menu Links */}
              <nav className="flex flex-col px-8 py-8">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    variants={navItemVariants}
                    initial="closed"
                    animate="open"
                    transition={{
                      delay: index * 0.05,
                      duration: 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`
                        block py-4
                        font-display text-2xl font-medium tracking-tight
                        transition-colors duration-normal
                        ${link.isCTA
                          ? 'text-copper mt-8 pt-8 border-t border-charcoal/10'
                          : 'text-charcoal hover:text-copper'
                        }
                      `}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile Menu Footer */}
              <div className="absolute bottom-8 left-0 right-0 px-8">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="font-body text-xs text-charcoal/60 tracking-wide"
                >
                  © 2025 Luminous
                </motion.p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
