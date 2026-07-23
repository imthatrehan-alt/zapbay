import React from 'react'
import * as Icons from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ({topCategories , categoryCounts}) {
  return (
    <>
      
      <div className="flex justify-evenly flex-wrap items-center gap-5 w-full mt-4 lg:mt-6">
        {topCategories.map((category) => {
          const Icon = Icons[category.icon]
          const count = categoryCounts[category.slug] || 0
          return (
            <Link
              to={`/category/${category.slug}`}
              onClick={() => {
                window.scrollTo(0, 0)
              }}
              key={category.id}
              className="relative overflow-hidden flex justify-center items-center flex-col w-36 h-36 gap-y-2 p-4 bg-white dark:bg-text-light border-[0.5px] border-text-light hover:border-primary rounded-xl text-text-light hover:text-text-light cursor-pointer shadow-md active:[&_svg]:-translate-y-1 active:[&_svg]:text-text-light/80 active:[&_span]:scale-105 hover:[&_div]:block select-none hover:scale-102 transition-transform duration-150"
            >
              <div className="absolute hidden shimmer bg-linear-to-r from-transparent via-white/60 dark:via-text-light/60 to-transparent w-[20%] h-[110%] rotate-15"></div>
              <span className="text-text-light dark:text-text-dark transition-transform duration-150">
                {Icon && <Icon size={48} />}
              </span>
              <span className="text-[13px] font-saira font-semibold tracking-tight dark:text-text-dark transition-transform duration-150">
                {category.name.replace('CONSOLES', '')}
              </span>
              <p className="text-[14px] font-narrow text-gray-500/90 dark:text-text-dark/70 -mt-2 tracking-wide">
                {count} products
              </p>
            </Link>
          )
        })}
      </div>
    </>
  )
}
