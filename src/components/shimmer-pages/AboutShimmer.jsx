import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function AboutShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  return (
    <div className="w-full font-saira">
      <div className="bg-primary/5 dark:bg-primary/25 py-16 px-10 text-center">
        <SkeletonText className="w-48 lg:w-64 h-10 lg:h-12 mx-auto mb-4" />
        <SkeletonText className="w-72 lg:w-96 h-6 mx-auto" />
      </div>
      <div className="max-w-6xl mx-auto py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-4">
          <SkeletonText className="w-40 h-8" />
          <SkeletonText className="w-full h-20" />
          <SkeletonText className="w-full h-20" />
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-6 bg-gray-50 dark:bg-[#1A1A1E] shadow-sm rounded-2xl border border-gray-50 dark:border-gray-800 text-center">
              <SkeletonBox className="w-8 h-8 mx-auto mb-2 rounded-full" />
              <SkeletonText className="w-16 h-4 mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}