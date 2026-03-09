// ========================================
// Framer Motion Animation Variants
// Elite Hair Colorist Website
// ========================================

import { Variants, Transition, Easing } from 'framer-motion'

// Easing functions
export const easings = {
  outExpo: [0.16, 1, 0.3, 1] as Easing,
  outQuart: [0.25, 1, 0.5, 1] as Easing,
  inOutQuart: [0.76, 0, 0.24, 1] as Easing,
  outBack: [0.34, 1.56, 0.64, 1] as Easing,
}

// Duration presets
export const durations = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
  slowest: 1.2,
} as const

// Fade animations
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.slow,
      ease: easings.outExpo as any,
    },
  },
}

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo as any,
    },
  },
}

export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo,
    },
  },
}

export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo,
    },
  },
}

export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo,
    },
  },
}

// Scale animations
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easings.outExpo,
    },
  },
}

export const scaleInBounce: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easings.outBack,
    },
  },
}

// Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

// Stagger items (use with staggerContainer)
export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easings.outExpo,
    },
  },
}

// Line reveal
export const lineReveal: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo,
    },
  },
}

// Slide in from direction
export const slideIn = (direction: 'up' | 'down' | 'left' | 'right'): Variants => {
  const axis = direction === 'up' || direction === 'down' ? 'y' : 'x'
  const offset = direction === 'up' || direction === 'left' ? 50 : -50

  return {
    hidden: {
      opacity: 0,
      [axis]: (direction === 'up' || direction === 'left' ? offset : -offset) as any,
    },
    visible: {
      opacity: 1,
      [axis]: 0 as any,
      transition: {
        duration: durations.slower,
        ease: easings.outExpo,
      },
    },
  } as Variants
}

// Parallax scroll effect
export const parallax = (speed: number = 0.5) => ({
  y: [0, speed * -100],
  transition: {
    duration: 1,
    ease: 'linear',
  },
})

// Navigation menu animations
export const navMenuVariants: Variants = {
  closed: {
    opacity: 0,
    x: '100%',
    transition: {
      duration: durations.normal,
      ease: easings.inOutQuart,
    },
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.slow,
      ease: easings.outExpo,
    },
  },
}

export const navItemVariants: Variants = {
  closed: {
    opacity: 0,
    x: 20,
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.normal,
      ease: easings.outExpo,
    },
  },
}

// Page transition
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
  },
  enter: {
    opacity: 1,
    transition: {
      duration: durations.normal,
      ease: easings.outExpo,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: durations.fast,
      ease: easings.inOutQuart,
    },
  },
}

// Hero text animation
export const heroText: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotateX: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: durations.slowest,
      ease: easings.outExpo,
    },
  },
}

// Card hover animation
export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.outQuart,
    },
  },
  hover: {
    scale: 1.02,
    y: -8,
    transition: {
      duration: durations.normal,
      ease: easings.outQuart,
    },
  },
}

// Image reveal animation
export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.1,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.slowest,
      ease: easings.outExpo,
    },
  },
}

// Text character animation (for split text effects)
export const charAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      duration: durations.normal,
      ease: easings.outExpo,
    },
  }),
}

// Scroll-triggered section animation
export const scrollSection: Variants = {
  offscreen: {
    opacity: 0,
    y: 50,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slower,
      ease: easings.outExpo,
      staggerChildren: 0.1,
    },
  },
}
