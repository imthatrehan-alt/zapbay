import { Boxes, MoveRight } from 'lucide-react'
import * as Icons from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useOutletContext } from 'react-router-dom'
import FeaturedCards from '../featured-components/FeaturedCards'

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]

const DEFAULT_SORT = { desc: 'Sort by' }

export default function Featured() {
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
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)
  const dropdownRef = useRef(null)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const categories = categoriesData.map((e) => ({
    id: e.id,
    name: e.name.toUpperCase(),
    icon: e.icon,
    slug: e.slug,
  }))

  const products = productsData.map((e) => {
    const productId = e.id
    const productCategory = e.category
    return [productId, productCategory]
  })

  const categoryCounts = productsData.reduce((acc, product) => {
    const slug = product.category
    acc[slug] = (acc[slug] || 0) + 1
    return acc
  }, {})

  const sorting = [
    selectedSort,
    ...INITIAL_SORT.filter((c) => c.desc !== selectedSort.desc),
  ]

  const sortedCategories = [...categories].sort((a, b) => {
    if (selectedSort.desc === 'Sort A to Z') {
      return a.name.localeCompare(b.name)
    }
    if (selectedSort.desc === 'Sort Z to A') {
      return b.name.localeCompare(a.name)
    }
    return 0
  })

  return (
    <>
      <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-8">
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
        <div className="flex justify-between items-center lg:mt-1">
          <div className="flex justify-center items-center gap-2">
            <Boxes
              strokeWidth={1}
              size={isDesktop ? 24 : 18}
              className="text-primary hover:rotate-180"
            />
            <span className="font-saira font-semibold dark:text-text-dark text-[16px] lg:text-[20px]">
              Featured categories
            </span>
          </div>
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex justify-center items-center gap-1 lg:gap-2 lg:pr-4 cursor-pointer dark:text-text-dark "
          >
            {selectedSort.desc === 'Sort by' && (
              <Icons.ArrowUpDown
                size={isDesktop ? 17 : 13}
                strokeWidth={isDesktop ? 2 : 1.5}
                className=" "
              />
            )}
            {selectedSort.desc === 'Sort A to Z' && (
              <Icons.ArrowUpAZ
                size={isDesktop ? 17 : 13}
                strokeWidth={isDesktop ? 2 : 1.5}
                className=" "
              />
            )}
            {selectedSort.desc === 'Sort Z to A' && (
              <Icons.ArrowDownZA
                size={isDesktop ? 17 : 13}
                strokeWidth={isDesktop ? 2 : 1.5}
                className=" "
              />
            )}

            <span className="font-saira font-semibold text-[12px] lg:text-[16px] text-primary hover:underline select-none">
                {selectedSort.desc}
            </span>
            {isOpen ? (
              <Icons.ChevronUp
                size={isDesktop ? 22 : 16}
                strokeWidth={isDesktop ? 1.5 : 1}
                className=" "
              />
            ) : (
              <Icons.ChevronDown
                size={isDesktop ? 22 : 16}
                strokeWidth={isDesktop ? 1.5 : 1}
                className=" "
              />
            )}
          </div>
        </div>
        <FeaturedCards
          sortedCategories={sortedCategories}
          categoryCounts={categoryCounts}
        />
        {isOpen && (
          <>
            <div
              ref={dropdownRef}
              tabIndex={0}
              className="absolute top-66 lg:top-46 right-19 lg:right-8 w-32 bg-white dark:bg-text-light border border-gray-200 dark:border-text-dark/60 rounded-xl shadow-xl p-2 z-500 animate-in fade-in slide-in-from-top-1 duration-150 outline-none"
            >
              <div className="max-h-60 overflow-y-auto mt-1 no-scrollbar relative">
                {sorting.map((sort) => (
                  <div
                    key={sort.desc}
                    onClick={() => {
                      setSelectedSort(sort)
                      setIsOpen(false)
                    }}
                    className={`flex items-center justify-between px-3 py-1.25 rounded-md cursor-pointer transition-colors ${
                      selectedSort.desc === sort.desc
                        ? 'bg-blue-600/10 text-blue-400 font-medium'
                        : 'text-gray-800 dark:text-text-dark hover:bg-gray-200 hover:dark:bg-gray-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-narrow">{sort.desc}</span>
                    </div>
                    {selectedSort.desc === sort.desc && (
                      <Icons.Check
                        className="w-4 h-4 text-primary"
                        strokeWidth={2.5}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}
