import React, { useState, useEffect, useRef } from 'react'
import { Search, X, RefreshCw, History, Sparkles, Astroid } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocalStorage } from '../../../src/hooks/useLocalStorage.js'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function SearchBar({
  categories = [],
  categoriesData = [],
  productsData = [],
  setIsSearchFocused,
}) {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const placeholderTexts = [
    t('pages.search_bar.placeholder_1'),
    t('pages.search_bar.placeholder_2'),
    t('pages.search_bar.placeholder_3'),
    t('pages.search_bar.placeholder_4'),
  ]
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [isFocused, setIsFocused] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [searchResults, setSearchResults] = useState([])

  const [displayCategories, setDisplayCategories] = useState([])
  const [recentSearches, setRecentSearches] = useLocalStorage(
    'recentSearches',
    [],
  )

  const inputRef = useRef(null)
  const dropdownRef = useRef(null)
  const timeoutRef = useRef(null)
  const isMouseDownInsideRef = useRef(false)
  const containerRef = useRef(null)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsFocused(false)
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (categories.length > 0) {
      const shuffled = [...categories].sort(() => 0.5 - Math.random())
      setDisplayCategories(shuffled)
    }
  }, [categories])

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prevIndex) =>
        prevIndex === placeholderTexts.length - 1 ? 0 : prevIndex + 1,
      )
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const query = searchValue.toLowerCase().trim()
    if (query === '') {
      setSearchResults([])
      return
    }
    const results = []

    const dealKeywords = ['cheap', 'sale', 'discount', 'budget', 'low price']
    dealKeywords.forEach((k) => {
      if (k.includes(query)) results.push({ id: k, name: k, type: 'Deal' })
    })

    categoriesData.forEach((cat) => {
      if (cat.name.toLowerCase().includes(query)) {
        results.push({
          id: cat.id,
          name: cat.name,
          type: 'Category',
          slug: cat.slug,
        })
      }
    })

    const allBrands = [
      ...new Set(productsData.map((p) => p.brand).filter(Boolean)),
    ]
    allBrands.forEach((brand) => {
      if (brand.toLowerCase().includes(query)) {
        results.push({ id: brand, name: brand, type: 'Brand' })
      }
    })

    productsData.forEach((prod) => {
      if (prod.name.toLowerCase().includes(query)) {
        results.push({
          id: prod.id,
          name: prod.name,
          type: 'Product',
          nameSlug: prod.name.replace(/\s+/g, '-'),
        })
      }
    })

    setSearchResults(results.slice(0, 15))
  }, [searchValue, categoriesData, productsData])

  const handleFocus = () => {
    setIsFocused(true)
    setIsSearchFocused(true)
  }

  const handleBlur = (e) => {
    if (isMouseDownInsideRef.current) {
      isMouseDownInsideRef.current = false
      return
    }
  }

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
    circle.classList.add('ripple')
    const ripple = button.getElementsByClassName('ripple')[0]
    if (ripple) ripple.remove()
    button.appendChild(circle)
  }

  const handleClear = () => {
    setSearchValue('')
    inputRef.current?.focus()
  }

  const handleRefresh = (e) => {
    const shuffled = [...categories].sort(() => 0.5 - Math.random())
    setDisplayCategories(shuffled)
  }

  const handleSearchSubmit = (overrideValue) => {
    const query = (overrideValue || searchValue).trim()
    if (!query) return

    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) => item.toLowerCase() !== query.toLowerCase(),
      )
      return [query, ...filtered].slice(0, 5)
    })

    const lowerQuery = query.toLowerCase()
    const dealKeywords = [
      'cheap',
      'less price',
      'low price',
      'budget',
      'discount',
      'best price',
      'on sale',
      'sale',
    ]

    if (dealKeywords.some((k) => lowerQuery.includes(k))) {
      navigate('/flash-deals')
    } else {
      const matchedCat = categoriesData.find(
        (c) => c.name.toLowerCase() === lowerQuery,
      )
      if (matchedCat) {
        navigate(`/category/${matchedCat.slug}`)
      } else {
        const brandMatch = productsData.find(
          (p) => p.brand.toLowerCase() === lowerQuery,
        )
        if (brandMatch) {
          navigate(`/brand/${brandMatch.brand.replace(/\s+/g, '-')}`)
        } else {
          const matchedProd = productsData.find(
            (p) => p.name.toLowerCase() === lowerQuery,
          )
          if (matchedProd) {
            navigate(`/products/${matchedProd.name.replace(/\s+/g, '-')}`)
          } else {
            navigate('/products', {
              state: {
                searchMessage: `Your input search doesn't match. Try using other keywords.`,
              },
            })
          }
        }
      }
    }
    setIsFocused(false)
  }

  const handleResultClick = (item) => {
    setSearchValue(item.name)
    handleSearchSubmit(item.name)
    inputRef.current?.focus()
  }

  const handleItemSelect = (item) => {
    setSearchValue(item)
    handleSearchSubmit(item)
    inputRef.current?.focus()
  }

  const handleDeleteRecent = (itemToDelete, e) => {
    e.stopPropagation()
    setRecentSearches((prev) => prev.filter((item) => item !== itemToDelete))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit()
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full z-50 lg:max-w-md font-narrow px-1 lg:px-0 lg:mr-20"
    >
      <div className="flex items-center justify-between border border-gray-400 dark:border-gray-700 bg-bg-light dark:bg-text-light rounded-full px-1.25 py-0.75 w-full transition-all duration-300 ">
        <div className="relative flex-1 flex items-center">
          <input
            ref={inputRef}
            type="search"
            name="Search"
            id="search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder=""
            className="px-4 py-1 outline-none bg-transparent grow text-gray-700 dark:text-text-dark w-full relative z-10 h-7 lg:h-8"
          />

          {!searchValue && !isFocused && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-500">
              <AnimatePresence mode="wait">
                <motion.div
                  key={placeholderIndex}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="text-[16px] lg:text-[19px] text-gray-400 dark:text-text-dark/70 whitespace-nowrap"
                >
                  {placeholderTexts[placeholderIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          <AnimatePresence>
            {searchValue && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                onClick={handleClear}
                className="absolute right-0 mr-2 z-30 p-1 rounded-full hover:bg-secondary-light/10 transition-colors duration-200 cursor-pointer"
              >
                <X size={isDesktop ? 20 : 18} className="hover:scale-108 dark:text-text-dark" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="shrink-0 flex items-center">
          <motion.button
            type="submit"
            onClick={(e) => {
              createRipple(e)
              handleSearchSubmit()
            }}
            className="relative overflow-hidden bg-linear-to-r from-[#e59846d0] to-primary text-white font-medium rounded-full px-3.5 py-0.5 lg:py-1.25 flex items-center gap-1 transition-shadow duration-300 cursor-pointer"
          >
            <Search strokeWidth={2} size={isDesktop ? 18 : 17} />
            <span>{t('pages.search_bar.search_btn')}</span>
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {isFocused && (
          <motion.div
            ref={dropdownRef}
            onMouseDown={() => {
              isMouseDownInsideRef.current = true
            }}
            initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-text-light border border-gray-200 rounded-xl shadow-xl p-3 lg:p-4 z-50 origin-top w-full lg:min-w-100"
          >
            {searchValue.trim() !== '' && searchResults.length > 0 && (
              <div className="mb-0 border-b border-gray-100 dark:border-gray-700 pb-2">
                <div className="flex items-center justify-start gap-1 mb-2">
                  <Sparkles size={isDesktop ? 16 : 14} className="text-primary" />
                  <span className="text-[13px] lg:text-[15px] font-bold font-saira text-gray-800 dark:text-text-dark">
                    {t('pages.search_bar.recommendations')}
                  </span>
                </div>
                <div className="flex flex-col gap-1 max-h-12.25 lg:max-h-25 overflow-y-auto no-scrollbar">
                  {searchResults.map((item, index) => (
                    <div
                      key={index}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        handleResultClick(item)
                      }}
                      className="group flex items-center justify-between text-left px-2 py-px lg:py-1.25 text-[12px] lg:text-[14px] text-gray-700 dark:text-text-dark hover:bg-gray-200 dark:hover:bg-gray-500 rounded-md transition-colors duration-150 cursor-pointer"
                    >
                      <span>{item.name}</span>
                      <span className="text-[9px] lg:text-[10px] text-gray-400 dark:text-text-light bg-gray-100 px-1.5 py-0.5 rounded-full font-medium uppercase tracking-tighter">
                        {item.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {recentSearches.length > 0 && (
              <div className="pt-2 border-b border-gray-100 dark:border-gray-700 pb-2">
                <div className="flex items-center justify-start gap-1 mb-2">
                  <History size={isDesktop ? 16 : 14} className="text-primary" />
                  <span className="text-[13px] lg:text-[15px] font-bold font-saira text-gray-800 dark:text-text-dark">
                    {t('pages.search_bar.recent_searches')}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 max-h-14.25 lg:max-h-28.5 overflow-y-auto no-scrollbar">
                  {recentSearches.map((item, index) => (
                    <div
                      key={index}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        handleItemSelect(item)
                      }}
                      className="group flex items-center justify-between text-left px-2 py-px lg:py-1.25 text-[11px] lg:text-[14px] text-gray-700 dark:text-text-dark hover:bg-gray-200 dark:hover:bg-gray-500 rounded-md transition-colors duration-150 cursor-pointer"
                    >
                      <span>{item}</span>
                      <button
                        onMouseDown={(e) => handleDeleteRecent(item, e)}
                        className="p-1 rounded-full hover:bg-gray-200 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200 z-10"
                      >
                        <X size={isDesktop ? 16 : 14} className="text-gray-700 dark:text-text-dark" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center justify-center gap-1">
                  <Astroid size={isDesktop ? 16 : 14} className="text-primary" />
                  <span className="text-[13px] lg:text-[15px] font-bold font-saira text-gray-800 dark:text-text-dark">
                    {t('pages.search_bar.recommended_for_you')}
                  </span>
                </span>
                <button
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleRefresh(e)
                  }}
                  className="flex items-center gap-1 text-[10px] lg:text-xs text-gray-500 dark:text-text-dark hover:text-primary transition-colors cursor-pointer"
                >
                  <RefreshCw size={isDesktop ? 12 : 11} className="" />
                  <span className="underline">{t('pages.search_bar.refresh')}</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {displayCategories.map((category, index) => {
                  const [id, name] = category
                  return (
                    <button
                      key={id || index}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        handleItemSelect(name)
                      }}
                      className="px-2 lg:px-2.5 py-0.5 lg:py-0.75 bg-primary/15 dark:bg-primary/70 hover:bg-gray-200 dark:hover:text-primary text-[9px] lg:text-[11px] text-gray-700 dark:text-text-dark rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap"
                    >
                      {name}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
