import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, ChevronDown, Check, ChevronUp } from 'lucide-react'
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

export default function AccordionLangCurrency() {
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

  const listRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (listRef.current && !listRef.current.contains(event.target)) {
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

  const handleSaveSettings = () => {
    i18n.changeLanguage(selectedLang.i18nCode)
    localStorage.setItem('i18nextLng', selectedLang.i18nCode)
    localStorage.setItem('currency', selectedCurrency.code)
    setIsOpen(false)
    window.location.reload()
  }

  return (
    <div
      className={`relative flex flex-col rounded-xl border transition-all duration-300 overflow-hidden shadow-sm ${
        isOpen ? 'border-primary/20 bg-white dark:bg-[#1A1A1E]' : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1A1A1E]'
      }`}
    >
      <div
        onClick={() => {
          setIsOpen(!isOpen)
          setShowLangList(false)
          setShowCurrList(false)
        }}
        className={`flex items-center justify-between px-4 py-3.5 cursor-pointer select-none transition-colors ${
          isOpen ? 'text-primary' : 'text-gray-800 hover:bg-gray-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <Globe size={20} className={isOpen ? 'text-primary' : 'text-blue-400'} />
          <span className="font-medium text-gray-800 dark:text-white font-narrow">Language & Currencies</span>
        </div>
        {isOpen ? (
          <ChevronUp size={20} className="text-primary transition-transform" />
        ) : (
          <ChevronDown size={20} className="text-gray-400 transition-transform" />
        )}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div ref={listRef} className="p-4 pt-0 bg-primary/15 dark:bg-primary/5 border-t border-orange-100 flex flex-col gap-4">
              
              <div className="relative">
                <label className="text-xs mt-4 font-bold font-saira text-gray-500 dark:text-text-dark/80 uppercase tracking-wider block mb-1.5">
                  Language
                </label>
                <div
                  onClick={() => {
                    setShowLangList(!showLangList)
                    setShowCurrList(false)
                  }}
                  className="flex items-center justify-between w-full font-narrow bg-white border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:border-primary transition-all"
                >
                  <div className="flex items-center gap-3">
                    <CircleFlag countryCode={selectedLang.country} className="w-5 h-5" />
                    <span className="text-sm font-semibold text-gray-800">
                      {selectedLang.name}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${showLangList ? 'rotate-180' : ''}`}
                  />
                </div>

                {showLangList && (
                  <div className="absolute top-full left-0 w-full bg-white font-saira border border-gray-200 rounded-lg shadow-xl mt-1 max-h-48 z-20 py-1 overflow-y-auto no-scrollbar">
                    {LANGUAGES.map((l) => (
                      <div
                        key={l.i18nCode}
                        onClick={() => handleLangSelect(l)}
                        className="flex items-center justify-between px-4 py-2 hover:bg-primary/5 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CircleFlag countryCode={l.country} className="w-5 h-5" />
                          <span className="text-sm font-medium text-gray-700">{l.name}</span>
                        </div>
                        {selectedLang.i18nCode === l.i18nCode && (
                          <Check size={14} className="text-primary" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <label className="text-xs font-bold font-saira text-gray-500 dark:text-text-dark/80 uppercase tracking-wider block mb-1.5">
                  Currency
                </label>
                <div
                  onClick={() => {
                    setShowCurrList(!showCurrList)
                    setShowLangList(false)
                  }}
                  className="flex items-center justify-between font-narrow w-full bg-white border border-gray-200 rounded-lg px-3 py-2 cursor-pointer hover:border-primary transition-all"
                >
                  <div className="flex items-center gap-3">
                    <CircleFlag countryCode={selectedCurrency.country} className="w-5 h-5" />
                    <span className="text-sm font-semibold text-gray-800">
                      {selectedCurrency.code} - {selectedCurrency.name}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform ${showCurrList ? 'rotate-180' : ''}`}
                  />
                </div>

                {showCurrList && (
                  <div className="absolute top-full font-saira left-0 w-full bg-white border border-gray-200 rounded-lg shadow-xl mt-1 max-h-48 z-20 py-1 overflow-y-auto no-scrollbar">
                    {CURRENCIES.map((c) => (
                      <div
                        key={c.code}
                        onClick={() => handleCurrencySelect(c)}
                        className="flex items-center justify-between px-4 py-2 hover:bg-primary/5 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <CircleFlag countryCode={c.country} className="w-5 h-5" />
                          <span className="text-sm font-medium text-gray-700">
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
                className="w-full mt-2 bg-primary text-white font-saira font-bold py-2 cursor-pointer rounded-lg shadow-md hover:bg-primary/90 transition-all"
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