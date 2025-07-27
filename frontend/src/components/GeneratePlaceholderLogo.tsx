import { useEffect } from 'react'

// This component generates a placeholder logo and downloads it
const GeneratePlaceholderLogo = () => {
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 200
    canvas.height = 60
    const ctx = canvas.getContext('2d')
    
    if (!ctx) return

    // Background with gradient
    const gradient = ctx.createLinearGradient(0, 0, 200, 60)
    gradient.addColorStop(0, '#3B82F6')
    gradient.addColorStop(1, '#2563EB')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 200, 60)

    // Add white text
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 28px system-ui, -apple-system, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('COMPANY', 100, 30)

    // Convert to blob and create download link
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'company-logo.png'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }, 'image/png')
  }, [])

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-2">Generating Placeholder Logo...</h2>
      <p className="text-sm text-gray-600">
        The logo will be downloaded automatically. 
        Place it in: frontend/src/assets/images/company-logo.png
      </p>
    </div>
  )
}

export default GeneratePlaceholderLogo