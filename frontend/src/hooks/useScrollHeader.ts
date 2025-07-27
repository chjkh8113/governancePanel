import { useState, useEffect, useCallback } from 'react'

/**
 * Custom hook to handle header visibility based on scroll direction
 * @returns {boolean} isVisible - Whether the header should be visible
 */
const useScrollHeader = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrollTimeout, setScrollTimeout] = useState<NodeJS.Timeout | null>(null)

  const handleScroll = useCallback(() => {
    // Clear any existing timeout
    if (scrollTimeout) {
      clearTimeout(scrollTimeout)
    }

    const currentScrollY = window.scrollY

    // Show header if:
    // 1. We're scrolling up (currentScrollY < lastScrollY)
    // 2. We're near the top of the page (currentScrollY < 50)
    const shouldShow = currentScrollY < lastScrollY || currentScrollY < 50

    setIsVisible(shouldShow)
    setLastScrollY(currentScrollY)

    // Set a timeout to ensure header doesn't get stuck in hidden state
    const timeout = setTimeout(() => {
      if (window.scrollY < 50) {
        setIsVisible(true)
      }
    }, 300)

    setScrollTimeout(timeout)
  }, [lastScrollY, scrollTimeout])

  useEffect(() => {
    let rafId: number | null = null
    let lastKnownScrollPosition = 0
    let ticking = false

    // Throttle scroll events using requestAnimationFrame
    const throttledHandleScroll = () => {
      lastKnownScrollPosition = window.scrollY

      if (!ticking && rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
          rafId = null
        })
        ticking = true
      }
    }

    // Add scroll event listener
    window.addEventListener('scroll', throttledHandleScroll, { passive: true })

    // Cleanup
    return () => {
      window.removeEventListener('scroll', throttledHandleScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
      }
    }
  }, [handleScroll, scrollTimeout])

  return isVisible
}

export default useScrollHeader