import { describe, it, expect } from 'vitest'
import { dataAttrs, mergeDataAttrs, memoizedDataAttrs, DATA_ATTRS } from '../dataAttributes'

describe('dataAttributes', () => {
  describe('DATA_ATTRS constants', () => {
    it('should have correct attribute names', () => {
      expect(DATA_ATTRS.PAGE).toBe('data-page')
      expect(DATA_ATTRS.SECTION).toBe('data-section')
      expect(DATA_ATTRS.LIST).toBe('data-list')
      expect(DATA_ATTRS.LIST_ID).toBe('data-list-id')
      expect(DATA_ATTRS.ELEMENT).toBe('data-element')
      expect(DATA_ATTRS.COMPONENT).toBe('data-component')
    })
  })

  describe('dataAttrs function', () => {
    it('should generate data attributes from config', () => {
      const attrs = dataAttrs({
        page: 'users',
        element: 'submit-button'
      })
      
      expect(attrs).toEqual({
        'data-page': 'users',
        'data-element': 'submit-button'
      })
    })

    it('should handle numeric values', () => {
      const attrs = dataAttrs({
        listId: 2,
        index: 0
      })
      
      expect(attrs).toEqual({
        'data-list-id': '2',
        'data-index': '0'
      })
    })

    it('should ignore undefined and null values', () => {
      const attrs = dataAttrs({
        page: 'home',
        section: undefined,
        element: null as unknown as string
      })
      
      expect(attrs).toEqual({
        'data-page': 'home'
      })
    })

    it('should convert camelCase to kebab-case', () => {
      const attrs = dataAttrs({
        listId: 'item-1',
        customAttribute: 'value'
      })
      
      expect(attrs).toEqual({
        'data-list-id': 'item-1',
        'data-custom-attribute': 'value'
      })
    })

    it('should preserve existing data- prefixes', () => {
      const attrs = dataAttrs({
        'data-custom': 'value',
        page: 'home'
      })
      
      expect(attrs).toEqual({
        'data-custom': 'value',
        'data-page': 'home'
      })
    })
  })

  describe('mergeDataAttrs function', () => {
    it('should merge multiple attribute objects', () => {
      const attrs1 = { 'data-page': 'users', 'data-section': 'list' }
      const attrs2 = { 'data-element': 'button', 'data-section': 'details' }
      
      const merged = mergeDataAttrs(attrs1, attrs2)
      
      expect(merged).toEqual({
        'data-page': 'users',
        'data-section': 'details', // Later value overrides
        'data-element': 'button'
      })
    })

    it('should handle undefined arguments', () => {
      const attrs1 = { 'data-page': 'home' }
      const merged = mergeDataAttrs(attrs1, undefined, { 'data-element': 'header' })
      
      expect(merged).toEqual({
        'data-page': 'home',
        'data-element': 'header'
      })
    })

    it('should return empty object when all arguments are undefined', () => {
      const merged = mergeDataAttrs(undefined, undefined)
      expect(merged).toEqual({})
    })
  })

  describe('memoizedDataAttrs function', () => {
    it('should return same result as dataAttrs', () => {
      const config = { page: 'users', element: 'button' }
      const normal = dataAttrs(config)
      const memoized = memoizedDataAttrs(config)
      
      expect(memoized).toEqual(normal)
    })

    it('should cache results for same object reference', () => {
      const config = { page: 'users', element: 'button' }
      
      const result1 = memoizedDataAttrs(config)
      const result2 = memoizedDataAttrs(config)
      
      // Should be the exact same object reference due to caching
      expect(result1).toBe(result2)
    })
  })
})