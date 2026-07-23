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

export default function ItemsShimmer() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="relative w-full bg-white dark:bg-bg-dark overflow-hidden px-4 lg:px-6 py-4 max-w-full mx-auto">
      
      <div className="flex items-center gap-0.75 -mt-1 text-gray-500 font-saira text-[12px] lg:text-[13px] mb-6 tracking-wide flex-wrap">
        <SkeletonText className="w-12 h-3 lg:h-4" />
        <SkeletonBox className="w-3 h-3 rounded-full" />
        <SkeletonText className="w-20 h-3 lg:h-4" />
        <SkeletonBox className="w-3 h-3 rounded-full" />
        <SkeletonText className="w-32 h-3 lg:h-4" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <div className="lg:sticky lg:top-24 flex flex-col gap-4">
          <SkeletonBox className="w-full aspect-square rounded-[48px] relative border border-gray-200/60 dark:border-white/5">
           
            <SkeletonBox className="absolute top-4 lg:top-8 left-4 lg:left-8 w-20 h-8 lg:h-10 rounded-2xl z-10" />
           
            <SkeletonBox className="absolute top-4 lg:top-8 right-4 lg:right-8 w-12 h-12 rounded-2xl z-10" />
           
            <SkeletonBox className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 lg:w-40 h-28 lg:h-40 rounded-xl" />
           
            <div className="absolute bottom-4 lg:bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
              {[...Array(3)].map((_, i) => (
                <SkeletonPill key={i} className="w-7 lg:w-9 h-7 lg:h-9 rounded-full border-2" />
              ))}
            </div>
          </SkeletonBox>
        </div>

        <div className="flex flex-col gap-5 lg:gap-7 py-2 lg:py-4">
          <SkeletonText className="w-3/4 h-10 lg:h-12" />
          
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <div className="flex items-center gap-2">
              <SkeletonBox className="w-6 h-6 rounded-full" />
              <SkeletonText className="w-20 h-4" />
            </div>
            <span className="text-gray-300 dark:text-white/20">•</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <SkeletonBox key={i} className="w-4 h-4 rounded-full" />
              ))}
              <SkeletonText className="w-20 h-4 ml-1.5" />
            </div>
          </div>

          <SkeletonBox className="w-full h-28 lg:h-32 rounded-[28px] border border-primary/15" />

          <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <SkeletonBox key={i} className="w-full h-24 rounded-3xl flex flex-col items-center justify-center gap-2 p-4">
                <SkeletonBox className="w-8 h-8 rounded-full" />
                <SkeletonText className="w-12 h-2" />
                <SkeletonText className="w-16 h-3" />
              </SkeletonBox>
            ))}
          </div>

          <div className="flex items-center justify-between px-1 py-2">
            <SkeletonText className="w-32 h-3" />
            <div className="flex items-center gap-1.5">
              <SkeletonPill className="w-2 h-2 rounded-full bg-emerald-500/50" />
              <SkeletonText className="w-24 h-3" />
            </div>
          </div>

          <div className="flex flex-col gap-3 -mt-4 lg:-mt-6">
            <div className="flex gap-3">
              <SkeletonBox className="flex-2 h-12 rounded-2xl" />
              <SkeletonBox className="flex-1 h-12 rounded-2xl" />
            </div>
            <SkeletonBox className="w-full h-12 rounded-2xl" />
          </div>
        </div>
      </div>

      <div className="mt-14 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <SkeletonBox className="w-10 h-1 rounded-full bg-primary/50" />
            <SkeletonText className="w-48 h-8 lg:h-10" />
          </div>
          <SkeletonText className="w-full h-16 lg:h-20" />
          
          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="absolute top-20 lg:-top-8 left-0 lg:left-[22%] opacity-30 pointer-events-none">
              <SkeletonBox className="w-40 h-40 rounded-full rotate-12" />
            </div>
            {[...Array(4)].map((_, i) => (
              <SkeletonBox key={i} className="w-full h-20 rounded-2xl p-5 flex flex-col justify-center gap-2">
                <SkeletonText className="w-16 h-2" />
                <SkeletonText className="w-24 h-4 ml-4" />
              </SkeletonBox>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4">
          <SkeletonBox className="w-full h-80 rounded-[30px] bg-[#0B1530] p-9 flex flex-col gap-4">
            <SkeletonText className="w-32 h-6 bg-white/10" />
            <div className="flex items-baseline gap-2">
              <SkeletonText className="w-20 h-12 bg-primary/50" />
              <SkeletonText className="w-12 h-6 bg-white/10" />
            </div>
            <SkeletonText className="w-48 h-3 bg-white/10" />
            <div className="space-y-3.5 mt-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <SkeletonText className="w-4 h-3 bg-white/10" />
                  <SkeletonBox className="flex-1 h-2 bg-white/10 rounded-full" />
                  <SkeletonText className="w-6 h-3 bg-white/10" />
                </div>
              ))}
            </div>
          </SkeletonBox>
        </div>
      </div>

      <div className="mt-12 lg:mt-28">
        <SkeletonText className="w-64 h-8 lg:h-10 mx-auto mb-10 text-center" />
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {[...Array(6)].map((_, i) => (
            <SkeletonBox key={i} className="break-inside-avoid h-44 rounded-[28px] p-7 flex flex-col gap-3">
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-3">
                  <SkeletonBox className="w-9 h-9 rounded-full" />
                  <div className="flex flex-col gap-1">
                    <SkeletonText className="w-24 h-3" />
                    <SkeletonText className="w-16 h-2" />
                  </div>
                </div>
                <SkeletonBox className="w-12 h-6 rounded-lg" />
              </div>
              <SkeletonText className="w-full h-12" />
            </SkeletonBox>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex justify-between items-center">
          <div className="flex justify-center items-center gap-1.25 lg:gap-2">
            <Boxes strokeWidth={1} size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
            <SkeletonText className={`w-32 lg:w-40 h-${isDesktop ? 6 : 5}`} />
          </div>
          <div className="flex items-center gap-1 text-primary">
            <SkeletonText className={`w-10 lg:w-14 h-${isDesktop ? 5 : 4}`} />
            <MoveRight size={isDesktop ? 24 : 18} className="text-gray-300 dark:text-gray-600" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 lg:gap-4 mt-4">
          {[...Array(isDesktop ? 7 : 4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-3 lg:p-4 border border-gray-200 dark:border-gray-800 rounded-xl w-17.5 lg:w-30 bg-white dark:bg-[#16161A]">
              <SkeletonBox className="w-8 lg:w-12 h-8 lg:h-12 rounded-xl" />
              <SkeletonText className="w-14 lg:w-20 h-3 lg:h-4" />
              <SkeletonText className="w-10 lg:w-14 h-2 lg:h-3" />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden lg:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-100 w-[92%] max-w-150 bg-gray-900/75 backdrop-blur-2xl px-4 py-3 rounded-[26px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-3">
          <SkeletonBox className="w-11 h-11 rounded-xl bg-white/50" />
          <div className="flex flex-col gap-1">
            <SkeletonText className="w-32 h-4 bg-white/20" />
            <SkeletonText className="w-16 h-3 bg-primary/50" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBox className="w-10 h-10 rounded-lg bg-white/10" />
          <SkeletonBox className="w-28 h-10 rounded-2xl bg-primary/80" />
        </div>
      </div>
    </div>
  )
}