import React, { useEffect, useState } from 'react'
import { Star, Heart } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ({ bestSellerProducts, wishlist, toggleWishlist }) {
  const [hoveredHeart, setHoveredHeart] = useState(null)
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  return (
    <>
      <div className="grid grid-cols-2 sm1:grid-cols-3 md:grid-cols-4 lg:flex flex-wrap justify-evenly items-center lg:gap-6 lg:gap-y-8 gap-2 w-full mt-4 lg:mt-6">
        {bestSellerProducts.map((product) => {
          const isWishlisted = wishlist.some((item) => item.id === product.id)
          const Icon = Icons[product.icon]
          return (
            <Link
              to={`/products/${product.name.replace(/\s+/g, '-')}`}
              onClick={() => {
                window.scrollTo(0, 0)
              }}
              key={product.id}
              className="relative overflow-hidden flex justify-center items-center flex-col w-gull lg:w-52 h-56 gap-y-2 p-2 bg-white dark:bg-text-light border-[0.5px] border-text-light hover:border-primary rounded-xl text-text-light hover:text-text-light cursor-pointer shadow-md hover:[&_button]:border-text-light active:[&:not(:has(.wishlist:active))_svg:nth-child(2)]:-translate-y-1 active:[&_span:nth-child(2)]:text-gray-700 select-none hover:scale-101 transition-transform duration-150"
            >
              <span className="relative flex justify-center items-center text-text-light dark:text-text-dark bg-[#9b98983c] rounded-md transition-transform duration-150 w-full h-[55%]">
                <motion.span
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toggleWishlist(product)
                  }}
                  className="wishlist absolute top-2 right-2 text-text-dark bg-primary p-1 rounded-sm z-20"
                >
                  <Icons.Heart
                    size={18}
                    fill={isWishlisted ? '#fff' : 'none'}
                    className="text-text-dark"
                  />
                </motion.span>
                {Icon && <Icon size={48} />}
              </span>
              <div className="flex justify-start items-start flex-col w-full h-[45%] gap-y-1 mt-1">
                <span className="text-[13px] lg:text-[15px] w-full whitespace-nowrap font-narrow dark:text-text-dark font-semibold transition-transform duration-150">
                  {product.name.toUpperCase()}
                </span>

                <p className="text-[14px] font-medium text-gray-500 dark:text-text-dark/70 -mt-1 hover:underline">
                  {product.brand}
                </p>
                <p className="text-[19px] font-bold font-saira text-primary">
                  ${Math.floor(product.price)}
                </p>
                <div className="flex items-center gap-1.5 w-full lg:-mt-2">
                  <div className="flex items-center gap-1.5">
                    <Icons.Star
                      fill="#ff6b00"
                      size={isDesktop ? 14 : 11}
                      className="text-primary"
                    />
                    <p className="text-[10px] lg:text-sm font-medium text-gray-500 dark:text-text-dark/50">
                      <span className="text-gray-900 dark:text-text-dark">{product.rating}</span>{' '}
                      Rating
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-[10px] lg:text-sm font-medium text-gray-200 dark:text-text-dark/70">/</p>
                    <p className="text-[10px] lg:text-sm font-medium text-gray-500">
                      <span className="text-gray-900 dark:text-text-dark">
                        {product.reviewCount}
                      </span>{' '}
                      Reviews
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
