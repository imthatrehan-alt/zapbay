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

export default function CartShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="px-4 py-2 w-full flex flex-col gap-y-4 mb-20">
      
      <div className="flex items-center gap-1">
        <SkeletonText className="w-12 h-3 lg:h-4" />
        <SkeletonBox className="w-3 h-3 rounded-full" />
        <SkeletonText className="w-10 h-3 lg:h-4" />
      </div>

      <div className="px-0 lg:px-6 py-0 flex items-center gap-2 mb-4">
        <SkeletonBox className="w-6 h-6 rounded-sm" />
        <SkeletonText className="w-32 lg:w-48 h-6 lg:h-8" />
      </div>

      <div className="px-0 lg:px-6 py-2 flex flex-col lg:flex-row justify-between w-full gap-6 lg:gap-8">
        
        <div className="w-full lg:w-[70%] flex flex-col gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center bg-white dark:bg-[#16161A] p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              
              <SkeletonBox className="w-20 lg:w-24 h-20 lg:h-24 rounded-xl shrink-0" />
              
              <div className="flex-1 ml-4 lg:ml-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-2">
                    <SkeletonText className="w-3/4 h-5 lg:h-6" />
                    <SkeletonText className="w-1/2 h-3 lg:h-4 mt-1" />
                  </div>
                  <SkeletonBox className="w-6 lg:w-8 h-6 lg:h-8 rounded-md" />
                </div>

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mt-4 gap-2 lg:gap-0">

                  <div className="flex flex-wrap items-center gap-2 lg:gap-4 w-full lg:w-auto">
                    
                    <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden h-8 lg:h-10">
                      <SkeletonBox className="w-6 h-full rounded-none" />
                      <SkeletonText className="w-6 h-3 mx-2" />
                      <SkeletonBox className="w-6 h-full rounded-none" />
                    </div>

                    <SkeletonText className="w-16 h-3 lg:h-4" />

                    <div className="flex items-center gap-2 ml-0 lg:ml-4">
                      <SkeletonText className="w-8 h-3 lg:h-4" />
                      <SkeletonPill className="w-5 lg:w-6 h-5 lg:h-6" />
                      <SkeletonPill className="w-5 lg:w-6 h-5 lg:h-6" />
                    </div>
                  </div>

                  <div className="text-right w-full lg:w-auto mt-2 lg:mt-0">
                    <SkeletonText className="w-20 lg:w-24 h-5 lg:h-6 ml-auto" />
                    <SkeletonText className="w-12 lg:w-16 h-3 lg:h-4 ml-auto mt-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-[30%] h-fit lg:sticky lg:top-24 bg-white dark:bg-[#16161A] px-4 lg:px-6 py-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <SkeletonText className="w-32 lg:w-40 h-6 lg:h-7 mb-4" />
          
          <div className="border-b border-dashed border-gray-300 dark:border-gray-700 pb-3 mb-4 flex items-center gap-2">
            <SkeletonText className="w-16 h-3 bg-gray-300/50 dark:bg-white/10" />
            <SkeletonText className="w-20 h-3 bg-gray-300/50 dark:bg-white/10 rounded-md" />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <SkeletonText className="w-20 h-4" />
              <SkeletonText className="w-14 h-4" />
            </div>
            <div className="flex justify-between items-center">
              <SkeletonText className="w-20 h-4" />
              <SkeletonText className="w-14 h-4" />
            </div>
            
            <hr className="my-1 border-gray-200 dark:border-gray-700" />
            
            <div className="flex justify-between items-center py-1">
              <SkeletonText className="w-16 h-5 font-bold" />
              <SkeletonText className="w-20 h-6 font-bold" />
            </div>
            <SkeletonBox className="w-full h-10 lg:h-12 rounded-xl mt-2" />
            
            <SkeletonText className="w-full h-3 text-center mt-2" />
          </div>
        </div>
      </div>
    </div>
  )
}