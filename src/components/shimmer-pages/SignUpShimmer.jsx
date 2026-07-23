import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function SignUpShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="flex h-screen w-full bg-white dark:bg-bg-dark">
      <div className="hidden lg:flex w-[55%] p-4">
        <SkeletonBox className="w-full h-full rounded-[2.5rem]" />
      </div>
      
      <div className="w-full lg:w-[45%] flex flex-col items-center justify-center p-8 md:p-20 overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-1">
            <SkeletonText className="w-48 h-8" />
            <SkeletonText className="w-64 h-4" />
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <SkeletonBox className="w-1/2 h-12.5 rounded-lg" />
              <SkeletonBox className="w-1/2 h-12.5 rounded-lg" />
            </div>
            <SkeletonBox className="w-full h-12.5 rounded-lg" />
            <div className="space-y-2">
              <SkeletonBox className="w-full h-12.5 rounded-lg" />
              <div className="flex gap-1.5 h-1 mt-2 px-1">
                {[...Array(4)].map((_, i) => (
                  <SkeletonBox key={i} className="flex-1 h-full rounded-full" />
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3 py-2">
              <SkeletonBox className="w-4 h-4 mt-1" />
              <SkeletonText className="w-64 h-4" />
            </div>
            <SkeletonBox className="w-full h-12.5 rounded-full" />
          </div>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200 dark:border-gray-700"></span>
            </div>
            <div className="relative flex justify-center">
              <SkeletonText className="w-32 h-4 bg-white dark:bg-bg-dark px-2" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[...Array(3)].map((_, i) => (
              <SkeletonBox key={i} className="h-11.5 rounded-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}