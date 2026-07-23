import React, { useState, useEffect } from 'react'
import { Boxes, MoveRight } from 'lucide-react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)

const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

const SkeletonPill = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-full animate-pulse ${className}`}></div>
)

export default function CategoriesShimmer() {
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
          <SkeletonText className="w-24 h-3 lg:h-4" />
        </div>
      </div>

      <div className="flex justify-between items-center mt-0.5 mb-1.5">
        <div className="flex justify-center items-center gap-2 pl-2 lg:pl-4">
          <SkeletonBox className={`w-5 lg:w-6 h-5 lg:h-6 rounded-md`} />
          <SkeletonText className={`w-32 lg:w-40 h-5 lg:h-6`} />
        </div>
        <div className="hidden lg:flex justify-center items-center gap-4 pr-4">
          <div className="flex items-center gap-2 cursor-pointer">
            <SkeletonBox className="w-4 h-4 rounded-full" />
            <SkeletonText className="w-20 h-4" />
            <SkeletonBox className="w-4 h-4 rounded-full" />
          </div>
          <div className="flex items-center gap-1.5 p-0.75 border border-gray-300 rounded-md">
            <SkeletonBox className="w-4 h-4 rounded-sm" />
            <SkeletonBox className="w-4 h-4 rounded-sm" />
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-row justify-center w-full gap-4">
        
        <div className="w-[22%] min-w-60 flex flex-col gap-4 mt-1">
          <SkeletonBox className="w-full h-32 rounded-xl" /> 
          <SkeletonBox className="w-full h-24 rounded-xl" /> 
          <SkeletonBox className="w-full h-24 rounded-xl" /> 
          <SkeletonBox className="w-full h-48 rounded-xl" />
        </div>

        <div className="w-[78%] flex flex-col gap-y-4 mt-1">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 content-start">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col items-center w-full md:w-52 h-66 gap-y-2 p-2 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
                <SkeletonBox className="w-full h-[50%] rounded-md" />
                <div className="flex flex-col w-full h-[50%] gap-y-1.25 mt-1">
                  <SkeletonText className="w-3/4 h-4" />
                  <div className="flex gap-2.5 w-full">
                    <SkeletonText className="w-12 h-4" />
                    <SkeletonText className="w-12 h-4 opacity-50" />
                  </div>
                  <SkeletonBox className="w-[80%] h-1.25 rounded-full" />
                  <div className="flex justify-start items-center gap-2.5 w-full">
                    <SkeletonText className="w-10 h-3" />
                    <SkeletonText className="w-8 h-3" />
                  </div>
                  <SkeletonBox className="w-full h-8 rounded-lg mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:hidden gap-4 w-full">
        
        <div className="flex overflow-x-auto no-scrollbar gap-1.5 px- pb-2 border-b border-gray-100 dark:border-gray-700">
          {[...Array(4)].map((_, i) => (
            <SkeletonPill key={i} className="w-20 h-8 shrink-0" />
          ))}
        </div>

        <div className="flex justify-between items-center px-2 py-0">
          <SkeletonText className="w-16 h-3" />
          <div className="flex gap-4">
            <div className="flex items-center gap-1">
              <SkeletonBox className="w-3 h-3 rounded-full" />
              <SkeletonText className="w-14 h-3" />
              <SkeletonBox className="w-3 h-3 rounded-full" />
            </div>
            <div className="flex items-center gap-1.5 border border-gray-300 rounded-md p-0.5">
              <SkeletonBox className="w-3 h-3 rounded-sm" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center w-full h-60 gap-y-2 p-2 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm">
              <SkeletonBox className="w-full h-[45%] rounded-md" />
              <div className="flex flex-col w-full h-[55%] gap-y-1">
                <SkeletonText className="w-full h-3" />
                <div className="flex gap-2 w-full">
                  <SkeletonText className="w-10 h-3" />
                  <SkeletonText className="w-10 h-3 opacity-50" />
                </div>
                <SkeletonBox className="w-[80%] h-1 rounded-full" />
                <SkeletonText className="w-8 h-2" />
                <SkeletonBox className="w-full h-7 rounded-lg mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center">
          <div className="flex justify-center items-center gap-2">
            <Boxes strokeWidth={1} size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className={`w-32 lg:w-40 h-${isDesktop ? 6 : 5}`} />
          </div>
          <div className="flex items-center gap-1 text-primary">
            <SkeletonText className={`w-10 lg:w-14 h-${isDesktop ? 5 : 4}`} />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 lg:gap-4 mt-2">
          {[...Array(isDesktop ? 7 : 4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-3 lg:p-4 border border-gray-200 dark:border-gray-800 rounded-xl w-17.5 lg:w-30 bg-white dark:bg-[#16161A]">
              <SkeletonBox className="w-8 lg:w-12 h-8 lg:h-12 rounded-xl" />
              <SkeletonText className="w-14 lg:w-20 h-3 lg:h-4" />
              <SkeletonText className="w-10 lg:w-14 h-2 lg:h-3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}