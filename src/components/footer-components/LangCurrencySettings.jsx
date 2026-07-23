import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { CircleFlag } from 'react-circle-flags'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { i18nCode: 'en', name: 'English', country: 'us' },
  { i18nCode: 'ur', name: 'Urdu', country: 'pk' },
  { i18nCode: 'ar', name: 'Arabic', country: 'ps' },
  { i18nCode: 'fr', name: 'French', country: 'fr' },
  { i18nCode: 'es', name: 'Spanish', country: 'es' },
  { i18nCode: 'de', name: 'German', country: 'de' },
]

const CURRENCIES = [
  { code: 'PKR', name: 'Pakistani Rupee', country: 'pk' },
  { code: 'USD', name: 'US Dollar', country: 'us' },
  { code: 'EUR', name: 'Euro', country: 'de' },
  { code: 'GBP', name: 'British Pound', country: 'gb' },
  { code: 'AED', name: 'UAE Dirham', country: 'ae' },
  { code: 'SAR', name: 'Saudi Riyal', country: 'sa' },
  { code: 'CAD', name: 'Canadian Dollar', country: 'ca' },
  { code: 'AUD', name: 'Australian Dollar', country: 'au' },
  { code: 'JPY', name: 'Japanese Yen', country: 'jp' },
  { code: 'CNY', name: 'Chinese Yuan', country: 'cn' },
]

export default function LangCurrencySettings({
  trigger = null,
  dropdownClassName,
}) {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const [selectedLang, setSelectedLang] = useState(() => {
    const currentLang = i18n.language || 'en'
    return LANGUAGES.find((l) => l.i18nCode === currentLang) || LANGUAGES[0]
  })
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    const saved = localStorage.getItem('currency')
    if (saved) {
      const found = CURRENCIES.find((c) => c.code === saved)
      if (found) return found
    }
    return CURRENCIES.find((c) => c.code === 'USD') || CURRENCIES[0]
  })

  const [showLangList, setShowLangList] = useState(false)
  const [showCurrList, setShowCurrList] = useState(false)

  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
        setShowLangList(false)
        setShowCurrList(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const currentLang = i18n.language
    const found = LANGUAGES.find((l) => l.i18nCode === currentLang)
    if (found && found.i18nCode !== selectedLang.i18nCode) {
      setSelectedLang(found)
    }
  }, [i18n.language])

  const handleLangSelect = (lang) => {
    setSelectedLang(lang)
    setShowLangList(false)
  }

  const handleCurrencySelect = (currency) => {
    setSelectedCurrency(currency)
    setShowCurrList(false)
  }

  const handleMainContentClick = () => {
    if (showLangList) setShowLangList(false)
    if (showCurrList) setShowCurrList(false)
  }

  const handleSaveSettings = () => {
    i18n.changeLanguage(selectedLang.i18nCode)
    localStorage.setItem('i18nextLng', selectedLang.i18nCode)

    localStorage.setItem('currency', selectedCurrency.code)

    setIsOpen(false)

    window.location.reload()
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {trigger ? (
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer w-full"
        >
          {trigger}
        </div>
      ) : (
        <Globe
          size={22}
          className={`cursor-pointer transition-all duration-200 active:scale-105 ${isOpen ? 'text-white' : 'text-text-dark hover:text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`absolute w-70 bg-white dark:bg-text-light rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-6 border border-gray-100 dark:border-text-light/60 select-none ${dropdownClassName}`}
            onClick={handleMainContentClick}
          >
            <div className="relative z-10">
              <h3 className="text-gray-900 dark:text-text-dark font-saira font-bold text-lg">
                Set language and currency
              </h3>
              <p className="text-gray-500 dark:text-text-dark/60 text-sm mt-1 leading-tight">
                Select your preferred language and currency. You can update the
                settings at any time.
              </p>

              <div
                className="mt-4 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <label className="text-gray-700 dark:text-text-dark/80 text-xs font-bold uppercase tracking-wider block mb-1.5">
                  Language
                </label>
                <div
                  onClick={() => {
                    setShowLangList(!showLangList)
                    setShowCurrList(false)
                  }}
                  className="flex items-center justify-between w-full bg-gray-50 dark:bg-text-light/20 border border-gray-200 rounded-lg px-4 py-2.5 cursor-pointer hover:border-primary transition-all"
                >
                  <div className="flex items-center gap-3">
                    <CircleFlag
                      countryCode={selectedLang.country}
                      className="w-5 h-5"
                    />
                    <span className="text-sm font-semibold text-gray-800 dark:text-text-dark">
                      {selectedLang.name}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 dark:text-text-dark/50 transition-transform ${showLangList ? 'rotate-180' : ''}`}
                  />
                </div>

                {showLangList && (
                  <div className="absolute top-full left-0 w-full bg-white dark:bg-text-light border border-gray-100 rounded-lg shadow-xl mt-1 max-h-48 z-20 py-1 overflow-y-auto no-scrollbar">
                    {LANGUAGES.map((l) => (
                      <div
                        key={l.i18nCode}
                        onClick={() => handleLangSelect(l)}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-primary/5 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CircleFlag
                            countryCode={l.country}
                            className="w-5 h-5"
                          />
                          <span className="text-sm font-medium text-gray-700 dark:text-text-dark/90">
                            {l.name}
                          </span>
                        </div>
                        {selectedLang.i18nCode === l.i18nCode && (
                          <Check size={14} className="text-primary" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="mt-4 relative"
                onClick={(e) => e.stopPropagation()}
              >
                <label className="text-gray-700 dark:text-text-dark/80 text-xs font-bold uppercase tracking-wider block mb-1.5">
                  Currency
                </label>
                <div
                  onClick={() => {
                    setShowCurrList(!showCurrList)
                    setShowLangList(false)
                  }}
                  className="flex items-center justify-between w-full bg-gray-50 dark:bg-text-light/20 border border-gray-200 rounded-lg px-4 py-2.5 cursor-pointer hover:border-primary transition-all"
                >
                  <div className="flex items-center gap-3">
                    <CircleFlag
                      countryCode={selectedCurrency.country}
                      className="w-5 h-5"
                    />
                    <span className="text-sm font-semibold text-gray-800 dark:text-text-dark">
                      {selectedCurrency.code} - {selectedCurrency.name}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 dark:text-text-dark/50 transition-transform ${showCurrList ? 'rotate-180' : ''}`}
                  />
                </div>

                {showCurrList && (
                  <div className="absolute top-full left-0 w-full bg-white dark:bg-text-light border border-gray-100 rounded-lg shadow-xl mt-1 z-20 py-1 max-h-48 overflow-y-auto no-scrollbar">
                    {CURRENCIES.map((c) => (
                      <div
                        key={c.code}
                        onClick={() => handleCurrencySelect(c)}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-primary/5 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CircleFlag
                            countryCode={c.country}
                            className="w-5 h-5"
                          />
                          <span className="text-sm font-medium text-gray-700 dark:text-text-dark">
                            {c.code} - {c.name}
                          </span>
                        </div>
                        {selectedCurrency.code === c.code && (
                          <Check size={14} className="text-primary" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
                onClick={handleSaveSettings}
                className="w-full mt-6 bg-primary text-white font-saira font-bold py-1.75 cursor-pointer rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                Save Settings
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
