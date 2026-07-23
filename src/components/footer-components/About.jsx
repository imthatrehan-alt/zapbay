import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Globe, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()
  return (
    <div className="w-full font-saira">
      <div className="bg-primary/5 dark:bg-primary/25 py-16 px-10 text-center">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl font-bold text-text-light dark:text-text-dark"
        >
          {t('pages.footer.link_about')} ZapBay
        </motion.h1>
        <p className="text-2xl text-gray-400 dark:text-text-dark/60 font-narrow mt-4 max-w-2xl mx-auto">
          Your global destination for cutting-edge technology and premium
          electronics since 2025.
        </p>
      </div>

      <div className="max-w-6xl mx-auto py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl dark:text-text-dark font-bold mb-6">
            {t('pages.about.mission')}
          </h2>
          <p className="text-gray-600 dark:text-text-dark/60 leading-relaxed mb-4">
            {t('pages.about.text_1')}
          </p>
          <p className="text-gray-600 dark:text-text-dark/60 leading-relaxed">
            {t('pages.about.text_2')}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-gray-50 shadow-sm rounded-2xl text-center border border-gray-50 hover:border-primary">
            <Zap className="mx-auto text-primary mb-2" size={32} />
            <h4 className="font-bold">{t('pages.about.fast_delivery')}</h4>
          </div>
          <div className="p-6 bg-gray-50 shadow-sm rounded-2xl text-center border border-gray-50 hover:border-primary">
            <ShieldCheck className="mx-auto text-primary mb-2" size={32} />
            <h4 className="font-bold">{t('pages.about.100_original')}</h4>
          </div>
          <div className="p-6 bg-gray-50 shadow-sm rounded-2xl text-center border border-gray-50 hover:border-primary">
            <Globe className="mx-auto text-primary mb-2" size={32} />
            <h4 className="font-bold">{t('pages.about.global_reach')}</h4>
          </div>
          <div className="p-6 bg-gray-50 shadow-sm rounded-2xl text-center border border-gray-50 hover:border-primary">
            <Users className="mx-auto text-primary mb-2" size={32} />
            <h4 className="font-bold">{t('pages.about.24_7_support')}</h4>
          </div>
        </div>
      </div>
    </div>
  )
}
