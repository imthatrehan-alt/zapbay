import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function HelpCenterShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="w-full font-saira pb-20">
      <div className="bg-primary/5 dark:bg-primary/25 py-20 px-6 text-center border-b border-gray-100 dark:border-text-dark/5">
        <SkeletonText className="w-64 h-12 mx-auto mb-8" />
        <SkeletonBox className="max-w-2xl mx-auto h-14 rounded-2xl" />
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-16 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <SkeletonBox key={i} className="h-40 w-full rounded-3xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-4">
            <SkeletonText className="w-48 h-8 mb-4" />
            {[...Array(4)].map((_, i) => (
              <SkeletonBox key={i} className="w-full h-16 rounded-2xl" />
            ))}
          </div>
          <SkeletonBox className="lg:col-span-1 h-96 rounded-4xl bg-gray-900" />
        </div>
      </div>
    </div>
  )
}