import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Truck,
  CreditCard,
  User,
  ShieldCheck,
  LifeBuoy,
  Mail,
  Phone,
  MessageSquare,
  ChevronRight,
  ChevronDown,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const helpCategories = [
  {
    id: 1,
    titleKey: 'shipping_delivery',
    icon: Truck,
    desc: 'Track orders and delivery times.',
    content:
      "Standard delivery takes 3-5 business days. International shipping may take up to 14 days. You can track your package in real-time using the tracking link sent to your email or via the 'Order History' page.",
  },
  {
    id: 2,
    titleKey: 'payments_pricing',
    icon: CreditCard,
    desc: 'Payment methods and billing.',
    content:
      "We accept all major Credit/Debit cards and digital wallets. All transactions are encrypted with SSL security. If your payment fails, please check your card's international transaction limit or contact your bank.",
  },
  {
    id: 3,
    titleKey: 'account_settings',
    icon: User,
    desc: 'Manage profile and security.',
    content:
      "You can update your email, password, and shipping addresses in the 'Account Settings' section. For security, we recommend enabling two-factor authentication if available.",
  },
  {
    id: 4,
    titleKey: 'returns_refunds',
    icon: LifeBuoy,
    desc: 'How to get your money back.',
    content:
      'Returns are accepted within 30 days of delivery. Items must be in original packaging. Once we receive the item, refunds are processed within 5-7 business days to your original payment method.',
  },
  {
    id: 5,
    titleKey: 'security_privacy',
    icon: ShieldCheck,
    desc: 'Data protection details.',
    content:
      'Your privacy is our priority. We never share your personal data with third parties for marketing. We use advanced firewalls and encryption to keep your shopping experience safe.',
  },
  {
    id: 6,
    titleKey: 'product_support',
    icon: Search,
    desc: 'Technical troubleshooting.',
    content:
      "Need help setting up your new gadget? Check the 'Specs' tab on the product page or contact our technical team for a step-by-step guide on installation and usage.",
  },
]

const popularArticles = [
  {
    q: 'How do I track my order status?',
    a: "Login to your account, go to 'Order History', and click on the 'Track' button next to your active order.",
  },
  {
    q: "What is ZapBay's return policy?",
    a: 'We offer a 30-day money-back guarantee for all unused products in their original condition.',
  },
  {
    q: 'How to change my shipping address?',
    a: "You can change your address before the order is packed. Go to 'Order Details' and click 'Edit Address'.",
  },
  {
    q: 'My payment failed but money was deducted',
    a: "Don't worry! This usually happens due to a bank sync error. The amount is typically reversed within 48 hours automatically.",
  },
  {
    q: 'Technical specs and product troubleshooting.',
    a: 'This usually happens due to a internet connecting error. and can be resolve with better network connection.',
  },
]

