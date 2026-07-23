import React from 'react'

const SkeletonBox = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-xl animate-pulse ${className}`}></div>
)
const SkeletonText = ({ className }) => (
  <div className={`bg-gray-200 dark:bg-[#1A1A1E] rounded-md animate-pulse ${className}`}></div>
)

export default function AccountShimmer() {
  return (
    <div className="block lg:hidden min-h-screen bg-gray-50 dark:bg-[#0B0B0F] pb-8">
      
      <div className="sticky top-0 z-10 px-4 py-4 flex items-center gap-3 bg-gray-50 dark:bg-[#0B0B0F]">
        <SkeletonBox className="w-6 h-6 rounded-full" />
        <SkeletonText className="w-24 h-6" />
      </div>

      <div className="p-4 space-y-6">
        
        <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-4">
  
            <SkeletonBox className="w-12 h-12 rounded-full" />
         
            <div className="flex flex-col gap-1.5">
              <SkeletonText className="w-32 h-5" />
              <SkeletonText className="w-48 h-3" />
            </div>
          </div>
          <SkeletonBox className="w-16 h-8 rounded-lg" />
        </div>

        <div className="space-y-6">
          
          <div className="space-y-2">
            <SkeletonText className="w-28 h-4 ml-2" />
            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="px-4 py-3.5 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div className="flex items-center gap-4">
                    <SkeletonBox className="w-5 h-5 rounded-full" />
                    <SkeletonText className="w-24 h-4" />
                  </div>
                  <SkeletonBox className="w-4 h-4 rounded-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <SkeletonText className="w-20 h-4 ml-2" />
            
            <SkeletonBox className="w-full h-14 rounded-2xl flex items-center justify-between px-4 bg-white dark:bg-[#1A1A1E] border border-gray-100 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-4">
                <SkeletonBox className="w-5 h-5 rounded-full" />
                <SkeletonText className="w-32 h-4" />
              </div>
              <SkeletonBox className="w-4 h-4 rounded-full" />
            </SkeletonBox>

            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mt-2">
              <div className="px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <SkeletonBox className="w-5 h-5 rounded-full" />
                  <SkeletonText className="w-16 h-4" />
                </div>
                <SkeletonBox className="w-12 h-6 rounded-full" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <SkeletonText className="w-28 h-4 ml-2" />
            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="px-4 py-3.5 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 last:border-0">
                  <div className="flex items-center gap-4">
                    <SkeletonBox className="w-5 h-5 rounded-full" />
                    <SkeletonText className="w-28 h-4" />
                  </div>
                  <SkeletonBox className="w-4 h-4 rounded-full" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="px-4 py-4 flex items-center gap-4">
              <SkeletonBox className="w-5 h-5 rounded-full bg-red-500/20" />
              <SkeletonText className="w-16 h-4 text-red-500/50" />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}