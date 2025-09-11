// Animation performance utilities
export const shouldReduceMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Memoization utilities for expensive calculations
export const memoizeQuizResults = <T extends unknown[], R>(fn: (...args: T) => R) => {
  const cache = new Map()
  return (...args: T): R => {
    const key = JSON.stringify(args)
    if (cache.has(key)) {
      return cache.get(key)
    }
    const result = fn(...args)
    cache.set(key, result)
    return result
  }
}

// Debounce utility for form inputs
export const debounce = <T extends unknown[]>(func: (...args: T) => void, wait: number) => {
  let timeout: NodeJS.Timeout
  return function executedFunction(...args: T) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Intersection observer hook for performance
export const useIntersectionObserver = (callback: IntersectionObserverCallback, options?: IntersectionObserverInit) => {
  if (typeof window === 'undefined') return null
  
  const observer = new IntersectionObserver(callback, {
    threshold: 0.1,
    rootMargin: '50px',
    ...options
  })
  
  return observer
}

// Preload critical resources
export const preloadCriticalResources = () => {
  if (typeof window === 'undefined') return
  
  // Preload fonts
  const fontLinks = [
    'https://fonts.gstatic.com/s/greatvibes/v18/RWmMoKWR9v4ksMfaWd_JN-XCg6UKDXlq.woff2',
    'https://fonts.gstatic.com/s/poppins/v20/pxiEyp8kv8JHgFVrJJfecg.woff2'
  ]
  
  fontLinks.forEach(href => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'font'
    link.type = 'font/woff2'
    link.crossOrigin = 'anonymous'
    link.href = href
    document.head.appendChild(link)
  })
}

// Performance monitoring
export const measurePerformance = <T>(name: string, fn: () => T): T => {
  if (typeof window === 'undefined') return fn()
  
  const start = performance.now()
  const result = fn()
  const end = performance.now()
  
  if (process.env.NODE_ENV === 'development') {
    console.log(`${name} took ${end - start} milliseconds`)
  }
  return result
}

// Optimize animations based on device capabilities
export const getOptimalAnimationConfig = () => {
  if (typeof window === 'undefined') {
    return { shouldAnimate: true, duration: 0.5 }
  }

  const shouldAnimate = !shouldReduceMotion()
  const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4
  
  return {
    shouldAnimate,
    duration: shouldAnimate ? (isLowEndDevice ? 0.3 : 0.5) : 0,
    easing: [0.25, 0.1, 0.25, 1] as const
  }
}
