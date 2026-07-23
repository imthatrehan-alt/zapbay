import React, { useState, useRef, useEffect } from 'react'
import { CircleFlag } from 'react-circle-flags'
import { MapPin, Check, ArrowDown, ArrowUp } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTranslation } from 'react-i18next'

const INITIAL_COUNTRIES = [
  { code: 'pk', name: 'Pakistan' },
  { code: 'ps', name: 'Palestine' },
  { code: 'ae', name: 'United Arab Emirates' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'ca', name: 'Canada' },
  { code: 'sa', name: 'Saudi Arabia' },
  { code: 'us', name: 'United States' },
  { code: 'au', name: 'Australia' },
  { code: 'de', name: 'Germany' },
  { code: 'jp', name: 'Japan' },
  { code: 'my', name: 'Malaysia' },
  { code: 'za', name: 'South Africa' },
  { code: 'tr', name: 'Turkey' },
  { code: 'fr', name: 'France' },
  { code: 'lk', name: 'Sri Lanka' },
  { code: 'mx', name: 'Mexico' },
  { code: 'qa', name: 'Qatar' },
  { code: 'th', name: 'Thailand' },
  { code: 'es', name: 'Spain' },
  { code: 'eg', name: 'Egypt' },
  { code: 'sg', name: 'Singapore' },
  { code: 'it', name: 'Italy' },
  { code: 'bd', name: 'Bangladesh' },
  { code: 'kr', name: 'South Korea' },
  { code: 'br', name: 'Brazil' },
  { code: 'nl', name: 'Netherlands' },
  { code: 'cn', name: 'China' },
  { code: 'om', name: 'Oman' },
  { code: 'ng', name: 'Nigeria' },
  { code: 'jo', name: 'Jordan' },
  { code: 'se', name: 'Sweden' },
  { code: 'id', name: 'Indonesia' },
  { code: 'fi', name: 'Finland' },
  { code: 'kw', name: 'Kuwait' },
  { code: 'in', name: 'India' },
  { code: 'ie', name: 'Ireland' },
  { code: 'vn', name: 'Vietnam' },
  { code: 'pt', name: 'Portugal' },
  { code: 'gr', name: 'Greece' },
  { code: 'ch', name: 'Switzerland' },
  { code: 'dk', name: 'Denmark' },
  { code: 'no', name: 'Norway' },
  { code: 'pl', name: 'Poland' },
  { code: 'at', name: 'Austria' },
  { code: 'cz', name: 'Czech Republic' },
  { code: 'hu', name: 'Hungary' },
  { code: 'ro', name: 'Romania' },
  { code: 'ua', name: 'Ukraine' },
  { code: 'nz', name: 'New Zealand' },
  { code: 'ph', name: 'Philippines' },
  { code: 'cl', name: 'Chile' },
  { code: 'co', name: 'Colombia' },
  { code: 'pe', name: 'Peru' },
  { code: 'ma', name: 'Morocco' },
  { code: 'tn', name: 'Tunisia' },
  { code: 'dz', name: 'Algeria' },
  { code: 'ly', name: 'Libya' },
  { code: 'lb', name: 'Lebanon' },
  { code: 'iq', name: 'Iraq' },
  { code: 'sy', name: 'Syria' },
  { code: 'ye', name: 'Yemen' },
  { code: 'uz', name: 'Uzbekistan' },
  { code: 'kz', name: 'Kazakhstan' },
  { code: 've', name: 'Venezuela' },
  { code: 'uy', name: 'Uruguay' },
  { code: 'zm', name: 'Zambia' },
  { code: 'zw', name: 'Zimbabwe' },
]

const DEFAULT_COUNTRY = { code: 'pk', name: 'Pakistan' }

function DeliverToSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useLocalStorage(
    'userCountry',
    DEFAULT_COUNTRY,
  )
  const [isLoading, setIsLoading] = useState(true)
  const { t } = useTranslation()

  const scrollContainerRef = useRef(null)
  const dropdownRef = useRef(null)
  const scrollIntervalRef = useRef(null)
  const searchTimeoutRef = useRef(null)
  const typedStringRef = useRef('')

  const [scrollDirection, setScrollDirection] = useState('down')

  useEffect(() => {
    const detectUserCountry = async () => {
      try {
        const response = await fetch('https://ip-api.com/json/')
        const data = await response.json()

        if (data && data.countryCode) {
          const detectedCode = data.countryCode.toLowerCase()

          const foundCountry = INITIAL_COUNTRIES.find(
            (c) => c.code === detectedCode,
          )

          if (foundCountry) {
            setSelectedCountry(foundCountry)
          }
        }
      } catch (error) {
        console.warn('Country detection failed, using default:', error)
      } finally {
        setIsLoading(false)
      }
    }

    detectUserCountry()
  }, [])

  const countries = [
    selectedCountry,
    ...INITIAL_COUNTRIES.filter((c) => c.code !== selectedCountry.code),
  ]

  const checkScrollPosition = () => {
    const el = scrollContainerRef.current
    if (!el) return
    const tolerance = 10
    const reachedBottom =
      el.scrollHeight - el.scrollTop <= el.clientHeight + tolerance
    const reachedTop = el.scrollTop <= 2

    if (reachedBottom) {
      setScrollDirection('up')
    } else if (reachedTop) {
      setScrollDirection('down')
    }
  }

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        checkScrollPosition()
        if (dropdownRef.current) dropdownRef.current.focus()
      }, 50)
    }
  }, [isOpen])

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

  const startScrolling = (speed = 9) => {
    if (scrollIntervalRef.current) clearInterval(scrollIntervalRef.current)
    const el = scrollContainerRef.current
    if (!el) return

    const activeDirection = scrollDirection

    el.scrollBy({
      top: activeDirection === 'down' ? 80 : -80,
      behavior: 'smooth',
    })
    setTimeout(checkScrollPosition, 100)

    scrollIntervalRef.current = setInterval(() => {
      if (el) {
        el.scrollTop += activeDirection === 'down' ? speed : -speed
        const tolerance = 10
        if (
          activeDirection === 'down' &&
          el.scrollHeight - el.scrollTop <= el.clientHeight + tolerance
        ) {
          setScrollDirection('up')
          clearInterval(scrollIntervalRef.current)
        } else if (activeDirection === 'up' && el.scrollTop <= 2) {
          setScrollDirection('down')
          clearInterval(scrollIntervalRef.current)
        }
      }
    }, 15)
  }

  const stopScrolling = () => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current)
      scrollIntervalRef.current = null
    }
    setTimeout(checkScrollPosition, 150)
  }

  const handleKeyDown = (e) => {
    if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current)

      typedStringRef.current += e.key.toLowerCase()

      searchTimeoutRef.current = setTimeout(() => {
        typedStringRef.current = ''
      }, 1000)

      const matchIndex = countries.findIndex((c) =>
        c.name.toLowerCase().startsWith(typedStringRef.current),
      )

      if (matchIndex !== -1 && scrollContainerRef.current) {
        const el = scrollContainerRef.current
        const itemElement = el.children[matchIndex]
        if (itemElement) {
          el.scrollTop = itemElement.offsetTop - el.offsetTop
          checkScrollPosition()
        }
      }
    }
  }

  return (
    <div className="relative select-none lg:w-[18rem] font-narrow lg:ml-4 -ml-5 origin-left">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center w-fit justify-start gap-1 px-2 py-1.75 rounded-lg cursor-pointer hover:bg-gray-800/10 text-gray-300 hover:text-white transition-all duration-200"
      >
        <MapPin
          className="w-3.5 lg:w-4.5 h-3.5 lg:h-4.5 text-gray-700 dark:text-text-dark shrink-0"
          strokeWidth={2}
        />

        <div className="flex flex-row items-center gap-1 text-left leading-tight">
          <span className="text-[15px] lg:text-[17px] text-gray-700 dark:text-text-dark font-narrow">
            {t('pages.header.deliver_to')}
          </span>
          {isLoading ? (
            <span className="w-3.5 lg:w-4.5 h-3.5 lg:h-4.5 rounded-full bg-gray-200 animate-pulse ml-1"></span>
          ) : (
            <CircleFlag
              countryCode={selectedCountry.code}
              className="w-3.5 lg:w-4.5 h-3.5 lg:h-4.5 shrink-0 ml-1"
            />
          )}

          <span className="text-[16px] lg:text-[18px] font-narrow font-bold text-primary tracking-wide">
            &nbsp;
            {isLoading ? t('pages.header.detecting') : selectedCountry.name}
          </span>
        </div>
      </div>

      {isOpen && (
        <>
          <div
            ref={dropdownRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="absolute lg:top-13 left-0 w-52 bg-white dark:bg-text-light border border-gray-200 dark:border-text-light/60 rounded-xl shadow-xl p-2 z-500 animate-in fade-in slide-in-from-top-1 duration-150 outline-none"
          >
            <div className="px-3 py-2 text-xs font-bold text-gray-800 dark:text-text-dark uppercase tracking-wider">
              {t('pages.header.select_shipping_country')}
            </div>

            <div
              ref={scrollContainerRef}
              onScroll={checkScrollPosition}
              className="max-h-60 overflow-y-auto mt-1 no-scrollbar relative"
            >
              {countries.map((country) => (
                <div
                  key={country.code}
                  onClick={() => {
                    setSelectedCountry(country)
                    setIsOpen(false)
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-md cursor-pointer transition-colors ${
                    selectedCountry.code === country.code
                      ? 'bg-blue-600/10 text-blue-400 font-medium'
                      : 'text-gray-800 dark:text-text-dark hover:bg-gray-200 dark:hover:bg-gray-500 dark:hover:text-text-light'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CircleFlag
                      countryCode={country.code}
                      className="w-5 h-5 shrink-0"
                    />
                    <span className="text-sm">{country.name}</span>
                  </div>
                  {selectedCountry.code === country.code && (
                    <Check className="w-4 h-4 text-primary" strokeWidth={2.5} />
                  )}
                </div>
              ))}
            </div>

            <div className="absolute w-full bottom-3 right-0 translate-x-40 z-50">
              <button
                onMouseDown={() => startScrolling(3)}
                onMouseUp={stopScrolling}
                onMouseLeave={stopScrolling}
                onTouchStart={() => startScrolling(3)}
                onTouchEnd={stopScrolling}
                className="cursor-pointer flex items-center justify-center w-8 h-8 rounded-full bg-linear-to-br from-orange-500/15 to-white/5 backdrop-blur-2xl border border-orange-400/20 active:scale-95 transition-transform"
              >
                {scrollDirection === 'up' ? (
                  <ArrowUp
                    className="w-5 h-5 text-orange-400 transition-colors"
                    strokeWidth={1.5}
                  />
                ) : (
                  <ArrowDown
                    className="w-5 h-5 text-orange-400 transition-colors"
                    strokeWidth={1.5}
                  />
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default DeliverToSelector
