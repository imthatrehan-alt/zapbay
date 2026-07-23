import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router-dom'
import { useFilter } from '../../hooks/useFilter'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import ProductsCards from '../products-components/ProductsCards'
import ProductsFilters from '../products-components/ProductsFilters'
import FeaturedCategories from '../home-components/FeaturedCategories'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]

const DEFAULT_SORT = { desc: 'Sort by' }

export default function products() {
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
  const [isGrid, setIsGrid] = useState(true)

  const [priceRange, setPriceRange] = useState(4000)
  const [tempPrice, setTempPrice] = useState('4000')
  const [minDiscount, setMinDiscount] = useState(0)
  const [minRating, setMinRating] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')

  const [currentPage, setCurrentPage] = useLocalStorage('currentPage', 1)
  const productsPerPage = 30

  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)
  const searchMessage = location.state?.searchMessage
  const navigate = useNavigate()
  const dropdownRef = useRef(null)
  const isFirstRender = useRef(true)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const discount = product.originalPrice
        ? Math.max(
            0,
            Math.round(100 - (product.price / product.originalPrice) * 100),
          )
        : 0

      const matchesCategory = selectedCategory
        ? product.categoryName === selectedCategory
        : true
      const matchesBrand = selectedBrand
        ? product.brand === selectedBrand
        : true
      const matchesPrice = product.price <= priceRange
      const matchesDiscount = discount >= minDiscount
      const matchesRating = product.rating >= minRating

      return (
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesDiscount &&
        matchesRating
      )
    })
  }, [
    productsData,
    selectedCategory,
    selectedBrand,
    priceRange,
    minDiscount,
    minRating,
  ])

  const sortedProducts = useMemo(() => {
    const data = [...filteredProducts]
    if (selectedSort.desc === 'Sort A to Z')
      return data.sort((a, b) => a.name.localeCompare(b.name))
    if (selectedSort.desc === 'Sort Z to A')
      return data.sort((a, b) => b.name.localeCompare(a.name))
    return data
  }, [filteredProducts, selectedSort])

  const sorting = [
    selectedSort,
    ...INITIAL_SORT.filter((c) => c.desc !== selectedSort.desc),
  ]
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage)
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentItems = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  )

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setCurrentPage(1)
  }, [selectedCategory, selectedBrand, priceRange, minDiscount, minRating])

  const categoryCounts = productsData.reduce((acc, product) => {
    const slug = product.category
    acc[slug] = (acc[slug] || 0) + 1
    return acc
  }, {})

  const topCategoryIds = [
    'cat1',
    'cat2',
    'cat3',
    'cat4',
    'cat5',
    'cat7',
    'cat9',
  ]
  const topCategories = categoriesData.filter((item) =>
    topCategoryIds.includes(item.id),
  )

  return (
    <>
      <div className="px-6 py-2 w-full hidden lg:flex flex-col gap-y-4 mb-8">
        {searchMessage && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-xl text-[16px] font-narrow tracking-tight mt-2">
            {searchMessage}
          </div>
        )}
        <div className="flex justify-between items-center">
          <div className="text-gray-600 font-saira text-[13px] flex items-center gap-1">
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
        <div className="flex justify-between items-center mt-0.5 mb-1.5">
          <div className="flex justify-center items-center gap-2 pl-4">
            <Icons.Package
              className="text-primary hover:rotate-270"
              size={24}
            />
            <span className="font-saira dark:text-text-dark font-semibold text-[22px] uppercase tracking-tight">
              All Products
            </span>
            <span className="text-gray-400 text-sm font-narrow mt-1">
              ({sortedProducts.length} items)
            </span>
          </div>
          <div className="flex justify-center items-center gap-4 pr-4">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="relative flex justify-center dark:text-text-dark items-center cursor-pointer gap-2 hover:[&_svg]:text-primary"
            >
              <Icons.ArrowUpDown size={17} strokeWidth={2} />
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
                className={`${isGrid ? 'p-0.5 bg-primary/10 border-[0.5px] dark:text-text-dark border-primary rounded-sm' : ' dark:text-text-dark/60'} `}
              >
                <Icons.Grid3x3 size={16} />
              </div>
              <div
                onClick={() => setIsGrid(false)}
                className={`${isGrid ? ' dark:text-text-dark/60' : 'p-0.5 dark:text-text-dark bg-primary/10 border-[0.5px] border-primary rounded-sm'}`}
              >
                <Icons.List size={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-center w-full gap-4">
          <ProductsFilters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            tempPrice={tempPrice}
            setTempPrice={setTempPrice}
            minDiscount={minDiscount}
            setMinDiscount={setMinDiscount}
            minRating={minRating}
            setMinRating={setMinRating}
            categoriesData={categoriesData}
            productsData={productsData}
          />
          <ProductsCards
            sortedProducts={currentItems}
            isGrid={isGrid}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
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
              <div className="flex justify-end items-center gap-2 py-6 mr-5">
                <button
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((p) => p - 1)
                    window.scrollTo(0, 0)
                  }}
                  className="p-1 rounded-full border border-gray-200 dark:text-text-dark disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
                >
                  <Icons.ChevronLeft size={16} />
                </button>

                {paginationGroup.map((page, index) => {
                  if (page === '...') {
                    return (
                      <span
                        key={`ellipsis-${index}`}
                        className="w-8 text-center text-gray-500 dark:text-text-dark font-narrow"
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
                          ? 'bg-primary text-white dark:text-text-light shadow-sm shadow-primary/30 scale-120'
                          : 'bg-white dark:bg-text-light border border-gray-200 text-gray-600 dark:text-text-dark hover:border-primary'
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
                  className="p-1 rounded-full border border-gray-200 dark:text-text-dark disabled:opacity-30 hover:bg-gray-50 cursor-pointer"
                >
                  <Icons.ChevronRight size={16} />
                </button>
              </div>
            )
          })()}

        <div className="mt-4">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-2">
              <Icons.Boxes
                strokeWidth={1}
                className="text-primary hover:rotate-180"
              />
              <span className="font-saira dark:text-text-dark font-semibold text-[20px]">
                Featured categories
              </span>
            </div>
            <div
              onClick={() => navigate('/featured-categories')}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[16px] hover:underline select-none">
                View all
              </span>
              <Icons.MoveRight className=" " />
            </div>
          </div>
          <FeaturedCategories
            topCategories={topCategories}
            categoryCounts={categoryCounts}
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
    </>
  )
}
