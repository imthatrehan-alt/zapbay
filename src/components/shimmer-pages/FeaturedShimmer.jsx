import React, { useState, useEffect } from 'react'
import { Boxes, MoveRight } from 'lucide-react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)

const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function FeaturedShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-8">
      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          <SkeletonText className="w-16 h-3 lg:h-4" />
          <SkeletonBox className="w-3 h-3 rounded-full" />
          <SkeletonText className="w-32 h-3 lg:h-4" />
        </div>
      </div>

      <div className="flex justify-between items-center lg:mt-1">
        <div className="flex justify-center items-center gap-2">
          
          <SkeletonBox className={`w-${isDesktop ? 6 : 5} h-${isDesktop ? 6 : 5} rounded-md`} />
         
          <SkeletonText className={`w-${isDesktop ? 40 : 28} h-${isDesktop ? 6 : 5}`} />
        </div>
        
        <div className="flex items-center gap-1 lg:gap-2 cursor-pointer">
          <SkeletonBox className={`w-${isDesktop ? 4 : 3} h-${isDesktop ? 4 : 3} rounded-full`} />
          <SkeletonText className={`w-${isDesktop ? 20 : 16} h-${isDesktop ? 5 : 4}`} />
          <SkeletonBox className={`w-${isDesktop ? 5 : 4} h-${isDesktop ? 5 : 4} rounded-full`} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-7 gap-3 lg:gap-6 mt-4">
        {[...Array(21)].map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-4 lg:p-6 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm"
          >
            <SkeletonBox className="w-8 h-8 lg:w-10 lg:h-10 mb-2 lg:mb-3 rounded-xl" />
            <SkeletonText className="w-20 lg:w-24 h-3 lg:h-4 mb-1" />
            <SkeletonText className="w-12 lg:w-16 h-2 lg:h-3" />
          </div>
        ))}
      </div>
    </div>
  )
}