import React, { useState, useEffect } from 'react'
import { Boxes, Flame, MoveRight, Package, Star, Store } from 'lucide-react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)

const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

const SkeletonPill = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-full animate-pulse ${className}`}></div>
)

export default function HomeShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="px-3 lg:px-6 py-6 w-full flex flex-col gap-y-4">
      
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-4 max-w-full lg:max-w-7xl mx-auto w-full">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className={`col-span-1 ${index % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5'} bg-gray-100 dark:bg-[#16161A] rounded-2xl p-4 lg:p-8 min-h-45 lg:min-h-58 flex items-center justify-between`}
          >
            <div className="flex flex-col gap-2 w-[60%]">
              <SkeletonPill className="w-24 h-5 lg:h-6" />
              <SkeletonText className="w-full h-5 lg:h-7 mt-1" />
              <SkeletonText className="w-3/4 h-5 lg:h-7" />
              <SkeletonText className="w-1/2 h-4 lg:h-5 mt-1" />
              <SkeletonBox className="w-20 lg:w-28 h-8 lg:h-10 mt-2 rounded-md" />
            </div>
            <SkeletonBox className="w-16 lg:w-24 h-16 lg:h-24 rounded-full opacity-50" />
          </div>
        ))}
      </div>

      <div className="mt-4 lg:mt-8">
        <div className="flex justify-between items-center mb-3 lg:mb-4">
          <div className="flex items-center gap-1.25 lg:gap-2">
            <Boxes strokeWidth={1} size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className="w-32 lg:w-48 h-5 lg:h-6" />
          </div>
          <div className="flex items-center gap-1">
            <SkeletonText className="w-12 lg:w-16 h-4 lg:h-5" />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 lg:gap-4">
          {[...Array(isDesktop ? 7 : 4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-3 lg:p-4 border border-gray-200 dark:border-gray-800 rounded-xl w-20 lg:w-30 bg-white dark:bg-[#16161A]">
              <SkeletonBox className="w-10 lg:w-14 h-10 lg:h-14 rounded-xl" />
              <SkeletonText className="w-16 lg:w-20 h-3 lg:h-4" />
              <SkeletonText className="w-12 lg:w-16 h-2 lg:h-3" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 lg:mt-8">
        <div className="flex justify-between items-center mb-3 lg:mb-4">
          <div className="flex items-center gap-0.5 lg:gap-2">
            <Flame strokeWidth={1} size={isDesktop ? 24 : 19} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className="w-28 lg:w-40 h-5 lg:h-6" />
            <div className="flex gap-0.75 lg:gap-1.5 ml-1">
              {[...Array(4)].map((_, i) => (
                <SkeletonBox key={i} className="w-4 lg:w-6 h-4 lg:h-6 rounded-sm" />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <SkeletonText className="w-12 lg:w-16 h-4 lg:h-5" />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex gap-3 lg:gap-5 overflow-x-auto no-scrollbar pb-2">
          {[...Array(isDesktop ? 5 : 4)].map((_, i) => (
            <div key={i} className="min-w-40 lg:w-52 h-66 gap-y-2 p-2 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl flex flex-col shrink-0">
              <SkeletonBox className="w-full h-[50%] rounded-md" />
              <SkeletonText className="w-full h-4" />
              <div className="flex gap-2.5 w-full">
                <SkeletonText className="w-12 h-4" />
                <SkeletonText className="w-12 h-4 opacity-50" />
              </div>
              <SkeletonBox className="w-[80%] h-1.25 rounded-full" />
              <SkeletonText className="w-10 h-3" />
              <SkeletonBox className="w-full h-8 rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 lg:mt-8">
        <div className="flex justify-between items-center mb-3 lg:mb-4">
          <div className="flex items-center gap-1.25 lg:gap-2">
            <Star strokeWidth={1} size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className="w-28 lg:w-40 h-5 lg:h-6" />
          </div>
          <div className="flex items-center gap-1">
            <SkeletonText className="w-12 lg:w-16 h-4 lg:h-5" />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex gap-3 lg:gap-5 overflow-x-auto no-scrollbar pb-2">
          {[...Array(isDesktop ? 10 : 6)].map((_, i) => (
            <div key={i} className="min-w-35 lg:w-44 h-48 lg:h-56 gap-y-2 p-2 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl flex flex-col shrink-0">
              <SkeletonBox className="w-full h-[45%] rounded-md" />
              <SkeletonText className="w-full h-4" />
              <SkeletonText className="w-3/4 h-3" />
              <div className="flex items-center gap-1.5 w-full mt-1">
                <SkeletonText className="w-10 h-3" />
                <SkeletonText className="w-8 h-2" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 lg:mt-8">
        <div className="flex justify-between items-center mb-3 lg:mb-4">
          <div className="flex items-center gap-1.25 lg:gap-2">
            <Package strokeWidth={1} size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className="w-28 lg:w-40 h-5 lg:h-6" />
          </div>
          <div className="flex items-center gap-1">
            <SkeletonText className="w-12 lg:w-16 h-4 lg:h-5" />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex gap-3 lg:gap-5 overflow-x-auto no-scrollbar pb-2">
          {[...Array(isDesktop ? 5 : 4)].map((_, i) => (
            <div key={i} className="min-w-40 lg:w-52 h-66 gap-y-2 p-2 bg-white dark:bg-[#16161A] border border-gray-200 dark:border-gray-800 rounded-xl flex flex-col shrink-0">
              <SkeletonBox className="w-full h-[50%] rounded-md" />
              <SkeletonText className="w-full h-4" />
              <div className="flex gap-2.5 w-full">
                <SkeletonText className="w-12 h-4" />
                <SkeletonText className="w-12 h-4 opacity-50" />
              </div>
              <SkeletonBox className="w-[80%] h-1.25 rounded-full" />
              <SkeletonText className="w-10 h-3" />
              <SkeletonBox className="w-full h-8 rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden mt-4 lg:mt-8">
        <hr className="text-gray-300 dark:text-gray-700 border-[1.2px]" />
        <div className="grid grid-cols-1 py-3 w-full lg:flex justify-around center items-center gap-y-2 lg:gap-y-0 bg-white dark:bg-[#16161A] font-narrow font-semibold text-[18px] tracking-wide">
          {[
            { mobile: true, desktop: true },
            { mobile: false, desktop: true },
            { mobile: false, desktop: true },
            { mobile: true, desktop: true },
          ].map((item, index) => (
            <div
              key={index}
              className={`flex justify-center items-center gap-2 ${!item.mobile && !item.desktop ? 'hidden' : ''} ${item.mobile && !item.desktop ? 'flex lg:hidden' : ''} ${!item.mobile && item.desktop ? 'hidden lg:flex' : ''}`}
            >
              <SkeletonBox className="w-5 lg:w-6 h-5 lg:h-6 rounded-full" />
              <SkeletonText className="w-24 lg:w-36 h-4 lg:h-5" />
            </div>
          ))}
        </div>
        <hr className="text-gray-300 dark:text-gray-700 border-[1.2px]" />
      </div>

      <div className="mb-6 mt-4 lg:mt-6">
        <div className="flex justify-center items-center mb-6">
          <div className="flex justify-center items-center gap-1.25 lg:gap-2">
            <Store strokeWidth={1} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className="w-48 h-6 lg:h-8" />
          </div>
        </div>
        <div className="relative flex flex-col gap-y-4 mt-7">
          <div className="flex gap-4 lg:gap-8 overflow-hidden mask-image:_linear-gradient(to_right,transparent,black_10%,black_90%,transparent)">
            <div className="flex gap-4 lg:gap-8 whitespace-nowrap">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <SkeletonBox className="w-6 lg:w-8 h-6 lg:h-8 rounded-full" />
                  <SkeletonText className="w-16 lg:w-24 h-4 lg:h-6" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-4 lg:gap-8 overflow-hidden mask-image:_linear-gradient(to_right,transparent,black_10%,black_90%,transparent)">
            <div className="flex gap-4 lg:gap-8 whitespace-nowrap">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <SkeletonBox className="w-6 lg:w-8 h-6 lg:h-8 rounded-full" />
                  <SkeletonText className="w-16 lg:w-24 h-4 lg:h-6" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}