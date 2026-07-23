import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)

const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function WishlistShimmer() {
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
          <SkeletonText className="w-14 h-3 lg:h-4" />
          <SkeletonBox className="w-3 h-3 rounded-full" />
          <SkeletonText className="w-16 h-3 lg:h-4" />
        </div>
      </div>

      <div className="flex justify-between items-center mt-0.5 lg:mb-1.5">
        <div className="flex justify-center items-center gap-2 pl-2 lg:pl-4">
          <SkeletonBox className={`w-${isDesktop ? 6 : 5} h-${isDesktop ? 6 : 5} rounded-full`} />
          <SkeletonText className={`w-${isDesktop ? 28 : 20} h-${isDesktop ? 6 : 5}`} />
        </div>
        <div className="flex items-center gap-1 lg:gap-2 lg:pr-4 cursor-pointer">
          <SkeletonBox className={`w-${isDesktop ? 4 : 3} h-${isDesktop ? 4 : 3} rounded-full`} />
          <SkeletonText className={`w-${isDesktop ? 20 : 14} h-${isDesktop ? 5 : 4}`} />
          <SkeletonBox className={`w-${isDesktop ? 5 : 4} h-${isDesktop ? 5 : 4} rounded-full`} />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6 mt-2">
        {[...Array(isDesktop ? 10 : 4)].map((_, i) => (
          <div
            key={i}
            className="relative flex flex-col w-full h-54 items-center p-3 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:border-primary transition-colors"
          >
            <SkeletonBox className="w-full h-[50%] rounded-md relative">
              <SkeletonBox className="absolute top-2 left-2 w-8 h-4 rounded-sm" />
              <SkeletonBox className="absolute top-2 right-2 w-6 h-6 rounded-sm" />
              <SkeletonBox className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12 rounded-md opacity-50" />
            </SkeletonBox>

            <div className="flex flex-col w-full h-[50%] gap-y-1.5 mt-2">
              <SkeletonText className="w-3/4 h-4" />
              
              <SkeletonText className="w-1/2 h-3 opacity-60" />

              <div className="flex items-center gap-2 w-full mt-1">
                <SkeletonText className="w-10 h-4" />
                <SkeletonText className="w-10 h-3 opacity-50 line-through" />
              </div>

              <div className="flex items-center gap-2 w-full mt-1">
                <SkeletonBox className="w-3 h-3 rounded-full" />
                <SkeletonText className="w-6 h-3" />
                <SkeletonText className="w-8 h-2 opacity-60" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}