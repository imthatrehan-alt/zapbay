import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SellerCards({
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  setCategoryQuery,
  sortedProducts,
  isGrid,
  priceRange,
  setPriceRange,
  setTempPrice,
  minRating,
  setMinRating,
  wishlist,
  toggleWishlist,
  cart,
  addToCart,
}) {
  const [hoveredHeart, setHoveredHeart] = useState(null)
    const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <div className="flex w-full lg:w-[78%] flex-col gap-y-4 mt-1 overflow-y-auto h-screen no-scrollbar py-2 lg:p-2">
        {(selectedCategory ||
          selectedBrand ||
          priceRange < 4000 ||
          minRating > 0) && (
          <div className="hidden lg:flex items-center justify-start gap-2 flex-wrap mb-2">
            {selectedCategory && (
              <div className="flex items-center gap-1.5 px-3 py-1 font-narrow rounded-full border border-primary bg-primary/5 text-primary text-sm">
                <Icons.X
                  size={14}
                  className="cursor-pointer hover:scale-110"
                  onClick={() => {
                    setSelectedCategory('')
                    setCategoryQuery('')
                    setSelectedBrand('')
                  }}
                />
                <p>{selectedCategory}</p>
              </div>
            )}
            {selectedBrand && (
              <div className="flex items-center gap-1.5 px-3 py-1 font-narrow rounded-full border border-primary bg-primary/5 text-primary text-sm">
                <Icons.X
                  size={14}
                  className="cursor-pointer hover:scale-110"
                  onClick={() => setSelectedBrand('')}
                />
                <p>{selectedBrand}</p>
              </div>
            )}
            {priceRange < 4000 && (
              <div className="flex items-center gap-1.5 px-3 py-1 font-narrow rounded-full border border-primary bg-primary/5 text-primary text-sm">
                <Icons.X
                  size={14}
                  className="cursor-pointer hover:scale-110"
                  onClick={() => {
                    setPriceRange(4000)
                    setTempPrice('4000')
                  }}
                />
                <p>Under ${priceRange}</p>
              </div>
            )}
            {minRating > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 font-narrow rounded-full border border-primary bg-primary/5 text-primary text-sm">
                <Icons.X
                  size={14}
                  className="cursor-pointer hover:scale-110"
                  onClick={() => setMinRating(0)}
                />
                <p>{minRating} Stars & Up</p>
              </div>
            )}
          </div>
        )}

        {isGrid ? (
          <div className="grid grid-cols-2 sm1:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-2 lg:gap-5 content-start">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product) => {
                const isInCart = cart.some((item) => item.id === product.id)
                const isWishlisted = wishlist.some(
                  (item) => item.id === product.id,
                )
                const Icon = Icons[product.icon]
                const totalStock = 200
                const available = product.stockCount
                const sold = totalStock - available
                const percentageSold = Math.floor((sold / totalStock) * 100)
                const percentageDiscount = Math.round(
                  100 - (product.price / product.originalPrice) * 100,
                )

                return (
                  <Link
                    to={`/products/${product.name.replace(/\s+/g, '-')}`}
                    onClick={() => {
                      window.scrollTo(0, 0)
                    }}
                    key={product.id}
                    className="relative overflow-hidden flex justify-center items-center flex-col w-full max-w-72 xl:w-52 h-56 gap-y-2 p-2 bg-white dark:bg-text-light border-[0.5px] border-text-light hover:border-primary rounded-xl text-text-light hover:text-text-light cursor-pointer shadow-md hover:[&_button]:border-text-light dark:hover:[&_button]:border-text-dark active:[&:not(:has(.wishlist:active))_svg:nth-child(2)]:-translate-y-1 active:[&_span:nth-child(2)]:text-gray-700 select-none hover:scale-101 transition-transform duration-150"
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
                    <div className="flex justify-start items-start flex-col w-full h-[45%] lg:gap-y-1 mt-1">
                      <span
                        title={product.name}
                        className="text-[13px] lg:text-[15px] w-full whitespace-nowrap font-narrow font-semibold dark:text-text-dark transition-transform duration-150"
                      >
                        {product.name}
                      </span>
                      <p className="text-[14px] font-medium text-gray-500 dark:text-text-dark/50 lg:-mt-1 hover:underline">
                        {product.brand}
                      </p>
                      <p className="text-[19px] font-bold font-saira text-primary">
                        ${Math.floor(product.price)}
                      </p>
                      <div className="flex justify-start center items-center gap-1 lg:gap-1.5 w-full lg:-mt-2 ml-1">
                        <div className="flex items-center gap-1.5">
                          <Icons.Star
                            fill="#ff6b00"
                            size={isDesktop ? 14 : 11}
                            className="text-primary"
                          />
                          <p className="text-[10px] lg:text-sm font-medium text-gray-500 dark:text-text-dark/50">
                            <span className="text-gray-900 dark:text-text-dark">
                              {product.rating}
                            </span>{' '}
                            Rating
                          </p>
                        </div>
                        <div className="flex justify-center items-center gap-1 lg:gap-1.5">
                          <p className="text-[10px] lg:text-sm font-medium text-gray-200 dark:text-text-dark/40">/</p>
                          <p className="text-[10px] lg:text-[12px] lg:mt-1.5 font-medium text-gray-500 dark:text-text-dark/80">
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
              })
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                <div className="bg-gray-50 p-8 rounded-full mb-1">
                  <Icons.SearchX
                    size={80}
                    strokeWidth={1}
                    className="text-gray-300"
                  />
                </div>
                <p className="text-xl font-saira font-medium text-gray-500">
                  No products match your filters
                </p>
                <p className="text-sm font-narrow text-gray-400 mt-1">
                  Try adjusting your search or filters to find what you're
                  looking for.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('')
                    setCategoryQuery('')
                    setSelectedBrand('')
                    setPriceRange(4000)
                    setTempPrice('4000')
                    setMinRating(0)
                  }}
                  className="mt-6 px-4 py-2 bg-primary/10 text-primary rounded-full font-saira font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4 content-start">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((product) => {
                const isInCart = cart.some((item) => item.id === product.id)
                const isWishlisted = wishlist.some(
                  (item) => item.id === product.id,
                )
                const Icon = Icons[product.icon]
                const totalStock = 200
                const available = product.stockCount
                const sold = totalStock - available
                const percentageSold = Math.floor((sold / totalStock) * 100)
                const percentageDiscount = Math.round(
                  100 - (product.price / product.originalPrice) * 100,
                )

                return (
                  <Link
                    to={`/products/${product.name.replace(/\s+/g, '-')}`}
                    onClick={() => {
                      window.scrollTo(0, 0)
                    }}
                    key={product.id}
                    className="relative overflow-hidden flex flex-row w-full h-40 gap-4 p-3 bg-white dark:bg-text-light hover:border-[0.5px] hover:border-primary rounded-xl text-text-light cursor-pointer shadow-sm select-none transition-all duration-150 hover:scale-[1.005]"
                  >
                    <div className="relative shrink-0 w-33 lg:w-44 h-full dark:text-text-dark bg-[#9b98983c] rounded-lg flex items-center justify-center">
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
                      {Icon && <Icon size={56} />}
                    </div>
                    <div className="flex flex-1 flex-col justify-between lg:py-1">
                      <div className="flex justify-between items-start">
                        <div className="flex flex-col gap-1 lg:gap-1.5">
                          <span className="text-[15px] lg:text-[18px] w-full whitespace-nowrap font-narrow font-semibold text-gray-800 dark:text-text-dark lg:mt-2">
                            {product.name}
                          </span>
                          <p className="text-[14px] font-medium text-gray-500 dark:text-text-dark/50 -mt-1 hover:underline">
                            {product.brand}
                          </p>
                          <p className="text-[20px] font-bold font-saira text-primary">
                            ${Math.floor(product.price)}
                          </p>
                          <div className="flex items-center gap-2 -mt-1 lg:mt-0">
                            <div className="flex items-center gap-2">
                              <Icons.Star
                                fill="#ff6b00"
                            size={isDesktop ? 14 : 11}
                                className="text-primary"
                              />
                              <p className="text-[10px] lg:text-sm font-medium text-gray-500 dark:text-text-dark/40">
                                <span className="text-gray-900 dark:text-text-dark">
                                  {product.rating}
                                </span>{' '}
                                Rating
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <p className="text-[10px] lg:text-sm font-medium text-gray-200 dark:text-text-dark/40">
                                /
                              </p>
                              <p className="text-[10px] lg:text-sm font-medium text-gray-500 dark:text-text-dark/40">
                                <span className="text-gray-900 dark:text-text-dark">
                                  {product.reviewCount}
                                </span>{' '}
                                Reviews
                              </p>
                            </div>
                          </div>
                          <div className="lg:mt-21 lg:hidden block mt-1">
                          <motion.button
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              addToCart(product)
                            }}
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.02 }}
                            className="px-6 py-1.25 cursor-pointer bg-primary text-text-dark text-sm uppercase font-saira font-bold rounded-lg shadow-md hover:bg-primary/90 transition-all"
                          >
                            <span>{isInCart ? 'Added to Cart' : 'Add to cart'}</span>
                          </motion.button>
                        </div>
                        </div>
                        <div className="lg:mt-21 hidden lg:block">
                          <motion.button
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              addToCart(product)
                            }}
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.02 }}
                            className="px-8 py-2 cursor-pointer bg-primary text-text-dark text-sm uppercase font-mono font-bold rounded-lg shadow-md hover:bg-primary/90 transition-all"
                          >
                            <span>{isInCart ? 'Added to Cart' : 'Add to cart'}</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                <div className="bg-gray-50 p-8 rounded-full mb-1">
                  <Icons.SearchX
                    size={80}
                    strokeWidth={1}
                    className="text-gray-300"
                  />
                </div>
                <p className="text-xl font-saira font-medium text-gray-500">
                  No products match your filters
                </p>
                <p className="text-sm font-narrow text-gray-400 mt-1">
                  Try adjusting your search or filters to find what you're
                  looking for.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('')
                    setCategoryQuery('')
                    setSelectedBrand('')
                    setPriceRange(4000)
                    setTempPrice('4000')
                    setMinRating(0)
                  }}
                  className="mt-6 px-4 py-2 bg-primary/10 text-primary rounded-full font-saira font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
