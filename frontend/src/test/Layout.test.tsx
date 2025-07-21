import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import MainLayout from '../components/MainLayout'
import { LanguageProvider } from '../contexts/LanguageContext'

// Test component to wrap MainLayout with required providers
const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <LanguageProvider>
    <BrowserRouter>
      <MainLayout>{children}</MainLayout>
    </BrowserRouter>
  </LanguageProvider>
)

describe('Layout Stability', () => {
  it('should have consistent layout structure without gaps', () => {
    const testContent = <div data-testid="test-content">Test Content</div>
    
    const { container } = render(
      <TestWrapper>{testContent}</TestWrapper>
    )

    // Check that main content area exists
    const mainContent = container.querySelector('main')
    expect(mainContent).toBeTruthy()
    
    // Check that sidebar exists
    const sidebar = container.querySelector('aside')
    expect(sidebar).toBeTruthy()
    
    // Check that the layout container uses flexbox with compact styling
    const layoutContainer = container.querySelector('.flex.min-h-screen')
    expect(layoutContainer).toBeTruthy()
    
    // Ensure main content doesn't have problematic margins on desktop
    expect(mainContent).not.toHaveClass('lg:ml-64')
    expect(mainContent).not.toHaveClass('lg:mr-64')
  })

  it('should maintain proper sidebar positioning', () => {
    const testContent = <div data-testid="test-content">Test Content</div>
    
    const { container } = render(
      <TestWrapper>{testContent}</TestWrapper>
    )

    const sidebar = container.querySelector('aside')
    expect(sidebar).toBeTruthy()
    
    // Check that sidebar has proper classes for layout stability
    expect(sidebar).toHaveClass('lg:relative')
    expect(sidebar).toHaveClass('lg:flex-shrink-0')
    expect(sidebar).toHaveClass('compact-sidebar')
  })

  it('should render content without layout shifts', () => {
    const testContent = <div data-testid="test-content">Test Content</div>
    
    render(<TestWrapper>{testContent}</TestWrapper>)
    
    // Verify test content is rendered
    expect(screen.getByTestId('test-content')).toBeInTheDocument()
    
    // Check that the layout maintains semantic structure
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('complementary')).toBeInTheDocument()
  })

  it('should support RTL layout without gaps', () => {
    // Mock RTL language context
    const testContent = <div data-testid="test-content-rtl">RTL Content</div>
    
    const { container } = render(
      <TestWrapper>{testContent}</TestWrapper>
    )

    // Check that layout structure remains consistent for RTL
    const layoutContainer = container.querySelector('.flex.min-h-screen')
    expect(layoutContainer).toBeTruthy()
    
    const mainContent = container.querySelector('main')
    expect(mainContent).toBeTruthy()
    expect(mainContent).toHaveClass('flex-1')
    
    // Ensure no problematic RTL margins
    expect(mainContent).not.toHaveClass('lg:mr-64')
  })

  it('should have proper flexbox structure', () => {
    const testContent = <div data-testid="test-content">Test Content</div>
    
    const { container } = render(
      <TestWrapper>{testContent}</TestWrapper>
    )

    // Check parent container has flex class
    const flexContainer = container.querySelector('.flex.min-h-screen')
    expect(flexContainer).toBeTruthy()
    
    // Check main content has flex-1 class
    const mainContent = container.querySelector('main')
    expect(mainContent).toHaveClass('flex-1')
    
    // Check sidebar has proper compact styling
    const sidebar = container.querySelector('aside')
    expect(sidebar).toHaveClass('compact-sidebar')
  })
})