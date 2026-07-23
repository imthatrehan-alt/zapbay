import React, { useMemo } from 'react'
import { User } from 'lucide-react'

// Deterministic color generator (Same string = Same color always)
const stringToHslColor = (str, saturation = 70, lightness = 75) => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const h = Math.abs(hash) % 360
  return `hsl(${h}, ${saturation}%, ${lightness}%)`
}

const Avatar = ({
  src,
  firstName = '',
  lastName = '',
  name = '', // Direct full name (alternative to firstName/lastName)
  size = 'w-10 h-10', // Tailwind size classes (e.g., 'w-8 h-8')
  className = '',
  onClick,
  alt = 'Avatar',
  bgColor, // Custom override (e.g., '#ff0000')
  textColor, // Custom override (e.g., '#ffffff')
  iconFallback = false, // Agar true hai aur image/naam nahi, toh User icon dikhega
}) => {
  // Determine display name for initials
  const displayName = name || `${firstName} ${lastName}`.trim()
  
  // Generate initials
  let initials = ''
  if (displayName) {
    const nameParts = displayName.split(' ').filter(Boolean)
    if (nameParts.length >= 2) {
      initials = `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
    } else if (nameParts.length === 1) {
      initials = nameParts[0][0].toUpperCase()
    }
  }

  // Handle background & text colors
  const defaultBg = useMemo(() => {
    if (bgColor) return bgColor
    if (displayName) return stringToHslColor(displayName, 65, 80) // Soft pastel colors
    return '#e5e7eb' // Gray fallback
  }, [displayName, bgColor])

  const defaultText = useMemo(() => {
    if (textColor) return textColor
    return '#1f2937' // Dark gray text
  }, [textColor])

  // Image present
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        onClick={onClick}
        className={`rounded-full object-cover border border-gray-200 ${size} ${className} cursor-pointer`}
      />
    )
  }

  // Icon Fallback (No image, no name, or explicitly requested)
  if (!initials || iconFallback) {
    return (
      <div
        onClick={onClick}
        className={`rounded-full flex items-center justify-center lg:bg-gray-100 text-gray-500 ${size} ${className} cursor-pointer`}
      >
        <User size={parseInt(size.replace(/\D/g, '')) * 0.5 || 20} strokeWidth={2} className='w-6 h-6' />
      </div>
    )
  }

  // Initials Avatar
  return (
    <div
      onClick={onClick}
      className={`rounded-full flex items-center justify-center font-narrow font-bold tracking-wider text-[10px] lg:text-[12px] uppercase ${size} ${className} cursor-pointer`}
      style={{
        backgroundColor: defaultBg,
        color: defaultText,
      }}
    >
      {initials}
    </div>
  )
}

export default Avatar