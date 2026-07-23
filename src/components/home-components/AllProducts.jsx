import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ({
  allProducts,
  wishlist,
  toggleWishlist,
  cart,
  addToCart,
}) {
  const [hoveredHeart, setHoveredHeart] = useState(null)
  return (
    <>
      <div className="grid grid-cols-2 sm1:grid-cols-3 md:grid-cols-4 lg:flex justify-evenly flex-wrap items-center gap-2 lg:gap-5 w-full mt-4 lg:mt-6">
        {allProducts.map((product) => {
          const isInCart = cart.some((item) => item.id === product.id)
          const isWishlisted = wishlist.some((item) => item.id === product.id)
          const Icon = Icons[product.icon]
          const totalStock = 200
          const available = product.stockCount
          const sold = totalStock - available
          const percentageSold = Math.floor((sold / totalStock) * 100)
          const percentageDiscount = product.originalPrice
            ? Math.max(
                0,
                Math.round(100 - (product.price / product.originalPrice) * 100),
              )
            : 0

          return (
            <Link
              to={`/products/${product.name.replace(/\s+/g, '-')}`}
              onClick={() => {
                window.scrollTo(0, 0)
              }}
              key={product.id}
              className="relative overflow-hidden flex justify-center items-center flex-col w-full max-w-72 xl:w-52 h-66 gap-y-2 p-2 bg-white dark:bg-text-light border-[0.5px] border-text-light hover:border-primary rounded-xl text-text-light hover:text-text-light cursor-pointer shadow-md hover:[&_button]:border-text-light dark:hover:[&_button]:border-text-dark active:[&:not(:has(.wishlist:active))_svg:last-child]:-translate-y-1 active:[&_span:last-child]:text-gray-700 select-none hover:scale-101 transition-transform duration-150"
            >
              <span className="relative flex justify-center items-center text-text-light bg-[#9b98983c] rounded-md transition-transform duration-150 w-full h-[50%]">
                {percentageDiscount === 0 ? (
                  ''
                ) : (
                  <span className="absolute top-2 left-2 text-[10px] text-text-dark bg-primary px-1 py-0.5 rounded-sm font-saira">
                    -{percentageDiscount}%
                  </span>
                )}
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
              <div className="flex justify-start items-start flex-col w-full h-[50%] gap-y-1.25 mt-1">
                <span className="text-[13px] lg:text-[15px] w-full whitespace-nowrap font-narrow font-semibold dark:text-text-dark transition-transform duration-150">
                  {product.name.toUpperCase()}
                </span>
                <div className="flex justify-start items-center gap-2.5 w-full">
                  <p className="text-[16px] font-bold font-saira text-primary">
                    ${Math.floor(product.price)}
                  </p>
                  <p className="text-[14px] font-bold font-saira text-gray-500/90 dark:text-text-dark/50 line-through">
                    {percentageDiscount === 0 ? (
                      ''
                    ) : (
                      <span>
                        ${Math.floor(product.originalPrice)}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex justify-start items-start w-[80%]">
                  <div className="w-full bg-gray-100 dark:bg-text-dark/40 h-1.25 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentageSold}%` }}
                    ></div>
                  </div>
                </div>
                <p className="text-[11px] font-medium text-gray-500 dark:text-text-dark/50">
                  {percentageSold}% sold
                </p>
                <motion.button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    addToCart(product)
                  }}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.02 }}
                  className="w-full h-full cursor-pointer text-text-light dark:text-text-dark text-[12px] text-narrow uppercase font-semibold border-[0.5px] border-primary hover:border-none rounded-lg shadow-md transition-colors hover:bg-primary hover:text-text-dark"
                >
                  <span>{isInCart ? 'Added to Cart' : 'Add to cart'}</span>
                </motion.button>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}
