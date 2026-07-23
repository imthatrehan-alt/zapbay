import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function BlogShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="max-w-6xl mx-auto py-10 lg:py-20 px-10 font-saira">
      <SkeletonText className="w-48 h-10 lg:h-12 mb-12 lg:-ml-8" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="group cursor-pointer flex flex-col gap-3">
            <SkeletonBox className="w-full h-48 rounded-2xl" />
            <SkeletonText className="w-20 h-3" />
            <SkeletonText className="w-full h-6" />
            <SkeletonText className="w-full h-12" />
          </div>
        ))}
      </div>
    </div>
  )
}