import React, { createContext } from 'react'
import { DataAttributeConfig } from './dataAttributes'
import { useDataAttributeContext } from './dataAttributeHooks'

export interface DataAttributeContextValue {
  parentAttrs?: DataAttributeConfig
  depth: number
}

export const DataAttributeContext = createContext<DataAttributeContextValue>({
  depth: 0
})

/**
 * Provider component for data attribute context
 */
export interface DataAttributeProviderProps {
  children: React.ReactNode
  attrs: DataAttributeConfig
}

export function DataAttributeProvider({ children, attrs }: DataAttributeProviderProps) {
  const parentContext = useDataAttributeContext()
  
  const value: DataAttributeContextValue = {
    parentAttrs: { ...parentContext.parentAttrs, ...attrs },
    depth: parentContext.depth + 1
  }
  
  return (
    <DataAttributeContext.Provider value={value}>
      {children}
    </DataAttributeContext.Provider>
  )
}