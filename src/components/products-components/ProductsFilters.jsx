import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'

export default function ProductsFilters({
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  tempPrice,
  setTempPrice,
  minDiscount,
  setMinDiscount,
  minRating,
  setMinRating,
  categoriesData,
  productsData,
}) {
  const [isHovered2, setIsHovered2] = useState(false)

  const availableBrands = useMemo(() => {
    if (!selectedCategory) return []
    const filteredByCat = productsData.filter(
      (p) => p.categoryName === selectedCategory,
    )
    return [...new Set(filteredByCat.map((p) => p.brand))].filter(Boolean)
  }, [selectedCategory, productsData])

  const handlePriceKeyDown = (e) => {
    if (e.key === 'Enter') {
      const val = parseInt(tempPrice)
      if (!isNaN(val)) {
        setPriceRange(val > 4000 ? 4000 : val)
        e.target.blur()
      }
    }
  }

  return (
    <>
      <div className="flex flex-col justify-start items-start w-[22%] border-r border-r-gray-200 dark:border-r-text-dark/30 h-fit pr-4 pt-4 gap-y-6">
        <div className="flex items-center gap-2 text-gray-800 dark:text-text-dark">
          <div
            onMouseEnter={() => setIsHovered2(true)}
            onMouseLeave={() => setIsHovered2(false)}
          >
            <Icons.Filter
              size={17}
              fill={isHovered2 ? '#ff6b00' : 'none'}
              className="text-primary"
            />
          </div>
          <h1 className="font-narrow tracking-wider font-bold text-lg uppercase">
            Filters
          </h1>
        </div>
        <div className="w-full">
          <p className="font-saira font-semibold text-sm mb-3 text-gray-700 dark:text-text-dark/90 uppercase tracking-wider">
            By Category
          </p>
          <select
            value={selectedCategory}
            onChange={(e) => {
              const val = e.target.value
              setSelectedCategory(val)
              setCategoryQuery(val.toLowerCase())
              setSelectedBrand('')
            }}
            className="w-full p-2 border rounded-lg font-narrow dark:text-text-dark text-sm outline-none focus:border-primary cursor-pointer"
          >
            <option value="">All Categories</option>
            {categoriesData.map((cat) => (
              <option className='dark:text-text-light' key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="w-full">
          <p className="font-saira font-semibold text-sm mb-3 text-gray-700 dark:text-text-dark/90 uppercase tracking-wider">
            By Brand
          </p>
          <select
            value={selectedBrand}
            disabled={!selectedCategory}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className={`w-full p-2 border rounded-lg font-narrow text-sm dark:text-text-dark outline-none focus:border-primary cursor-pointer ${!selectedCategory ? 'bg-gray-50 dark:bg-text-light/40 cursor-not-allowed opacity-60' : ''}`}
          >
            {!selectedCategory ? (
              <option>Select a category to filter brands</option>
            ) : (
              <>
                <option value="">All Brands</option>
                {availableBrands.map((brand, index) => (
                  <option className=' dark:text-text-light' key={index} value={brand}>
                    {brand}
                  </option>
                ))}
              </>
            )}
          </select>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <p className="font-saira font-semibold text-sm text-gray-700 dark:text-text-dark/90 uppercase tracking-wider">
              Price
            </p>
            <div className="flex items-center text-xs font-bold text-primary">
              <span>$0 - $</span>
              <input
                type="text"
                value={tempPrice}
                onChange={(e) => setTempPrice(e.target.value)}
                onKeyDown={handlePriceKeyDown}
                className="w-10 bg-transparent outline-none border-none p-0 text-primary font-bold focus:ring-0"
              />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="4000"
            step="50"
            value={priceRange}
            onChange={(e) => {
              setPriceRange(Number(e.target.value))
              setTempPrice(e.target.value)
            }}
            className="w-full h-1.5 bg-gray-200 dark:bg-text-dark/40 rounded-lg appearance-none cursor-grab accent-primary"
          />
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center mb-2">
            <p className="font-saira font-semibold text-sm text-gray-700 dark:text-text-dark/90 uppercase tracking-wider">
              Min Discount
            </p>
            <span className="text-xs font-bold text-primary">
              {minDiscount}% +
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={minDiscount}
            onChange={(e) => setMinDiscount(Number(e.target.value))}
            className="w-full h-1.5 bg-gray-200 dark:bg-text-dark/40 rounded-lg appearance-none cursor-grab accent-primary"
          />
        </div>
        <div className="w-full">
          <p className="font-saira font-semibold text-sm mb-3 text-gray-700 dark:text-text-dark/90 uppercase tracking-wider">
            Customer Reviews
          </p>
          <div className="flex flex-col gap-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <label
                key={star}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === star}
                  onChange={() => setMinRating(star)}
                  className="w-4 h-4 bg-white dark:bg-text-light accent-primary border border-gray-300 checked:bg-white checked:border-white"
                />
                <div className="flex items-center gap-1">
                  {[...Array(star)].map((_, i) => (
                    <Icons.Star
                      key={i}
                      size={14}
                      fill="#ff6b00"
                      className="text-primary"
                    />
                  ))}
                  <span className="text-xs text-gray-500 dark:text-text-dark/50 group-hover:text-primary">
                    & Up
                  </span>
                </div>
              </label>
            ))}
            <button
              onClick={() => setMinRating(0)}
              className="text-[10px] text-start text-gray-400 dark:text-text-dark/40 underline hover:text-primary"
            >
              Clear Rating
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
