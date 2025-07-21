import { createContext, useContext, useState } from 'react'

type Direction = 'ltr' | 'rtl'

interface DirectionContextType {
  direction: Direction
  setDirection: (direction: Direction) => void
  isRTL: boolean
}

const DirectionContext = createContext<DirectionContextType | undefined>(undefined)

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

export const useDirection = () => {
  const context = useContext(DirectionContext)
  if (context === undefined) {
    throw new Error('useDirection must be used within a DirectionProvider')
  }
  return context
}