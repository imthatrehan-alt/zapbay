import React, { useState, useEffect } from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)

const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

const SkeletonPill = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-full animate-pulse ${className}`}></div>
)

export default function HistoryShimmer() {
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

      <div className="lg:px-0 py-2 w-full flex flex-col gap-y-6 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col gap-1">
            <SkeletonText className="w-32 lg:w-48 h-6 lg:h-8" />
            <SkeletonText className="w-48 lg:w-64 h-3 lg:h-4 mt-1" />
          </div>
          <div className="relative w-full md:w-80">
            <SkeletonBox className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full" />
            <SkeletonBox className="w-full pl-10 pr-4 py-2.5 h-10 lg:h-12 rounded-xl border border-gray-200 dark:border-gray-700" />
          </div>
        </div>

        <div className="overflow-y-auto h-screen no-scrollbar lg:h-auto lg:overflow-y-hidden">
          <div className="flex flex-col gap-4">
            
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-[#16161A] rounded-2xl border border-gray-300 dark:border-gray-800 shadow-sm overflow-hidden">
                
                <div className="p-2 py-2.75 lg:p-5 w-full flex flex-wrap items-center justify-between">
                  
                  <div className="flex items-center gap-2 lg:gap-4 w-1/2 lg:w-[25%]">
                    <SkeletonBox className="w-8 lg:w-10 h-8 lg:h-10 rounded-xl" />
                    <div className="flex flex-col justify-between items-start gap-0.5">
                      <SkeletonText className="w-12 lg:w-16 h-2 lg:h-3" />
                      <SkeletonText className="w-20 lg:w-32 h-2 lg:h-4" />
                    </div>
                  </div>

                  <div className="hidden md:block w-[25%]">
                    <SkeletonText className="w-12 h-2 lg:h-3 mx-auto mb-1" />
                    <SkeletonText className="w-8 h-2 lg:h-3 mx-auto" />
                  </div>

                  <div className="hidden md:block w-[25%]">
                    <SkeletonText className="w-14 h-2 lg:h-3 mx-auto mb-1" />
                    <SkeletonText className="w-16 h-3 lg:h-4 mx-auto" />
                  </div>

                  <div className="flex justify-end items-center gap-2 lg:gap-8 w-1/2 lg:w-[25%]">
                    <SkeletonPill className="w-24 lg:w-32 h-5 lg:h-6" />
                    <SkeletonBox className={`w-4 lg:w-6 h-4 lg:h-6 rounded-full`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}