import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { placeholderLogoBase64 } from '../assets/images/placeholder-logo'
import companyLogo from '../assets/images/company-logo.png'

// Use actual company logo
const companyLogoSrc = companyLogo || placeholderLogoBase64

const CompanyLogo = () => {
  const [imageError, setImageError] = useState(!companyLogoSrc)
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleClick = () => {
    navigate('/home')
  }

  // Fallback text component
  const FallbackText = () => (
    <span className="text-lg font-semibold text-text-primary">
      Company Dashboard
    </span>
  )

  if (imageError || !companyLogoSrc) {
    return (
      <button
        onClick={handleClick}
        className="flex items-center hover:opacity-80 transition-opacity"
        title={t('common.header.go-to-home')}
      >
        <FallbackText />
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center hover:opacity-80 transition-opacity"
      title={t('common.header.go-to-home')}
    >
      <img
        src={companyLogoSrc}
        alt="Company Logo"
        onError={() => setImageError(true)}
        className="h-16 w-auto max-w-[250px] object-contain"
      />
    </button>
  )
}

export default CompanyLogo