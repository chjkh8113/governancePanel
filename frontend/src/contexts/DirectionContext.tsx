import { createContext, useState } from 'react'

export type Direction = 'ltr' | 'rtl'

export interface DirectionContextType {
  direction: Direction
  setDirection: (direction: Direction) => void
  isRTL: boolean
}

export const DirectionContext = createContext<DirectionContextType | undefined>(undefined)

interface DirectionProviderProps {
  children: React.ReactNode
  initialDirection?: Direction
}

export const DirectionProvider = ({ children, initialDirection = 'ltr' }: DirectionProviderProps) => {
  const [direction, setDirection] = useState<Direction>(initialDirection)

  const value = {
    direction,
    setDirection,
    isRTL: direction === 'rtl',
  }

  return (
    <DirectionContext.Provider value={value}>
      <div dir={direction} className={direction === 'rtl' ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </DirectionContext.Provider>
  )
}