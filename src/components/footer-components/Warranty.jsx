import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Warranty() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl mx-auto py-20 px-10 font-saira leading-relaxed">
      <h1 className="text-4xl font-bold mb-8 text-primary lg:-ml-12">
        {t('pages.warranty.info')}
      </h1>

      <div className="space-y-8 text-gray-600 dark:text-text-dark/60">
        <section>
          <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-3">
            {t('pages.warranty.standard')}
          </h2>
          <p>
            {t('pages.warranty.standard_text')}
          </p>
        </section>

        <section className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
          <h2 className="text-xl font-bold text-text-light mb-3">
            {t('pages.warranty.covered')}
          </h2>
          <ul className="list-check ml-5 space-y-2 dark:text-text-light/80">
            <li>{t('pages.warranty.covered_1')}</li>
            <li>{t('pages.warranty.covered_2')}</li>
            <li>{t('pages.warranty.covered_3')}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-3">
            {t('pages.warranty.not_covered')}
          </h2>
          <ul className="list-disc ml-5 space-y-2">
            <li>{t('pages.warranty.not_covered_1')}</li>
            <li>{t('pages.warranty.not_covered_2')}</li>
            <li>
              {t('pages.warranty.not_covered_3')}
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
            {t('pages.warranty.claim')}
          </h2>
          <p>
            {t('pages.warranty.claim_text', { orderId: 'Order Id' })}
          </p>
        </section>
      </div>
    </div>
  )
}