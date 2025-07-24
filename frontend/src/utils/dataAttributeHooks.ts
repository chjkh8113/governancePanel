import { useContext } from 'react'
import { DataAttributeConfig, dataAttrs } from './dataAttributes'
import { DataAttributeContext } from './DataAttributeProvider'

export const useDataAttributeContext = () => useContext(DataAttributeContext)

/**
 * Hook to generate data attributes with context inheritance
 */
export function useDataAttrs(attrs: DataAttributeConfig): Record<string, string> {
  const context = useDataAttributeContext()
  
  // Inherit certain attributes from parent context
  const inheritedAttrs: DataAttributeConfig = {}
  
  if (context.parentAttrs) {
    // Inherit page, section, and subsection from parent
    if (context.parentAttrs.page && !attrs.page) {
      inheritedAttrs.page = context.parentAttrs.page
    }
    if (context.parentAttrs.section && !attrs.section) {
      inheritedAttrs.section = context.parentAttrs.section
    }
    if (context.parentAttrs.subsection && !attrs.subsection) {
      inheritedAttrs.subsection = context.parentAttrs.subsection
    }
  }
  
  // Add depth information
  inheritedAttrs['data-depth'] = context.depth
  
  return dataAttrs({ ...inheritedAttrs, ...attrs })
}