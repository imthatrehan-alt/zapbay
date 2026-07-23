import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown,
  HelpCircle,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const faqsData = [
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping takes 3-5 business days, while international shipping can take 7-14 days depending on your location.',
  },
  {
    q: 'Can I return a product?',
    a: 'Yes, we have a 30-day return policy for all unused items in their original packaging.',
  },
  {
    q: 'Are the products under warranty?',
    a: 'Most of our electronic products come with a 1-year or 2-year official brand warranty.',
  },
  {
    q: 'How can I track my order?',
    a: "Once your order is placed, you can use your Order ID in the 'Track Order' section of your profile.",
  },
  {
    q: 'Do you ship to my country?',
    a: 'ZapBay ships to over 50 countries worldwide, including Pakistan, USA, UK, and UAE. Shipping costs are calculated at checkout.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major Credit/Debit cards (Visa, Mastercard, American Express) and provide secure SSL encrypted transactions.',
  },
  {
    q: 'Can I cancel my order?',
    a: 'Orders can be cancelled within 2 hours of placement. After that, the packing process begins and cancellation may not be possible.',
  },
]

export default function FAQ() {
  const [active, setActive] = useState(null)
const { t } = useTranslation()
  return (
    <div className="max-w-3xl mx-auto py-10 px-6 font-saira">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-2">
          <HelpCircle className="text-primary" size={34} />
        </div>
        <h1 className="text-4xl font-bold text-text-light dark:text-text-dark font-saira">
          {t('pages.faq.title')}
        </h1>
        <p className="text-gray-400 dark:text-text-dark/40 mt-2 font-narrow text-lg">
          {t('pages.faq.desc')}
        </p>
      </motion.div>

      <div className="space-y-4">
        {faqsData.map((faq, i) => (
          <FAQItem
            key={i}
            faq={faq}
            isOpen={active === i}
            onClick={() => setActive(active === i ? null : i)}
          />
        ))}
      </div>
    </div>
  )
}

const FAQItem = ({ faq, isOpen, onClick }) => {
  const [feedback, setFeedback] = useState(null)
const { t } = useTranslation()
  return (
    <div
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-primary shadow-lg shadow-primary/5' : 'border-gray-200 dark:border-gray-500'}`}
    >
      <button
        onClick={onClick}
        className={`w-full p-5 flex justify-between items-center transition-colors ${isOpen ? 'bg-primary/5' : 'bg-white dark:bg-black/30 hover:bg-gray-50 hover:dark:bg-text-light/30'}`}
      >
        <span
          className={`font-bold text-left ${isOpen ? 'text-primary' : 'text-gray-800 dark:text-text-dark'}`}
        >
          {faq.q}
        </span>
        <ChevronDown
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-400'}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white dark:bg-text-dark/20"
          >
            <div className="p-6 pt-2">
              <p className="text-gray-700 dark:text-text-dark/90 leading-relaxed border-l-2 border-primary/20 pl-4">
                {faq.a}
              </p>
              <div className="mt-8 pt-4 border-t border-gray-100 dark:border-text-dark/40 flex flex-col sm:flex-row items-center justify-end gap-5">
                <span className="text-sm font-medium text-gray-500 dark:text-text-dark/50 italic">
                  {t('pages.help_center.was_helpful')}
                </span>

                <div className="flex items-center gap-3">
                  <AnimatePresence mode="wait">
                    {feedback === null ? (
                      <motion.div
                        key="buttons"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-2"
                      >
                        <button
                          onClick={() => setFeedback('liked')}
                          className="flex items-center gap-2 px-4 py-1.5 cursor-pointer rounded-full border border-gray-200 text-gray-500 hover:border-green-500 hover:text-green-500 transition-all group"
                        >
                          <ThumbsUp
                            size={16}
                            className="group-hover:-rotate-12 transition-transform"
                          />
                          <span className="text-xs font-bold">{t('pages.faq.yes')}</span>
                        </button>
                        <button
                          onClick={() => setFeedback('disliked')}
                          className="flex items-center gap-2 px-4 py-1.5 cursor-pointer rounded-full border border-gray-200 text-gray-500 hover:border-red-500 hover:text-red-500 transition-all group"
                        >
                          <ThumbsDown
                            size={16}
                            className="group-hover:rotate-12 transition-transform"
                          />
                          <span className="text-xs font-bold">{t('pages.faq.no')}</span>
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="thanks"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2 text-primary font-bold text-sm"
                      >
                        {feedback === 'liked' ? (
                          <>
                            <motion.div
                              animate={{
                                rotate: [0, -20, 20, 0],
                                scale: [1, 1.2, 1],
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <Sparkles size={18} className="text-yellow-500" />
                            </motion.div>
                            {t('pages.faq.thanks')}
                          </>
                        ) : (
                          <span className="text-gray-400">
                            {t('pages.faq.try_improve')}
                          </span>
                        )}
                        <button
                          onClick={() => setFeedback(null)}
                          className="ml-2 text-[10px] uppercase tracking-widest text-gray-300 hover:text-primary underline"
                        >
                          {t('pages.faq.undo')}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
