import { useContext } from 'react'
import { ErrorContext, type ErrorContextType } from '../contexts/ErrorContext'

export const useError = (): ErrorContextType => {
  const context = useContext(ErrorContext)
  if (context === undefined) {
    throw new Error('useError must be used within an ErrorProvider')
  }
  return context
}