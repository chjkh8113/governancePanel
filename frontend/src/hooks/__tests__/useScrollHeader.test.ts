import { renderHook, act } from '@testing-library/react'
import { vi } from 'vitest'
import useScrollHeader from '../useScrollHeader'

describe('useScrollHeader', () => {
  beforeEach(() => {
    // Reset window.scrollY
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0
    })
    
    // Mock requestAnimationFrame
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      cb(0)
      return 0
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
  })

  afterEach(() => {
    vi.clearAllTimers()
    vi.unstubAllGlobals()
  })

  it('should initially return true (header visible)', () => {
    const { result } = renderHook(() => useScrollHeader())
    expect(result.current).toBe(true)
  })

  it('should hide header when scrolling down past 50px', () => {
    const { result } = renderHook(() => useScrollHeader())
    
    act(() => {
      // Simulate scrolling down to 100px
      Object.defineProperty(window, 'scrollY', { value: 100 })
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current).toBe(false)
  })

  it('should show header when scrolling up', () => {
    const { result } = renderHook(() => useScrollHeader())
    
    // First scroll down
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 100 })
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current).toBe(false)

    // Then scroll up slightly
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 80 })
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current).toBe(true)
  })

  it('should always show header when scroll position is less than 50px', () => {
    const { result } = renderHook(() => useScrollHeader())
    
    // Scroll down but stay under 50px
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 30 })
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current).toBe(true)
  })

  it('should handle rapid scroll direction changes', () => {
    const { result } = renderHook(() => useScrollHeader())
    
    // Rapid scroll changes
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 100 })
      window.dispatchEvent(new Event('scroll'))
    })
    
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 80 })
      window.dispatchEvent(new Event('scroll'))
    })
    
    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 120 })
      window.dispatchEvent(new Event('scroll'))
    })

    expect(result.current).toBe(false)
  })

  it('should cleanup event listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = renderHook(() => useScrollHeader())
    
    unmount()
    
    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
  })
})