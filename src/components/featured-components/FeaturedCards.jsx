import React from 'react'
import * as Icons from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FeaturedCards({ sortedCategories, categoryCounts }) {
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-5 w-full mt-1">
        {sortedCategories.map((category) => {
          const Icon = Icons[category.icon]
          const count = categoryCounts[category.slug] || 0
          return (
            <Link
              to={`/category/${category.slug}`}
              key={category.id}
              className="group relative overflow-hidden flex justify-center items-center flex-col w-36 h-36 gap-y-2 p-4 bg-white dark:bg-text-light border-[0.5px] border-text-light hover:border-primary rounded-xl text-text-light hover:text-text-light cursor-pointer shadow-md transition-all duration-150 hover:scale-105 active:scale-95"
            >
              <div className="absolute hidden shimmer bg-linear-to-r from-transparent via-white/60 to-transparent w-[20%] h-[110%] rotate-15"></div>
              <span className="text-text-light dark:text-text-dark transition-transform duration-150">
                {Icon && <Icon size={48} />}
              </span>
              <span className="text-[13px] whitespace-nowrap dark:text-text-dark font-saira font-semibold tracking-tight transition-transform duration-150">
                {category.name.replace(' ', ' ')}
              </span>
              <p className="text-[14px] font-narrow text-gray-500/90 dark:text-text-dark/40 -mt-2 tracking-wide">
                {count} products
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
