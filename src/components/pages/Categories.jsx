import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useFilter } from '../../hooks/useFilter'
import CategoryFilters from '../categories-components/CategoryFilters'
import CategoryCards from '../categories-components/CategoryCards'
import FeaturedCategories from '../home-components/FeaturedCategories'

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]

const DEFAULT_SORT = { desc: 'Sort by' }

export default function Categories() {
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
  const [priceRange, setPriceRange] = useState(4000)
  const [tempPrice, setTempPrice] = useState('4000')
  const [minDiscount, setMinDiscount] = useState(0)
  const [minRating, setMinRating] = useState(0)
  const [selectedBrand, setSelectedBrand] = useState('')

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const [activeMobileFilter, setActiveMobileFilter] = useState(null)

  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)
  const dropdownRef = useRef(null)
  const { slug } = useParams()
  const navigate = useNavigate()

  const category = useMemo(() => {
    return categoriesData.find((item) => item.slug === slug)
  }, [categoriesData, slug])

  const categoriesProducts = useMemo(() => {
    return productsData.filter((product) => product.category === slug)
  }, [productsData, slug])

  const [categoryFiltered, setCategoryQuery] = useFilter(
    categoriesProducts,
    (p) => p.categoryName || '',
  )

  const finalFilteredProducts = useMemo(() => {
    return categoriesProducts.filter((product) => {
      const discount = product.originalPrice
        ? Math.max(
            0,
            Math.round(100 - (product.price / product.originalPrice) * 100),
          )
        : 0

      const matchesBrand = selectedBrand
        ? product.brand === selectedBrand
        : true

      return (
        product.price <= priceRange &&
        discount >= minDiscount &&
        product.rating >= minRating &&
        matchesBrand
      )
    })
  }, [categoriesProducts, priceRange, minDiscount, minRating, selectedBrand])

  const sortedProducts = useMemo(() => {
    const data = [...finalFilteredProducts]
    if (selectedSort.desc === 'Sort A to Z')
      return data.sort((a, b) => a.name.localeCompare(b.name))
    if (selectedSort.desc === 'Sort Z to A')
      return data.sort((a, b) => b.name.localeCompare(a.name))
    return data
  }, [finalFilteredProducts, selectedSort])

  const sorting = [
    selectedSort,
    ...INITIAL_SORT.filter((c) => c.desc !== selectedSort.desc),
  ]
  const Icon = category && Icons[category.icon]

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
    isDesktop ? 'cat9' : '',
  ]

  const topCategories = categoriesData
    .filter((item) => topCategoryIds.includes(item.id))
    .map((e) => ({
      id: e.id,
      name: e.name.toUpperCase(),
      icon: e.icon,
      slug: e.slug,
    }))

  const activeFiltersCount = [
    selectedBrand,
    priceRange < 4000,
    minDiscount > 0,
    minRating > 0,
  ].filter(Boolean).length

  const clearAllFilters = () => {
    setCategoryQuery('')
    setSelectedBrand('')
    setPriceRange(4000)
    setTempPrice('4000')
    setMinDiscount(0)
    setMinRating(0)
    setActiveMobileFilter(null)
  }

  const availableBrands = useMemo(() => {
    const filteredByCat = productsData.filter((p) => p.category === slug)
    return [...new Set(filteredByCat.map((p) => p.brand))].filter(Boolean)
  }, [slug, productsData])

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
          <div className="text-gray-600 font-saira text-[13px] flex items-center gap-1">
            <Link
              to="/"
              className="hover:text-primary transition-colors -mt-px"
            >
              ZapBay
            </Link>
            {pathnames.map((value, index) => {
              const last = index === pathnames.length - 1
              let label = value.replace(/-/g, ' ')
              let to = `/${pathnames.slice(0, index + 1).join('/')}`
              if (value === 'category') {
                label = 'Featured Categories'
                to = '/featured-categories'
              }

              return (
                <React.Fragment key={to}>
                  <Icons.ChevronRight
                    size={12}
                    className="mt-0.5 text-gray-400"
                  />
                  {last ? (
                    <span className="font-semibold text-gray-500 capitalize">
                      {category ? category.name : label}
                    </span>
                  ) : (
                    <Link
                      to={to}
                      className="hover:text-primary transition-colors capitalize"
                    >
                      {label}
                    </Link>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>
        <div className="flex justify-between items-center mt-0.5 mb-1.5">
          <div className="flex justify-center items-center gap-2 pl-4">
            <div>
              {Icon && (
                <Icon className="hover:text-primary dark:text-text-dark" />
              )}
            </div>
            <span className="font-saira dark:text-text-dark font-semibold text-[20px]">
              {' '}
              {category ? category.name : slug.replace(/-/g, ' ')}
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
                className={`${isGrid ? 'p-0.5 bg-primary/10 dark:text-text-dark border-[0.5px] border-primary rounded-sm' : ' dark:text-text-dark/60'} `}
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
          <CategoryFilters
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            tempPrice={tempPrice}
            setTempPrice={setTempPrice}
            minRating={minRating}
            minDiscount={minDiscount}
            setMinDiscount={setMinDiscount}
            setMinRating={setMinRating}
            productsData={categoriesProducts}
          />
          <CategoryCards
            setCategoryQuery={setCategoryQuery}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            sortedProducts={sortedProducts}
            isGrid={isGrid}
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
            className="absolute top-46 right-26 w-36 bg-white dark:bg-text-light border border-gray-200 dark:border-text-dark/30 rounded-xl shadow-xl p-2 z-500"
          >
            {sorting.map((sort) => (
              <div
                key={sort.desc}
                onClick={() => {
                  setSelectedSort(sort)
                  setIsOpen(false)
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${selectedSort.desc === sort.desc ? 'bg-blue-50 text-primary font-medium' : 'text-gray-700 dark:text-text-dark/90 hover:bg-gray-100 hover:dark:text-gray-500'}`}
              >
                <span className="text-sm">{sort.desc}</span>
                {selectedSort.desc === sort.desc && <Icons.Check size={14} />}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="px-4 py-2 w-full lg:hidden flex flex-col gap-y-4 mb-2">
        <div className="flex justify-between items-center">
          <div className="text-gray-600 font-saira text-[12px] lg:text-[13px] flex items-center gap-1">
            <Link
              to="/"
              className="hover:text-primary transition-colors -mt-px"
            >
              ZapBay
            </Link>
            {pathnames.map((value, index) => {
              const last = index === pathnames.length - 1
              let label = value.replace(/-/g, ' ')
              let to = `/${pathnames.slice(0, index + 1).join('/')}`
              if (value === 'category') {
                label = 'Featured Categories'
                to = '/featured-categories'
              }

              return (
                <React.Fragment key={to}>
                  <Icons.ChevronRight
                    size={12}
                    className="mt-0.5 text-gray-400"
                  />
                  {last ? (
                    <span className="font-semibold text-gray-500 capitalize">
                      {category ? category.name : label}
                    </span>
                  ) : (
                    <Link
                      to={to}
                      className="hover:text-primary transition-colors capitalize"
                    >
                      {label}
                    </Link>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </div>
        <div className="flex justify-between items-center mt-0.5 lg:mb-1.5">
          <div className="flex justify-center items-center gap-2 pl-2 lg:pl-4">
            <div>
              {Icon && (
                <Icon className="hover:text-primary dark:text-text-dark" />
              )}
            </div>
            <span className="font-saira dark:text-text-dark font-semibold text-[20px]">
              {' '}
              {category ? category.name : slug.replace(/-/g, ' ')}
            </span>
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
                onClick={() => setActiveMobileFilter('brand')}
                className={`shrink-0 px-3 py-1.5 flex items-center gap-1 font-narrow rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  selectedBrand
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-transparent text-gray-700 border-gray-300'
                }`}
              >
                Brand{' '}
                {activeMobileFilter === 'brand' ? (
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
          <div className="hidden lg:block w-[22%] min-w-60"></div>
          <div className="w-full -mt-4 lg:w-[78%]">
            <CategoryCards
              setCategoryQuery={setCategoryQuery}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              sortedProducts={sortedProducts}
              isGrid={isGrid}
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
        </div>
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
            className="absolute lg:top-46 top-66 right-19 lg:right-26 w-36 bg-white dark:bg-text-light border border-gray-200 dark:border-text-dark/30 rounded-xl shadow-xl p-2 z-500"
          >
            {sorting.map((sort) => (
              <div
                key={sort.desc}
                onClick={() => {
                  setSelectedSort(sort)
                  setIsOpen(false)
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${selectedSort.desc === sort.desc ? 'bg-blue-50 text-primary font-medium' : 'text-gray-700 dark:text-text-dark/90 hover:bg-gray-100 hover:dark:text-gray-500'}`}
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
                        {selectedBrand && (
                          <div className="flex justify-between items-center gap-1.5 text-xs bg-gray-900 text-white font-narrow px-3 py-1.5 rounded-full ">
                            <span>Brand : {selectedBrand}</span>
                            <button
                              onClick={() => {
                                setSelectedBrand('')
                                setActiveMobileFilter(null)
                              }}
                            >
                              <Icons.X size={16} className="" />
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
                  {activeMobileFilter === 'brand' && (
                    <div className="-space-y-1 px-1">
                      {availableBrands.map((b) => {
                        const isSelected = selectedBrand === b
                        return (
                          <div
                            key={b}
                            onClick={() => {
                              setSelectedBrand(b)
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
                                {b}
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
