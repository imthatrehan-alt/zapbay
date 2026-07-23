import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import logoLight from '../../assets/svgs/header-svgs/zapbay-logo-light.svg'
import logoDark from '../../assets/svgs/header-svgs/zapbay-logo-dark.svg'
import ZapBayLogo from '../../assets/animations/ZapBayLogo'
import {
  CircleUserRound,
  Heart,
  ShoppingBag,
  Globe,
  History,
  HelpCircle,
  Info,
  LogOut,
  ChevronLeft,
  ShoppingCart,
  Package,
} from 'lucide-react'
import { Home, Box, Flame, CartLarge } from '@solar-icons/react'

import SearchBar from '../header-components/SearchBar'
import DeliverToSelector from '../header-components/DeliverToSelector'
import { AnimatePresence, motion } from 'framer-motion'
import CategoryMegaMenu from '../header-components/CategoryMegaMenu'
import { megaMenuData } from '../../data/megaMenuData'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Avatar from '../reusable-components/Avatar'
import ThemeToggle from '../footer-components/ThemeToggle'
import LangCurrencySettings from '../footer-components/LangCurrencySettings'
import { useTranslation } from 'react-i18next'
import { ThemeContext } from '../../context/ThemeContext'

const Header = ({
  categoriesData,
  productsData,
  wishlist,
  cartCount,
  isAuthPage,
  isAccountPage,
  isLoggedIn,
  firstName,
  lastName,
  currentUser,
  setCurrentUser,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isSticky, setIsSticky] = useState(true)
  const [activeTab, setActiveTab] = useState(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const lastScrollY = useRef(0)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isDark } = useContext(ThemeContext)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > 100 && currentScrollY > lastScrollY.current) {
        setIsSticky(false)
      } else if (currentScrollY < lastScrollY.current) {
        setIsSticky(true)
      }
      if (currentScrollY === 0) setIsSticky(true)
      lastScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const categories = categoriesData.map((e) => {
    const id = e.id
    const name = e.name.toUpperCase()
    return [id, name]
  })

  const topCategoryIds = [
    'cat1',
    'cat2',
    'cat3',
    'cat4',
    'cat5',
    'cat6',
    'cat7',
    'cat8',
    'cat9',
    'cat12',
  ]
  const topCategories = useMemo(() => {
    return categoriesData
      .filter((item) => topCategoryIds.includes(item.id))
      .map((e) => ({ id: e.id, name: e.name.toUpperCase(), slug: e.slug }))
  }, [categoriesData])

  const filteredData = useMemo(() => {
    if (!activeTab) return { brands: [], products: [] }
    const categoryProducts = productsData.filter(
      (p) => p.category === activeTab,
    )
    const brands = [...new Set(categoryProducts.map((p) => p.brand))].filter(
      Boolean,
    )
    return { brands: brands, products: categoryProducts.slice(0, 12) }
  }, [activeTab, productsData])

  const createRipple = (event) => {
    const button = event.currentTarget
    const circle = document.createElement('span')
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2
    const rect = button.getBoundingClientRect()
    circle.style.width = `${diameter}px`
    circle.style.height = `${diameter}px`
    circle.style.left = `${event.clientX - rect.left - radius}px`
    circle.style.top = `${event.clientY - rect.top - radius}px`
    circle.style.position = 'absolute'
    circle.style.borderRadius = '50%'
    circle.style.backgroundColor = 'rgba(194, 65, 12, 0.3)'
    circle.style.transform = 'scale(0)'
    circle.style.animation = 'ripple-effect 600ms ease-out'
    circle.style.pointerEvents = 'none'
    const ripple = button.getElementsByClassName('ripple-effect')[0]
    if (ripple) ripple.remove()
    circle.classList.add('ripple-effect')
    button.appendChild(circle)
  }

  const handleLogout = () => {
    setIsDropdownOpen(false)
    setCurrentUser({})
    navigate('/')
  }

  return (
    <>
      {isDesktop ? (
        <>
          <div
            className={`${isSticky ? 'sticky top-0 z-50' : 'relative'} flex flex-col w-full bg-bg-light/60 dark:bg-bg-dark/60 backdrop-blur-xl supports-backdrop-filter:bg-bg-light/45 border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-600`}
          >
            <div className="flex justify-between items-center p-1.5">
              <div
                onClick={() => navigate('/')}
                className="flex justify-start items-center gap-2 ml-2 cursor-pointer"
              >
                <img src={isDark ? logoDark : logoLight} alt="" />
                <ZapBayLogo textColor={isDark ? '#f8f9fa' : '#1e1e3a'} />
              </div>

              <div className="-translate-x-13">
                <DeliverToSelector />
              </div>

              <SearchBar
                categories={categories}
                categoriesData={categoriesData}
                productsData={productsData}
                setIsSearchFocused={setIsSearchFocused}
              />

              <div className="flex justify-between items-center gap-6 mr-2">
                <div
                  className="relative cursor-pointer mr-1"
                  onClick={() => {
                    navigate('/wishlist')
                    window.scrollTo(0, 0)
                  }}
                >
                  <Heart
                    className={`w-6.5 h-6.5 transition-colors ${wishlist.length > 0 ? 'text-primary fill-primary' : 'text-text-light dark:text-text-dark'}`}
                    strokeWidth={2}
                  />
                  <span className="absolute -top-1.5 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                </div>
                <div
                  className="relative cursor-pointer mr-4"
                  onClick={() => navigate('/cart')}
                >
                  <ShoppingBag
                    className={`w-6.5 h-6.5 transition-colors ${cartCount > 0 ? 'text-primary' : 'text-text-light dark:text-text-dark'}`}
                    strokeWidth={2}
                  />
                  <span className="absolute -top-1.5 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>

                {isAuthPage ? (
                  ''
                ) : isLoggedIn ? (
                  <div className="relative" ref={dropdownRef}>
                    <div
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="cursor-pointer flex items-center justify-center"
                    >
                      <Avatar
                        firstName={firstName}
                        lastName={lastName}
                        size="w-8 h-8"
                        bgColor={currentUser?.avatarBg}
                        textColor={currentUser?.avatarText}
                      />
                    </div>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-12 right-0 w-60 bg-[#18181b] border border-zinc-700 rounded-xl shadow-2xl z-60 overflow-visible text-[14px] text-gray-300 font-narrow pb-2"
                        >
                          <div className="px-4 py-3 border-b border-zinc-700">
                            <p className="font-bold text-white font-saira text-[15px]">
                              {firstName} {lastName}
                            </p>
                            <p className="text-[11px] text-gray-400 truncate font-narrow">
                              {currentUser?.email}
                            </p>
                          </div>

                          <div className="flex flex-col py-1">
                            <div
                              onClick={() => {
                                navigate('/history')
                                setIsDropdownOpen(false)
                              }}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-zinc-700 cursor-pointer transition-colors"
                            >
                              <History size={16} className="text-gray-400" />
                              <span>{t('pages.header.order_history')}</span>
                            </div>

                            <div className="px-4 py-2 hover:bg-zinc-700 cursor-pointer transition-colors">
                              <LangCurrencySettings
                                trigger={
                                  <div className="flex items-center justify-between w-full pointer-events-none">
                                    <div className="flex items-center gap-3">
                                      <Globe
                                        size={16}
                                        className="text-gray-400"
                                      />
                                      <span>Languages & Currencies</span>
                                    </div>
                                    <ChevronLeft
                                      size={14}
                                      className="text-gray-400"
                                    />
                                  </div>
                                }
                                dropdownClassName="right-57 top-2 z-[70]"
                              />
                            </div>

                            <div
                              onClick={() => {
                                navigate('/customer-service')
                                setIsDropdownOpen(false)
                              }}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-zinc-700 cursor-pointer transition-colors"
                            >
                              <HelpCircle size={16} className="text-gray-400" />
                              <span>{t('pages.header.help_center')}</span>
                            </div>
                            <div
                              onClick={() => {
                                navigate('/about')
                                setIsDropdownOpen(false)
                              }}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-zinc-700 cursor-pointer transition-colors"
                            >
                              <Info size={16} className="text-gray-400" />
                              <span>{t('pages.header.about_zapbay')}</span>
                            </div>
                          </div>

                          <div className="border-t border-zinc-700 my-0.5 mx-1.5"></div>

                          <div className="flex items-center justify-between px-4 py-1.5">
                            <span className="text-gray-300">
                              {t('pages.header.theme')}
                            </span>
                            <ThemeToggle className="scale-75 origin-right" />
                          </div>

                          <div className="border-t border-zinc-700 my-0.5 mx-1.5"></div>
                          <div className="flex flex-col py-1">
                            <div
                              onClick={handleLogout}
                              className="flex items-center gap-3 px-4 py-1.5 hover:bg-zinc-700 cursor-pointer transition-colors text-red-400"
                            >
                              <LogOut size={16} />
                              <span>{t('pages.header.logout')}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to="/sign-in"
                    onClick={createRipple}
                    className="relative overflow-hidden px-2 py-1 font-narrow text-[16px] text-primary hover:bg-primary/5 border-[0.5px] border-black rounded-3xl flex justify-between items-center gap-1 cursor-pointer"
                  >
                    <CircleUserRound
                      className="w-6.5 h-6.5"
                      strokeWidth={1.5}
                    />
                    <span className="pointer-events-none select-none">
                      {t('pages.header.sign_in_btn')}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div
            onMouseLeave={() => setActiveTab(null)}
            className="relative bg-linear-to-l from-[#e59846d0] to-primary flex justify-around items-center gap-5 w-full px-3.5 py-1"
          >
            {topCategories.map((category) => (
              <div
                className="text-text-dark hover:text-text-light font-narrow text-[18px] cursor-pointer"
                key={category.id}
                onMouseEnter={() => {
                  if (!isSearchFocused) {
                    setActiveTab(category.slug)
                  }
                }}
              >
                {category.name}
              </div>
            ))}
            <AnimatePresence>
              {!isSearchFocused && activeTab && megaMenuData[activeTab] && (
                <CategoryMegaMenu
                  data={megaMenuData[activeTab]}
                  brands={filteredData.brands}
                  products={filteredData.products}
                  setActiveTab={setActiveTab}
                  slug={activeTab}
                />
              )}
            </AnimatePresence>
          </div>
        </>
      ) : (
        <>
          <div
            className={`${isSticky ? 'sticky top-0 z-50' : 'relative'} flex flex-col w-full bg-bg-light/60 dark:bg-bg-dark/60 backdrop-blur-xl supports-backdrop-filter:bg-bg-light/45 border-b border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-600`}
          >
            <div className="flex justify-start items-center flex-col p-1.5 gap-y-1">
              <div className="flex justify-start items-start w-full px-2 -mt-1">
                <div
                  onClick={() => navigate('/')}
                  className="flex justify-start items-center gap-1 cursor-pointer"
                >
                  <img
                    src={isDark ? logoDark : logoLight}
                    alt=""
                    className="w-5.5 h-5.5"
                  />
                  <ZapBayLogo
                    textColor={isDark ? '#f8f9fa' : '#1e1e3a'}
                    size={92}
                  />
                </div>

                <div className="">
                  <DeliverToSelector />
                </div>
              </div>

              {isAccountPage ? (
                ''
              ) : (
                <SearchBar
                  categories={categories}
                  categoriesData={categoriesData}
                  productsData={productsData}
                  setIsSearchFocused={setIsSearchFocused}
                />
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Header
