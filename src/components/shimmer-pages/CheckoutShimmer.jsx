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

export default function CheckoutShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-20 min-h-screen">
      
      <div className="flex items-center gap-1">
        <SkeletonText className="w-12 h-3 lg:h-4" />
        <SkeletonBox className="w-3 h-3 rounded-full" />
        <SkeletonText className="w-10 h-3 lg:h-4" />
        <SkeletonBox className="w-3 h-3 rounded-full" />
        <SkeletonText className="w-16 h-3 lg:h-4" />
      </div>

      <div className="mb-2">
        <SkeletonText className="w-48 lg:w-64 h-6 lg:h-8" />
      </div>

      <div className="flex flex-col gap-6 lg:hidden">
        
        <div className="bg-white dark:bg-[#16161A] p-4 lg:p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <SkeletonBox className="w-5 h-5 rounded-sm" />
              <SkeletonText className="w-32 h-4" />
            </div>
            <div className="flex gap-3">
              <SkeletonPill className="w-14 h-6" />
              <SkeletonPill className="w-10 h-6" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <SkeletonBox className="col-span-1 h-10 rounded-xl" />
            <SkeletonBox className="col-span-1 h-10 rounded-xl" />
            <SkeletonBox className="col-span-1 h-10 rounded-xl" />
            <SkeletonBox className="col-span-1 h-10 rounded-xl" />
            <SkeletonBox className="col-span-1 h-10 rounded-xl" />
          </div>
          
          <SkeletonBox className="w-full h-20 rounded-xl mt-3" />
          
          <div className="flex items-center gap-3 mt-3">
            <SkeletonPill className="w-16 h-6" />
            <SkeletonPill className="w-16 h-6" />
          </div>
          
          <SkeletonBox className="w-full h-10 rounded-xl mt-4" />
        </div>

        <div className="bg-white dark:bg-[#16161A] px-4 py-4 lg:px-6 lg:py-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2 pb-3 border-b border-dashed border-gray-300 dark:border-gray-700 mb-3">
            <SkeletonBox className="w-5 h-5 rounded-sm" />
            <SkeletonText className="w-32 h-4" />
          </div>
          <div className="flex flex-col gap-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <SkeletonBox className="w-14 h-14 rounded-lg" />
                  <div className="flex flex-col gap-1">
                    <SkeletonText className="w-24 h-3" />
                    <SkeletonText className="w-16 h-2" />
                  </div>
                </div>
                <SkeletonText className="w-10 h-3" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#16161A] p-4 lg:p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
          <SkeletonText className="w-32 h-5 mb-4" />
          
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center gap-1">
            <SkeletonText className="w-20 h-2" />
            <SkeletonText className="w-24 h-3" />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <SkeletonText className="w-24 h-3" />
              <SkeletonText className="w-12 h-3" />
            </div>
            <div className="flex justify-between items-center">
              <SkeletonText className="w-24 h-3" />
              <SkeletonText className="w-12 h-3" />
            </div>
            <hr className="my-1 border-gray-200 dark:border-gray-700" />
            <div className="flex justify-between items-center">
              <SkeletonText className="w-16 h-4 font-bold" />
              <SkeletonText className="w-20 h-5 font-bold" />
            </div>
            <SkeletonBox className="w-full h-10 rounded-xl mt-2" />
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-row justify-between w-full gap-8">
        
        <div className="w-[70%] flex flex-col gap-6">
          
          <div className="bg-white dark:bg-[#16161A] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <SkeletonBox className="w-5 h-5 rounded-sm" />
                <SkeletonText className="w-48 h-5" />
              </div>
              <div className="flex gap-4">
                <SkeletonPill className="w-16 h-8" />
                <SkeletonPill className="w-12 h-8" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <SkeletonBox className="col-span-1 h-12 rounded-xl" />
              <SkeletonBox className="col-span-1 h-12 rounded-xl" />
              <SkeletonBox className="col-span-1 h-12 rounded-xl" />
              <SkeletonBox className="col-span-1 h-12 rounded-xl" />
              <SkeletonBox className="col-span-1 h-12 rounded-xl" />
            </div>
            <SkeletonBox className="w-full h-24 rounded-xl mt-4" />
            <div className="flex items-center gap-4 mt-4">
              <SkeletonPill className="w-20 h-8" />
              <SkeletonPill className="w-20 h-8" />
            </div>
            <SkeletonBox className="w-full h-12 rounded-xl mt-4" />
          </div>

          <div className="bg-white dark:bg-[#16161A] px-6 py-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2 pb-3 border-b border-dashed border-gray-300 dark:border-gray-700 mb-3">
              <SkeletonBox className="w-5 h-5 rounded-sm" />
              <SkeletonText className="w-40 h-5" />
            </div>
            <div className="flex flex-col gap-0">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <div className="flex items-center gap-4">
                    <SkeletonBox className="w-16 h-16 rounded-lg" />
                    <div className="flex flex-col gap-1">
                      <SkeletonText className="w-28 h-3" />
                      <SkeletonText className="w-20 h-2" />
                    </div>
                  </div>
                  <SkeletonText className="w-16 h-3" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-[30%] h-fit lg:sticky lg:top-24 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#16161A] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800">
            <SkeletonText className="w-32 h-6 mb-6" />
            
            <div className="mb-6 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center gap-1">
              <SkeletonText className="w-24 h-2" />
              <SkeletonText className="w-28 h-3" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <SkeletonText className="w-28 h-3" />
                <SkeletonText className="w-14 h-3" />
              </div>
              <div className="flex justify-between items-center">
                <SkeletonText className="w-28 h-3" />
                <SkeletonText className="w-14 h-3" />
              </div>
              <hr className="my-1 border-gray-200 dark:border-gray-700" />
              <div className="flex justify-between items-center">
                <SkeletonText className="w-20 h-4 font-bold" />
                <SkeletonText className="w-24 h-5 font-bold" />
              </div>
              <SkeletonBox className="w-full h-12 rounded-xl mt-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}