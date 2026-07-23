import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function PrivacyShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="max-w-4xl mx-auto py-20 px-10 font-narrow">
      <SkeletonText className="w-56 h-10 mb-10 lg:-ml-8" />
      <div className="space-y-8">
        <SkeletonText className="w-full h-12" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <SkeletonText className="w-48 h-6" />
            <SkeletonText className="w-full h-12 ml-4" />
          </div>
        ))}
      </div>
    </div>
  )
}