import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function CustomerServiceShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="w-full font-saira pb-20">
   
      <div className="bg-primary/10 dark:bg-primary/25 py-20 px-6 text-center">
        <SkeletonBox className="w-20 h-20 rounded-3xl mx-auto mb-6" />
        <SkeletonText className="w-64 h-12 mx-auto mb-4" />
        <SkeletonText className="w-96 h-6 mx-auto" />
      </div>
    
      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonBox key={i} className="h-40 w-full rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          <div className="space-y-6">
            <SkeletonText className="w-48 h-8" />
            {[...Array(3)].map((_, i) => (
              <SkeletonBox key={i} className="w-full h-24 rounded-2xl" />
            ))}
          </div>
          <SkeletonBox className="w-full h-80 rounded-4xl" />
        </div>
      </div>
    </div>
  )
}