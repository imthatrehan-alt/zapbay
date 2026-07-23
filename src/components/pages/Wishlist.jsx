import React, { useEffect, useRef, useState, useMemo } from 'react'
import { Link, Navigate, useLocation, useOutletContext } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useFilter } from '../../hooks/useFilter'
import WishlistCards from '../wishlist-components/WishlistCards.jsx'

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]

const DEFAULT_SORT = { desc: 'Sort by' }

export default function Wishlist() {
  const {
    isLoggedIn,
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

  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)
  const dropdownRef = useRef(null)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const wishlistProducts = useMemo(() => {
    return productsData.filter((p) => wishlist.some((w) => w.id === p.id))
  }, [productsData, wishlist])

  const sortedProducts = useMemo(() => {
    const data = [...wishlistProducts]
    if (selectedSort.desc === 'Sort A to Z')
      return data.sort((a, b) => a.name.localeCompare(b.name))
    if (selectedSort.desc === 'Sort Z to A')
      return data.sort((a, b) => b.name.localeCompare(a.name))
    return data
  }, [wishlistProducts, selectedSort])

  const sorting = [
    selectedSort,
    ...INITIAL_SORT.filter((c) => c.desc !== selectedSort.desc),
  ]

  return (
    <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-8">
      <div className="flex justify-between items-center">
        <div className="text-gray-600 font-saira text-[12px] lg:text-[13px] flex items-center gap-1">
          <Link to="/" className="hover:text-primary transition-colors -mt-px">
            ZapBay
          </Link>
          {pathnames.map((value, index) => (
            <React.Fragment key={index}>
              <Icons.ChevronRight size={12} className="mt-0.5 text-gray-400" />
              <span className="font-semibold text-gray-500 capitalize">
                {value.replace(/-/g, ' ')}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center mt-0.5 lg:mb-1.5">
        <div className="flex justify-center items-center gap-2 pl-2 lg:pl-4">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Icons.Heart
              strokeWidth={1}
              size={isDesktop ? 24 : 18}
              fill={isHovered ? '#ff6b00' : 'none'}
              className="text-primary"
            />
          </div>
          <span className="font-saira font-semibold dark:text-text-dark text-[16px] lg:text-[20px]">
            Wishlist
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
      <div className="flex lg:flex-row lg:justify-center w-full lg:gap-4">
        {wishlistProducts.length > 0 ? (
          <WishlistCards
            sortedProducts={sortedProducts}
            isGrid={isGrid}
            wishlist={wishlist}
            cart={cart}
            toggleWishlist={toggleWishlist}
          />
        ) : (
          <div className="py-20 text-center w-full text-gray-600 font-saira">
            <div className="flex flex-col justify-center items-center ">
              <Icons.Heart size={48} className="mx-auto text-gray-300 mb-2" />
              <span className="text-[20px]">Your wishlist is empty.</span>
            </div>
          </div>
        )}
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
              className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer ${selectedSort.desc === sort.desc ? 'bg-blue-50 text-primary font-medium' : 'text-gray-700 dark:text-text-dark/90 hover:bg-gray-100 hover:dark:bg-gray-500'}`}
            >
              <span className="text-sm">{sort.desc}</span>
              {selectedSort.desc === sort.desc && <Icons.Check size={14} />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
