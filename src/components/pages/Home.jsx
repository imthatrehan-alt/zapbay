import React, { useEffect, useMemo, useRef, useState } from 'react'
import HomeGrid from '../home-components/HomeGrid'
import FeaturedCategories from '../home-components/FeaturedCategories.jsx'
import HotDeals from '../home-components/HotDeals.jsx'
import BrandMarquee from '../home-components/BrandMarquee.jsx'
import BestSellers from '../home-components/BestSellers.jsx'
import AllProducts from '../home-components/AllProducts.jsx'
import {
  Boxes,
  Flame,
  LockKeyhole,
  MoveRight,
  Package,
  RefreshCcw,
  ShieldCheck,
  Star,
  Store,
  Truck,
} from 'lucide-react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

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

export default function Home({}) {
  const [isHovered, setIsHovered] = useState(false)
  const [isHovered2, setIsHovered2] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const {
    categoriesData,
    productsData,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
  } = useOutletContext()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const categories = categoriesData.map((e) => {
    const id = e.id
    const name = e.name
    const icon = e.icon
    return [id, name, icon]
  })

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
      name: e.name,
      icon: e.icon,
      slug: e.slug,
    }))

  const discountedProducts = productsData
    .filter((item) => item.originalPrice !== null)
    .slice(0, isDesktop ? 5 : 4)
    .map((e) => ({
      id: e.id,
      name: e.name,
      icon: e.icon,
      originalPrice: e.originalPrice,
      price: e.price,
      stockCount: e.stockCount,
    }))

  const bestSellerProducts = productsData
    .filter((item) => item.isBestSeller == true)
    .slice(0, isDesktop ? 10 : 6)
    .map((e) => ({
      id: e.id,
      name: e.name,
      icon: e.icon,
      brand: e.brand,
      price: e.price,
      rating: e.rating,
      reviewCount: e.reviewCount,
    }))

  const allProducts = productsData.slice(0, isDesktop ? 5 : 4).map((e) => ({
    id: e.id,
    name: e.name,
    icon: e.icon,
    originalPrice: e.originalPrice,
    price: e.price,
    stockCount: e.stockCount,
  }))

  const uniqueBrands = useMemo(() => {
    return [...new Set(productsData.map((p) => p.brand))].filter(Boolean)
  }, [productsData])

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      const difference = endOfMonth.getTime() - now.getTime()

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)
        const seconds = Math.floor((difference / 1000) % 60)
        return { days, hours, minutes, seconds }
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    setTimeLeft(calculateTimeLeft())

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const padNumber = (num) => String(num).padStart(2, '0')
  return (
    <>
      <div className="px-3 lg:px-6 py-6 w-full flex flex-col gap-y-4">
        <HomeGrid />
        <div className="mt-4 lg:mt-8">
          <div className="flex justify-between items-center">
            <div className="flex justify-center dark:text-text-dark items-center gap-1.25 lg:gap-2">
              <Boxes
                strokeWidth={1}
                size={isDesktop ? 24 : 18}
                className="text-primary hover:rotate-180"
              />
              <span className="font-saira font-semibold text-[16px] lg:text-[20px]">
                {t('pages.home.featured_categories')}
              </span>
            </div>
            <div
              onClick={() => {
                navigate('/featured-categories')
                window.scrollTo(0, 0)
              }}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[13px] lg:text-[16px] hover:underline select-none">
                {t('pages.home.view_all')}
              </span>
              <MoveRight size={isDesktop ? 24 : 18} className=" " />
            </div>
          </div>
          <FeaturedCategories
            topCategories={topCategories}
            categoryCounts={categoryCounts}
          />
        </div>
        <div className="mt-4 lg:mt-8">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-0.5 lg:gap-2">
              <div
                onMouseEnter={() => {
                  setIsHovered2(true)
                }}
                onMouseLeave={() => {
                  setIsHovered2(false)
                }}
              >
                {isHovered2 ? (
                  <Flame
                    strokeWidth={1}
                    size={isDesktop ? 24 : 19}
                    fill="#ff6b00"
                    className="text-primary"
                  />
                ) : (
                  <Flame
                    strokeWidth={1}
                    size={isDesktop ? 24 : 19}
                    className="text-primary"
                  />
                )}
              </div>
              <span className="font-saira font-semibold dark:text-text-dark text-[16px] lg:text-[20px]">
                {t('pages.home.flash_deals')}
              </span>
              <div className="text-primary font-narrow flex justify-center items-center gap-0.75 lg:gap-1.5 mt-[1.25px] ml-1">
                <span className="text-gray-600 text-[11px] lg:text-[16px] dark:text-text-dark/80">
                  {t('pages.home.ends_in')}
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
            <div
              onClick={() => {
                navigate('/flash-deals')
                window.scrollTo(0, 0)
              }}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[13px] lg:text-[16px] hover:underline select-none">
                {t('pages.home.view_all')}
              </span>
              <MoveRight size={isDesktop ? 24 : 18} className="" />
            </div>
          </div>
          <HotDeals
            discountedProducts={discountedProducts}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            cart={cart}
            addToCart={addToCart}
          />
        </div>
        <div className="mt-4 lg:mt-8">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-1.25 lg:gap-2">
              <div
                onMouseEnter={() => {
                  setIsHovered(true)
                }}
                onMouseLeave={() => {
                  setIsHovered(false)
                }}
              >
                {isHovered ? (
                  <Star
                    strokeWidth={1}
                    fill="#ff6b00"
                    size={isDesktop ? 24 : 18}
                    className="text-primary"
                  />
                ) : (
                  <Star
                    strokeWidth={1}
                    size={isDesktop ? 24 : 18}
                    className="text-primary"
                  />
                )}
              </div>
              <span className="font-saira font-semibold dark:text-text-dark text-[16px] lg:text-[20px]">
                {t('pages.home.best_sellers')}
              </span>
            </div>
            <div
              onClick={() => {
                navigate('/best-sellers')
                window.scrollTo(0, 0)
              }}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[13px] lg:text-[16px] hover:underline select-none">
                {t('pages.home.view_all')}
              </span>
              <MoveRight size={isDesktop ? 24 : 18} className="" />
            </div>
          </div>
          <BestSellers
            bestSellerProducts={bestSellerProducts}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
          />
        </div>
        <div className="mt-4 lg:mt-8">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-1.25 lg:gap-2">
              <div>
                <Package
                  strokeWidth={1}
                  size={isDesktop ? 24 : 18}
                  className="text-primary hover:rotate-270"
                />
              </div>
              <span className="font-saira font-semibold dark:text-text-dark text-[16px] lg:text-[20px]">
                {t('pages.home.products')}
              </span>
            </div>
            <div
              onClick={() => {
                navigate('/products')
                window.scrollTo(0, 0)
              }}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[13px] lg:text-[16px] hover:underline select-none">
                {t('pages.home.view_all')}
              </span>
              <MoveRight size={isDesktop ? 24 : 18} className="" />
            </div>
          </div>
          <AllProducts
            allProducts={allProducts}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            cart={cart}
            addToCart={addToCart}
          />
        </div>
        <div className="relative overflow-hidden mt-4 lg:mt-8">
          <hr className="text-gray-300 dark:text-text-dark/40 border-[1.2px]" />
          <div className="grid grid-cols-1 py-3 w-full lg:flex justify-around center items-center gap-y-2 lg:gap-y-0 dark:text-text-dark bg-white dark:bg-text-light/50 font-narrow font-semibold text-[18px] tracking-wide">
            <div className="absolute inset-y-0 left-0 w-26 lg:w-34 bg-linear-to-r from-bg-light dark:from-bg-dark to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-26 lg:w-34 bg-linear-to-l from-bg-light dark:from-bg-dark to-transparent z-10 pointer-events-none"></div>
            <div className="flex justify-center items-center gap-2">
              <Truck size={isDesktop ? 18 : 16} className="text-primary" />
              <span>{t('pages.home.free_shipping')}</span>
            </div>
            <div className="hidden lg:flex justify-center items-center gap-1 lg:gap-2">
              <RefreshCcw size={isDesktop ? 18 : 16} className="text-primary" />
              <span>{t('pages.home.thirty_day_returns')}</span>
            </div>
            <div className="hidden lg:flex justify-center items-center gap-1 lg:gap-2">
              <ShieldCheck
                size={isDesktop ? 18 : 16}
                className="text-primary"
              />
              <span>{t('pages.home.two_year_warranty')}</span>
            </div>
            <div className="flex lg:hidden justify-center items-center gap-4">
              <div className="flex justify-center items-center gap-1 lg:gap-2">
                <RefreshCcw
                  size={isDesktop ? 18 : 16}
                  className="text-primary"
                />
                <span>{t('pages.home.thirty_day_returns')}</span>
              </div>
              <div className="flex justify-center items-center gap-1 lg:gap-2">
                <ShieldCheck
                  size={isDesktop ? 18 : 16}
                  className="text-primary"
                />
                <span>{t('pages.home.two_year_warranty')}</span>
              </div>
            </div>
            <div className="flex justify-center items-center gap-2">
              <LockKeyhole
                size={isDesktop ? 18 : 16}
                className="text-primary"
              />
              <span>{t('pages.home.secure_payments')}</span>
            </div>
          </div>
          <hr className="text-gray-300 dark:text-text-dark/40 border-[1.2px]" />
        </div>
        <div className="mb-6 mt-4 lg:mt-6">
          <div className="flex justify-center items-center">
            <div className="flex justify-center items-center gap-1.25 lg:gap-2">
              <div>
                <Store strokeWidth={1} className="text-primary" />
              </div>
              <span className="font-saira font-semibold dark:text-text-dark text-[24px]">
                {t('pages.home.shop_brands')}
              </span>
            </div>
          </div>
          <BrandMarquee uniqueBrands={uniqueBrands} />
        </div>
      </div>
    </>
  )
}
