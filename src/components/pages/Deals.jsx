import React, { useEffect, useRef, useState, useMemo } from 'react'
import { Link, useLocation, useOutletContext } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useFilter } from '../../hooks/useFilter'
import DealCards from '../deals-components/DealCards'
import DealFilters from '../deals-components/DealFilters'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]

const DEFAULT_SORT = { desc: 'Sort by' }

const TimerUnit = ({ value }) => {
  const padded = String(value).padStart(2, '0')
  const digits = padded.split('')
  return (
    <div className="relative overflow-hidden flex items-center justify-center tracking-tighter w-4 lg:w-6 h-4 lg:h-6 bg-primary text-text-dark rounded-sm">
      <div className="flex p-0.5 lg:p-0.75 w-full h-full">
        {digits.map((digit, index) => (
          <div
            key={index}
            className="flex-1 h-full flex items-center justify-center relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={`${index}-${digit}`}
                initial={{ y: -15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 15, opacity: 0 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute font-mono tracking-tighter text-[9px] lg:text-sm font-bold"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Deals() {
  const {
    categoriesData,
    productsData,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
  } = useOutletContext()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedSort, setSelectedSort] = useState(DEFAULT_SORT)
  const [isHovered, setIsHovered] = useState(false)
  const [isGrid, setIsGrid] = useState(true)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const [priceRange, setPriceRange] = useState(4000)
  const [tempPrice, setTempPrice] = useState('4000')
  const [minDiscount, setMinDiscount] = useState(0)
  const [minRating, setMinRating] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('')

  const [activeMobileFilter, setActiveMobileFilter] = useState(null)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)
  const dropdownRef = useRef(null)

  const [currentPage, setCurrentPage] = useLocalStorage('currentPage', 1)
  const productsPerPage = 30

  const discountedProducts = useMemo(() => {
    return productsData.filter((item) => item.originalPrice !== null)
  }, [productsData])

  const [categoryFiltered, setCategoryQuery] = useFilter(
    discountedProducts,
    (p) => p.categoryName || '',
  )

  const finalFilteredProducts = useMemo(() => {
    return categoryFiltered.filter((product) => {
      const discount = Math.round(
        100 - (product.price / product.originalPrice) * 100,
      )
      return (
        product.price <= priceRange &&
        discount >= minDiscount &&
        product.rating >= minRating
      )
    })
  }, [categoryFiltered, priceRange, minDiscount, minRating])

  const sortedProducts = useMemo(() => {
    const data = [...finalFilteredProducts]
    if (selectedSort.desc === 'Sort A to Z')
      return data.sort((a, b) => a.name.localeCompare(b.name))
    if (selectedSort.desc === 'Sort Z to A')
      return data.sort((a, b) => b.name.localeCompare(a.name))
    return data
  }, [finalFilteredProducts, selectedSort])

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      const difference = endOfMonth.getTime() - now.getTime()
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }
    const interval = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  const sorting = [
    selectedSort,
    ...INITIAL_SORT.filter((c) => c.desc !== selectedSort.desc),
  ]

  const padNumber = (num) => String(num).padStart(2, '0')

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage)
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentItems = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  )

  const activeFiltersCount = [
    selectedCategory,
    priceRange < 4000,
    minDiscount > 0,
    minRating > 0,
  ].filter(Boolean).length

  const clearAllFilters = () => {
    setSelectedCategory('')
    setCategoryQuery('')
    setPriceRange(4000)
    setTempPrice('4000')
    setMinDiscount(0)
    setMinRating(0)
    setActiveMobileFilter(null)
  }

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
      <div className="px-6 py-2 w-full hidden lg:flex flex-col gap-y-4 mb-8">
        <div className="flex justify-between items-center">
          <div className="text-gray-600 dark:text-text-dark/50 font-saira text-[13px] flex items-center gap-1">
            <Link
              to="/"
              className="hover:text-primary transition-colors -mt-px"
            >
              ZapBay
            </Link>
            {pathnames.map((value, index) => (
              <React.Fragment key={index}>
                <Icons.ChevronRight
                  size={12}
                  className="mt-0.5 text-gray-400"
                />
                <span className="font-semibold text-gray-500 dark:text-text-dark/70 capitalize">
                  {value.replace(/-/g, ' ')}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center mt-0.5 mb-1.5">
          <div className="flex justify-center items-center gap-2 pl-4">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Icons.Flame
                strokeWidth={1}
                fill={isHovered ? '#ff6b00' : 'none'}
                className="text-primary"
              />
            </div>
            <span className="font-saira font-semibold dark:text-text-dark text-[20px]">
              Flash deals
            </span>
            <div className="text-primary font-narrow flex justify-center items-center gap-1.5 mt-[1.25px] ml-1">
              <span className="text-gray-600 dark:text-text-dark/40 text-sm">
                Ends in:
              </span>
              <TimerUnit value={padNumber(timeLeft.days)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.hours)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.minutes)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.seconds)} />
            </div>
          </div>
          <div className="flex justify-center items-center gap-4 pr-4">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="relative flex justify-center items-center cursor-pointer gap-2 dark:text-text-dark hover:[&_svg]:text-primary"
            >
              {selectedSort.desc === 'Sort by' && (
                <Icons.ArrowUpDown
                  size={isDesktop ? 17 : 16}
                  strokeWidth={isDesktop ? 2 : 1.5}
                  className=" "
                />
              )}
              {selectedSort.desc === 'Sort A to Z' && (
                <Icons.ArrowUpAZ
                  size={isDesktop ? 17 : 16}
                  strokeWidth={isDesktop ? 2 : 1.5}
                  className=" "
                />
              )}
              {selectedSort.desc === 'Sort Z to A' && (
                <Icons.ArrowDownZA
                  size={isDesktop ? 17 : 16}
                  strokeWidth={isDesktop ? 2 : 1.5}
                  className=" "
                />
              )}
              <span className="font-saira font-semibold text-[16px] text-primary hover:underline select-none">
                &nbsp;{selectedSort.desc}&nbsp;
              </span>
              {isOpen ? (
                <Icons.ChevronUp size={18} />
              ) : (
                <Icons.ChevronDown size={18} />
              )}
            </div>
            <div
              onClick={() => setIsGrid(!isGrid)}
              className="flex justify-center items-center p-0.75 gap-1.5 border-[0.5px] border-primary rounded-md cursor-pointer"
            >
              <div
                onClick={() => setIsGrid(true)}
                className={`${isGrid ? 'p-0.5 bg-primary/10 dark:text-text-dark border-[0.5px] border-primary rounded-sm' : ' dark:text-text-dark/60'} `}
              >
                <Icons.Grid3x3 size={16} />
              </div>
              <div
                onClick={() => setIsGrid(false)}
                className={`${isGrid ? ' dark:text-text-dark/60' : 'p-0.5 bg-primary/10 dark:text-text-dark border-[0.5px] border-primary rounded-sm'}`}
              >
                <Icons.List size={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-center w-full gap-4">
          <DealFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setCategoryQuery={setCategoryQuery}
            sortedProducts={sortedProducts}
            categoriesData={categoriesData}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            tempPrice={tempPrice}
            setTempPrice={setTempPrice}
            minDiscount={minDiscount}
            setMinDiscount={setMinDiscount}
            minRating={minRating}
            setMinRating={setMinRating}
          />
          <DealCards
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            setCategoryQuery={setCategoryQuery}
            sortedProducts={sortedProducts}
            isGrid={isGrid}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            tempPrice={tempPrice}
            setTempPrice={setTempPrice}
            minDiscount={minDiscount}
            setMinDiscount={setMinDiscount}
            minRating={minRating}
            setMinRating={setMinRating}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            cart={cart}
            addToCart={addToCart}
          />
        </div>
        {isOpen && (
          <div
            ref={dropdownRef}
            className="absolute top-46 right-26 w-36 bg-white border border-gray-200 rounded-xl shadow-xl p-2 z-500"
          >
            {sorting.map((sort) => (
              <div
                key={sort.desc}
                onClick={() => {
                  setSelectedSort(sort)
                  setIsOpen(false)
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${selectedSort.desc === sort.desc ? 'bg-blue-50 text-primary font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <span className="text-sm">{sort.desc}</span>
                {selectedSort.desc === sort.desc && <Icons.Check size={14} />}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="px-4 lg:px-6 py-2 w-full lg:hidden flex flex-col gap-y-4 mb-8">
        <div className="flex justify-between items-center">
          <div className="text-gray-600 font-saira text-[12px] lg:text-[13px] flex items-center gap-1">
            <Link
              to="/"
              className="hover:text-primary transition-colors -mt-px"
            >
              ZapBay
            </Link>
            {pathnames.map((value, index) => (
              <React.Fragment key={index}>
                <Icons.ChevronRight
                  size={12}
                  className="mt-0.5 text-gray-400"
                />
                <span className="font-semibold text-gray-500 capitalize">
                  {value.replace(/-/g, ' ')}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center mt-0.5 mb-0 lg:mb-1.5">
          <div className="flex justify-center items-center gap-2 pl-0 lg:pl-4">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Icons.Flame
                strokeWidth={2}
                fill={isHovered ? '#ff6b00' : 'none'}
                className="text-primary"
              />
            </div>
            <span className="font-saira font-semibold dark:text-text-dark text-[22px] lg:text-[20px]">
              Flash deals
            </span>
            <div className="text-primary font-narrow flex justify-center items-center gap-0.75 lg:gap-1.5 mt-[1.25px] ml-1">
              <span className="text-gray-600 text-[11px] lg:text-[16px] dark:text-text-dark/80">
                Ends in:
              </span>
              <TimerUnit value={padNumber(timeLeft.days)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.hours)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.minutes)} />
              <span className="text-gray-600">:</span>
              <TimerUnit value={padNumber(timeLeft.seconds)} />
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-center w-full gap-4">
          <div className="flex flex-col w-full lg:hidden gap-3 mb-2">
            <div className="flex overflow-x-auto no-scrollbar gap-1.5 px- pb-2 border-b border-gray-100 dark:border-gray-700">
              {activeFiltersCount > 0 && (
                <div className="px-2 border-r border-gray-600">
                  <button
                    onClick={() => setActiveMobileFilter('applied')}
                    className="flex items-center gap-1.5 font-narrow bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap transition-colors"
                  >
                    {activeFiltersCount} filter
                    {activeFiltersCount > 1 ? 's' : ''} applied{' '}
                    {activeMobileFilter === 'applied' ? (
                      <Icons.ChevronUp size={18} />
                    ) : (
                      <Icons.ChevronDown size={18} />
                    )}
                  </button>
                </div>
              )}

              <button
                onClick={() => setActiveMobileFilter('category')}
                className={`shrink-0 px-3 py-1.5 flex items-center gap-1 font-narrow rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  selectedCategory
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-gray-300'
                }`}
              >
                Category{' '}
                {activeMobileFilter === 'category' ? (
                  <Icons.ChevronUp size={18} />
                ) : (
                  <Icons.ChevronDown size={18} />
                )}
              </button>

              <button
                onClick={() => setActiveMobileFilter('price')}
                className={`shrink-0 px-3 py-1.5 flex items-center gap-1 font-narrow rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  priceRange < 4000
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-gray-300'
                }`}
              >
                Price{' '}
                {activeMobileFilter === 'price' ? (
                  <Icons.ChevronUp size={18} />
                ) : (
                  <Icons.ChevronDown size={18} />
                )}
              </button>

              <button
                onClick={() => setActiveMobileFilter('discount')}
                className={`shrink-0 px-3 py-1.5 flex items-center gap-1 font-narrow rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  minDiscount > 0
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-gray-300'
                }`}
              >
                Discount{' '}
                {activeMobileFilter === 'discount' ? (
                  <Icons.ChevronUp size={18} />
                ) : (
                  <Icons.ChevronDown size={18} />
                )}
              </button>

              <button
                onClick={() => setActiveMobileFilter('rating')}
                className={`shrink-0 px-3 py-1.5 flex items-center gap-1 font-narrow rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  minRating > 0
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-gray-300'
                }`}
              >
                Rating{' '}
                {activeMobileFilter === 'rating' ? (
                  <Icons.ChevronUp size={18} />
                ) : (
                  <Icons.ChevronDown size={18} />
                )}
              </button>
            </div>
            <div className="flex justify-between items-center px-2 py-0">
              <div className="text-sm text-gray-500 dark:text-text-dark/60 font-narrow">
                ({sortedProducts.length}) results
              </div>
              <div className="flex justify-center dark:text-text-dark items-center gap-4">
                <div
                  onClick={() => setIsOpen(!isOpen)}
                  className="relative flex justify-center items-center cursor-pointer gap-1 hover:[&_svg]:text-primary"
                >
                  {selectedSort.desc === 'Sort by' && (
                    <Icons.ArrowUpDown
                      size={isDesktop ? 17 : 16}
                      strokeWidth={isDesktop ? 2 : 1.5}
                      className=" "
                    />
                  )}
                  {selectedSort.desc === 'Sort A to Z' && (
                    <Icons.ArrowUpAZ
                      size={isDesktop ? 17 : 16}
                      strokeWidth={isDesktop ? 2 : 1.5}
                      className=" "
                    />
                  )}
                  {selectedSort.desc === 'Sort Z to A' && (
                    <Icons.ArrowDownZA
                      size={isDesktop ? 17 : 16}
                      strokeWidth={isDesktop ? 2 : 1.5}
                      className=" "
                    />
                  )}
                  <span className="font-saira font-semibold text-[14px] text-primary hover:underline select-none">
                    &nbsp;{selectedSort.desc}&nbsp;
                  </span>
                  {isOpen ? (
                    <Icons.ChevronUp size={16} />
                  ) : (
                    <Icons.ChevronDown size={16} />
                  )}
                </div>
                <div
                  onClick={() => setIsGrid(!isGrid)}
                  className="flex justify-center items-center p-0.75 gap-1.5 border-[0.5px] border-primary rounded-md cursor-pointer"
                >
                  <div
                    onClick={() => setIsGrid(true)}
                    className={`${isGrid ? 'p-0.5 bg-primary/10 border-[0.5px] border-primary dark:text-text-dark rounded-sm' : ' dark:text-text-dark/60'} `}
                  >
                    <Icons.Grid3x3 size={14} />
                  </div>
                  <div
                    onClick={() => setIsGrid(false)}
                    className={`${isGrid ? ' dark:text-text-dark/60' : 'p-0.5 dark:text-text-dark bg-primary/10 border-[0.5px] border-primary rounded-sm'}`}
                  >
                    <Icons.List size={14} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block w-[22%] min-w-60">
            <DealFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              setCategoryQuery={setCategoryQuery}
              sortedProducts={sortedProducts}
              categoriesData={categoriesData}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              tempPrice={tempPrice}
              setTempPrice={setTempPrice}
              minDiscount={minDiscount}
              setMinDiscount={setMinDiscount}
              minRating={minRating}
              setMinRating={setMinRating}
            />
          </div>
          <div className="w-full -mt-4 lg:w-[78%]">
            <DealCards
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              setCategoryQuery={setCategoryQuery}
              sortedProducts={currentItems}
              isGrid={isGrid}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              tempPrice={tempPrice}
              setTempPrice={setTempPrice}
              minDiscount={minDiscount}
              setMinDiscount={setMinDiscount}
              minRating={minRating}
              setMinRating={setMinRating}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              cart={cart}
              addToCart={addToCart}
            />
          </div>

          {totalPages > 1 &&
            (() => {
              const getPaginationGroup = () => {
                const pages = []
                const total = totalPages
                const current = currentPage
                if (total <= 7) {
                  for (let i = 1; i <= total; i++) pages.push(i)
                  return pages
                }
                pages.push(1)
                if (current > 3) pages.push('...')
                let startPage = Math.max(2, current - 1)
                let endPage = Math.min(total - 1, current + 1)
                if (current <= 3) {
                  startPage = 2
                  endPage = 4
                } else if (current >= total - 2) {
                  startPage = total - 3
                  endPage = total - 1
                }
                for (let i = startPage; i <= endPage; i++) {
                  pages.push(i)
                }
                if (current < total - 2) pages.push('...')
                pages.push(total)
                return pages
              }

              const paginationGroup = getPaginationGroup()

              return (
                <div className="flex justify-center items-center gap-2">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((p) => p - 1)
                      window.scrollTo(0, 0)
                    }}
                    className="p-1 rounded-full border border-gray-200 disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
                  >
                    <Icons.ChevronLeft size={16} />
                  </button>
                  {paginationGroup.map((page, index) => {
                    if (page === '...') {
                      return (
                        <span
                          key={`ellipsis-${index}`}
                          className="w-8 text-center text-gray-500 font-narrow"
                        >
                          ...
                        </span>
                      )
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => {
                          setCurrentPage(page)
                          window.scrollTo(0, 0)
                        }}
                        className={`w-8 h-8 rounded-full font-narrow font-bold transition-all hover:scale-115 cursor-pointer ${
                          currentPage === page
                            ? 'bg-primary text-white shadow-sm shadow-primary/30 scale-120'
                            : 'bg-white border border-gray-200 text-gray-600 hover:border-primary'
                        }`}
                      >
                        {page}
                      </button>
                    )
                  })}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => {
                      setCurrentPage((p) => p + 1)
                      window.scrollTo(0, 0)
                    }}
                    className="p-1 rounded-full border border-gray-200 disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
                  >
                    <Icons.ChevronRight size={16} />
                  </button>
                </div>
              )
            })()}
        </div>
        {isOpen && (
          <div
            ref={dropdownRef}
            className="absolute top-46 right-26 w-36 bg-white border border-gray-200 rounded-xl shadow-xl p-2 z-500"
          >
            {sorting.map((sort) => (
              <div
                key={sort.desc}
                onClick={() => {
                  setSelectedSort(sort)
                  setIsOpen(false)
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${selectedSort.desc === sort.desc ? 'bg-blue-50 text-primary font-medium' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <span className="text-sm">{sort.desc}</span>
                {selectedSort.desc === sort.desc && <Icons.Check size={14} />}
              </div>
            ))}
          </div>
        )}

        <AnimatePresence>
          <div className="w-full flex justify-center items-center mx-auto">
            {activeMobileFilter && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="fixed bottom-15 left-0 -translate-kx-2 right-0 bg-white dark:bg-text-light rounded-2xl z-1001 p-4 w-[94%] items-center origin-center shadow-sm mx-auto max-h-[55vh] overflow-y-auto"
              >
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-3" />
                <div
                  className="absolute inset-0 bg-white backdrop-blur-sm -z-10"
                  onClick={() => setActiveMobileFilter(null)}
                ></div>

                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-0">
                    <h2 className="text-xl font-saira font-extrabold text-primary capitalize">
                      {activeMobileFilter === 'applied'
                        ? 'Applied filters'
                        : activeMobileFilter}
                    </h2>
                    <button
                      onClick={() => setActiveMobileFilter(null)}
                      className="p-1 bg-gray-50 rounded-full transition-colors"
                    >
                      <Icons.X size={24} />
                    </button>
                  </div>
                  {activeMobileFilter === 'applied' && (
                    <div>
                      <div className="flex justify-center items-start flex-wrap gap-4 mt-4">
                        {selectedCategory && (
                          <div className="flex justify-between items-center gap-1.5 text-xs bg-gray-900 text-white border-gray-900 font-narrow px-3 py-1.5 rounded-full">
                            <span>Category : {selectedCategory}</span>
                            <button
                              onClick={() => {
                                setSelectedCategory('')
                                setCategoryQuery('')
                                setActiveMobileFilter(null)
                              }}
                            >
                              <Icons.X size={16} />
                            </button>
                          </div>
                        )}
                        {priceRange < 4000 && (
                          <div className="flex justify-between items-center gap-1.5 text-xs bg-gray-900 text-white font-narrow px-3 py-1.5 rounded-full">
                            <span>Price : Under ${priceRange}</span>
                            <button
                              onClick={() => {
                                setPriceRange(4000)
                                setTempPrice('4000')
                                setActiveMobileFilter(null)
                              }}
                            >
                              <Icons.X size={16} className="" />
                            </button>
                          </div>
                        )}
                        {minDiscount > 0 && (
                          <div className="flex justify-between items-center gap-1.5 text-xs bg-gray-900 text-white font-narrow px-3 py-1.5 rounded-full ">
                            <span>Discount : {minDiscount}%+ off</span>
                            <button
                              onClick={() => {
                                setMinDiscount(0)
                                setActiveMobileFilter(null)
                              }}
                            >
                              <Icons.X size={16} className="" />
                            </button>
                          </div>
                        )}
                        {minRating > 0 && (
                          <div className="flex justify-between items-center gap-1.5 text-xs bg-gray-900 text-white font-narrow px-3 py-1.5 rounded-full">
                            <span>Rating : {minRating} Stars & Up</span>
                            <button
                              onClick={() => {
                                setMinRating(0)
                                setActiveMobileFilter(null)
                              }}
                            >
                              <Icons.X size={16} className="" />
                            </button>
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="border-t border-gray-700 mt-4">
                          <button
                            onClick={clearAllFilters}
                            className="text-start text-primary pl-3 mt-4 border-none font-narrow font-bold rounded-xl"
                          >
                            Clear All
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeMobileFilter === 'category' && (
                    <div className="-space-y-1 px-1">
                      {categoriesData.map((cat) => {
                        const isSelected = selectedCategory === cat.name
                        return (
                          <div
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategory(cat.name)
                              setCategoryQuery(cat.slug)
                              setActiveMobileFilter(null)
                            }}
                            className={`px-3 py-2.25 rounded-xl cursor-pointer flex items-center justify-between transition-colors border ${
                              isSelected
                                ? 'border-primary bg-primary/5'
                                : 'border-transparent hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                                  isSelected
                                    ? 'border-gray-200 bg-transparent'
                                    : 'border-gray-300 bg-transparent'
                                }`}
                              >
                                {isSelected && (
                                  <div className="w-3 h-3 bg-primary rounded-full" />
                                )}
                              </div>
                              <span
                                className={`font-narrow ${
                                  isSelected ? 'text-primary' : 'text-gray-800'
                                }`}
                              >
                                {cat.name}
                              </span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                  {activeMobileFilter === 'price' && (
                    <div className="w-full px-3 mt-4 mb-2">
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
                  )}
                  {activeMobileFilter === 'discount' && (
                    <div className="w-full px-3 mt-4 mb-2">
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
                        onClick={(e) => {
                          setMinDiscount(Number(e.target.value))
                          setActiveMobileFilter(null)
                        }}
                        onChange={(e) => {
                          setMinDiscount(Number(e.target.value))
                          setActiveMobileFilter(null)
                        }}
                        className="w-full h-1.5 bg-gray-200 dark:bg-text-dark/40 rounded-lg appearance-none cursor-grab accent-primary"
                      />
                    </div>
                  )}
                  {activeMobileFilter === 'rating' && (
                    <div className="w-full px-3 mt-4 mb-2 space-y-3">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <label
                          key={star}
                          onClick={() => {
                            setMinRating(star)
                            setActiveMobileFilter(null)
                          }}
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
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </AnimatePresence>
      </div>
    </>
  )
}
