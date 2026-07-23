import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Returns() {
  const { t } = useTranslation()

  return (
    <div className="max-w-4xl mx-auto py-20 px-10 font-saira leading-relaxed">
      <h1 className="text-4xl font-bold mb-8 text-primary lg:-ml-8">
        {t('pages.footer.link_returns')}
      </h1>

      <div className="space-y-8 text-gray-600 dark:text-text-dark/60">
        <section>
          <li className="text-xl font-bold text-text-light/90 dark:text-text-dark/90 mb-3">
            {t('pages.returns.30_day')}
          </li>
          <p className="text-md font-narrow">
            {t('pages.returns.30_day_text')}
          </p>
        </section>

        <section>
          <li className="text-xl font-bold text-text-light/90 dark:text-text-dark/90 mb-3">
            {t('pages.returns.conditions')}
          </li>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-xl hover:border-primary">
              <h4 className="font-bold text-primary mb-1">
                {t('pages.returns.original_packaging')}
              </h4>
              <p className="text-sm font-narrow">
                Items must be returned in their original box with all
                accessories and manuals.
              </p>
            </div>
            <div className="p-4 border border-gray-200 rounded-xl hover:border-primary">
              <h4 className="font-bold text-primary mb-1">
                {t('pages.returns.unused')}
              </h4>
              <p className="text-sm font-narrow">
                The product must not show signs of usage and all security seals
                must be intact.
              </p>
            </div>
          </div>
        </section>

        <section>
          <li className="text-xl font-bold text-text-light/90 dark:text-text-dark/90 mb-3">
            {t('pages.returns.refund_process')}
          </li>
          <p className="text-md font-narrow">
            {t('pages.returns.refund_text')}
          </p>
        </section>

        <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
          <h2 className="text-lg font-bold text-primary mb-2">
            {t('pages.returns.faster_exchange')}
          </h2>
          <p className="text-md font-narrow">
            {t('pages.returns.faster_text')}
          </p>
        </div>
      </div>
    </div>
  )
}