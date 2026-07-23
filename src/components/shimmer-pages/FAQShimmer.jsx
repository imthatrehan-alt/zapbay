import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function FAQShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="max-w-3xl mx-auto py-10 px-6 font-saira">
      <div className="text-center mb-10">
        <SkeletonBox className="w-16 h-16 rounded-3xl mx-auto mb-2" />
        <SkeletonText className="w-64 h-8 mx-auto mb-2" />
        <SkeletonText className="w-96 h-6 mx-auto" />
      </div>
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <SkeletonBox key={i} className="w-full h-16 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}