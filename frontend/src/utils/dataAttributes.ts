/**
 * Data Attributes System for Hierarchical Component Identification
 * 
 * This system allows precise identification of UI elements using a hierarchical path syntax.
 * Example: data-page='users' → data-list-id='2' → data-element='user-label'
 */

// Constants for data attribute names
export const DATA_ATTRS = {
  PAGE: 'data-page',
  SECTION: 'data-section',
  SUBSECTION: 'data-subsection',
  LIST: 'data-list',
  LIST_ID: 'data-list-id',
  ELEMENT: 'data-element',
  COMPONENT: 'data-component',
  MODAL: 'data-modal',
  FORM: 'data-form',
  FIELD: 'data-field',
  ACTION: 'data-action',
  STATE: 'data-state',
  INDEX: 'data-index',
  ID: 'data-id'
} as const

// Type for valid data attribute keys
export type DataAttributeKey = keyof typeof DATA_ATTRS

// Configuration interface for data attributes
export interface DataAttributeConfig {
  page?: string
  section?: string
  subsection?: string
  list?: string
  listId?: string | number
  element?: string
  component?: string
  modal?: string
  form?: string
  field?: string
  action?: string
  state?: string
  index?: number
  id?: string | number
  // Allow custom attributes with data- prefix
  [key: string]: string | number | undefined
}

/**
 * Generates data attributes object from configuration
 * @param attrs - Configuration object with attribute values
 * @returns Object with data-* attributes ready to spread into JSX
 */
export function dataAttrs(attrs: DataAttributeConfig): Record<string, string> {
  const result: Record<string, string> = {}
  
  Object.entries(attrs).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      // Convert camelCase to kebab-case for attribute names
      const attrName = key.startsWith('data-') 
        ? key 
        : `data-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
      
      result[attrName] = String(value)
    }
  })
  
  return result
}

/**
 * Memoized version of dataAttrs for performance-critical components
 */
export const memoizedDataAttrs = (() => {
  const cache = new WeakMap<DataAttributeConfig, Record<string, string>>()
  
  return (attrs: DataAttributeConfig): Record<string, string> => {
    const cached = cache.get(attrs)
    if (cached) {
      return cached
    }
    
    const result = dataAttrs(attrs)
    cache.set(attrs, result)
    return result
  }
})()

/**
 * Helper to combine multiple data attribute objects
 * Later attributes override earlier ones
 */
export function mergeDataAttrs(
  ...attrObjects: Array<Record<string, string> | undefined>
): Record<string, string> {
  return Object.assign({}, ...attrObjects.filter(Boolean))
}