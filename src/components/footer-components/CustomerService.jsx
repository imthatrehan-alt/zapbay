import React from 'react'
import { motion } from 'framer-motion'
import {
  Headset,
  Truck,
  RotateCcw,
  ShieldCheck,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  ChevronRight,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function CustomerService() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleLiveSupport = () => {
    window.dispatchEvent(new CustomEvent('open-chat'))
  }

  const quickActions = [
    {
      title: t('pages.customer_service.track_order'),
      icon: Truck,
      path: '/history',
      color: 'bg-blue-500',
    },
    {
      title: t('pages.customer_service.start_return'),
      icon: RotateCcw,
      path: '/returns',
      color: 'bg-orange-500',
    },
    {
      title: t('pages.customer_service.warranty_claims'),
      icon: ShieldCheck,
      path: '/warranty',
      color: 'bg-green-500',
    },
    {
      title: t('pages.customer_service.live_support'),
      icon: MessageCircle,
      path: '#',
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="w-full font-saira pb-20">
      <div className="bg-primary/10 dark:bg-primary/25 py-20 px-6 text-center text-black/70 dark:text-text-dark/90 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10"
        >
          <div className="w-20 h-20 bg-primary/80 text-white dark:text-text-dark backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Headset size={40} strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            {t('pages.customer_service.title')}
          </h1>
          <p className="text-black/80 dark:text-text-dark/70 mt-4 max-w-xl mx-auto font-narrow text-lg">
            {t('pages.customer_service.intro')}
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              onClick={() => {
                if (action.path === '#') {
                  handleLiveSupport()
                } else if (action.path) {
                  navigate(action.path)
                }
              }}
              className="bg-white p-6 rounded-3xl shadow-xl shadow-black/5 border border-gray-100 cursor-pointer flex flex-col items-center text-center group"
            >
              <div
                className={`w-12 h-12 ${action.color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg transition-transform group-hover:scale-110`}
              >
                <action.icon size={24} />
              </div>
              <h3 className="font-bold text-gray-800">{action.title}</h3>
              <span className="text-primary text-xs font-bold mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {t('pages.customer_service.click_here')}
                <ChevronRight size={14} />
              </span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-text-dark flex items-center gap-3">
              {t('pages.customer_service.direct_contact')}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              <ContactCard
                icon={<Mail className="text-primary" />}
                title={t('pages.customer_service.email_support')}
                value="support@zapbay.com"
                desc="Response within 24 hours"
              />
              <ContactCard
                icon={<Phone className="text-primary" />}
                title={t('pages.customer_service.phone_support')}
                value="+1 800 ZAP BAY"
                desc="Mon - Fri, 9am - 6pm"
              />
              <ContactCard
                icon={<Clock className="text-primary" />}
                title={t('pages.customer_service.working_hours')}
                value="24/7 Online Portal"
                desc="Automated help always available"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-text-light p-8 rounded-4xl border border-gray-100 dark:border-text-dark/20 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-text-dark mb-6">
              {t('pages.customer_service.promise')}
            </h2>
            <div className="space-y-6">
              <PromiseItem
                title="100% Authentic Products"
                desc="Every item on ZapBay is sourced directly from official brand distributors."
              />
              <PromiseItem
                title="Secure Transactions"
                desc="Your data is protected with industry-leading SSL encryption and secure payment gateways."
              />
              <PromiseItem
                title="Dedicated Tech Experts"
                desc="Our team consists of tech enthusiasts who understand your gear as much as you do."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ContactCard = ({ icon, title, value, desc }) => (
  <div className="bg-white dark:bg-text-light p-3 rounded-2xl border border-gray-100 dark:border-text-dark/20 flex items-center gap-5 hover:border-primary/30 transition-all shadow-sm">
    <div className="p-3 bg-gray-50 rounded-xl">{icon}</div>
    <div>
      <h4 className="text-xs font-bold text-primary uppercase tracking-widest">
        {title}
      </h4>
      <p className="text-lg font-bold text-gray-800 dark:text-text-dark leading-tight">{value}</p>
      <p className="text-sm text-gray-500 dark:text-text-dark/50 font-narrow">{desc}</p>
    </div>
  </div>
)

const PromiseItem = ({ title, desc }) => (
  <div className="flex gap-4">
    <div className="mt-1">
      <ShieldCheck className="text-primary" size={20} />
    </div>
    <div>
      <h4 className="font-bold text-primary">{title}</h4>
      <p className="text-sm text-gray-500 font-narrow leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
)