export default function HelpCenter() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCat, setActiveCat] = useState(null)
  const [activeArt, setActiveArt] = useState(null)

  return (
    <div className="w-full font-saira pb-20">
      <div className="bg-primary/5 dark:bg-primary/25 py-20 px-6 text-center border-b border-gray-100 dark:border-text-dark/5">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-text-light/70 dark:text-text-dark/90"
        >
          {t('pages.help_center.title')}
        </motion.h1>
        <div className="max-w-2xl mx-auto mt-8 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder={t('pages.help_center.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-lg font-narrow"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {helpCategories.map((cat) => (
            <div key={cat.id} className="flex flex-col">
              <motion.div
                onClick={() =>
                  setActiveCat(activeCat === cat.id ? null : cat.id)
                }
                whileHover={{ y: -2 }}
                className={`p-6 border rounded-3xl bg-white shadow-sm transition-all cursor-pointer group ${activeCat === cat.id ? 'border-primary ring-4 ring-primary/5' : 'border-gray-100 hover:shadow-md'}`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${activeCat === cat.id ? 'bg-primary text-white' : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white'}`}
                >
                  <cat.icon size={24} />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {t(`pages.help_center.${cat.titleKey}`)}
                    </h3>
                    <p className="text-gray-500 text-sm font-narrow leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-gray-300 transition-transform duration-300 ${activeCat === cat.id ? 'rotate-180 text-primary' : ''}`}
                  />
                </div>

                <AnimatePresence>
                  {activeCat === cat.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-6 mt-4 border-t border-gray-50">
                        <p className="text-sm text-gray-600 leading-relaxed font-narrow">
                          {cat.content}
                        </p>
                        <FeedbackSection />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-20">
          <div className="lg:col-span-2">
            <h2 className="text-2xl dark:text-text-dark font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              {t('pages.help_center.popular_articles')}
            </h2>
            <div className="space-y-3">
              {popularArticles.map((article, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border transition-all ${activeArt === i ? 'border-primary bg-primary/5' : 'border-gray-200 bg-white'}`}
                >
                  <div
                    onClick={() => setActiveArt(activeArt === i ? null : i)}
                    className="flex items-center justify-between p-5 cursor-pointer group"
                  >
                    <span
                      className={`font-medium transition-colors ${activeArt === i ? 'text-primary' : 'text-gray-700 dark:text-text-light'}`}
                    >
                      {article.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-gray-300 transition-all ${activeArt === i ? 'rotate-180 text-primary' : 'group-hover:text-primary'}`}
                    />
                  </div>
                  <AnimatePresence>
                    {activeArt === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <p className="text-gray-800 dark:text-text-dark text-sm leading-relaxed border-l-2 border-primary/20 pl-4">
                            {article.a}
                          </p>
                          <FeedbackSection />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 rounded-4xl p-8 text-white h-fit sticky top-24">
            <h2 className="text-2xl dark:text-text-dark/40 font-bold mb-2">
              {t('pages.help_center.still_need_help')}
            </h2>
            <p className="text-gray-400 text-sm font-narrow mb-8">
              {t('pages.help_center.still_text')}
            </p>
            <div className="space-y-6">
              <ContactItem
                icon={<Mail size={20} />}
                label={t('pages.help_center.email_us')}
                value="support@zapbay.com"
              />
              <ContactItem
                icon={<Phone size={20} />}
                label={t('pages.help_center.call_us')}
                value="+1 800 ZAP BAY"
              />
              <ContactItem
                icon={<MessageSquare size={20} />}
                label={t('pages.help_center.live_chat')}
                value="Start a conversation"
                isLink
              />
            </div>
            <button className="w-full mt-10 py-2 bg-primary text-text-light font-bold rounded-2xl hover:bg-primary/70 transition-all shadow-lg shadow-primary/20 cursor-pointer">
              {t('pages.help_center.contact_support')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const FeedbackSection = () => {
  const { t } = useTranslation()
  const [feedback, setFeedback] = useState(null)
  return (
    <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-end gap-4">
      <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wider italic">
        {t('pages.help_center.was_helpful')}
      </span>
      <div className="flex items-center gap-2">
        <AnimatePresence mode="wait">
          {feedback === null ? (
            <motion.div
              key="btns"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-2"
            >
              <button
                onClick={() => setFeedback('yes')}
                className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-green-500 hover:bg-green-50 transition-all cursor-pointer"
              >
                <ThumbsUp size={14} />
              </button>
              <button
                onClick={() => setFeedback('no')}
                className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer"
              >
                <ThumbsDown size={14} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="msg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 text-[12px] font-bold text-primary"
            >
              {feedback === 'yes' ? (
                <>
                  <Sparkles size={14} className="text-yellow-500" /> Thanks!
                </>
              ) : (
                <span className="text-gray-400">Noted.</span>
              )}
              <button
                onClick={() => setFeedback(null)}
                className="text-[9px] underline text-gray-300 ml-1"
              >
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

const ContactItem = ({ icon, label, value, isLink }) => (
  <div className="flex items-center gap-4">
    <div className="p-3 bg-white/10 rounded-2xl text-primary">{icon}</div>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
        {label}
      </p>
      <p
        className={`font-medium ${isLink ? 'text-primary cursor-pointer hover:underline' : ''}`}
      >
        {value}
      </p>
    </div>
  </div>
)