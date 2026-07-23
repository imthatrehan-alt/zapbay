import React from 'react'
import { useTranslation } from 'react-i18next'

export default function PrivacyPolicy() {
  const { t } = useTranslation()
  return (
    <div className="max-w-4xl mx-auto py-20 px-10 font-narrow text-gray-700 dark:text-text-dark/70">
      <h1 className="text-3xl font-bold mb-10 font-saira text-primary lg:-ml-8">
        {t('pages.footer.privacy_policy')}
      </h1>
      <p className="mb-6 italic text-sm">{t('pages.privacy.last_updated')}</p>

      <div className="space-y-8">
        <p>
          {t('pages.privacy.intro')}
        </p>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.privacy.section_1')}
          </h3>
          <ul className="list-disc ml-5 space-y-2">
            <li>
              <strong>Personal Data:</strong> Name, email address, and shipping
              details provided during checkout.
            </li>
            <li>
              <strong>Payment Info:</strong> Encrypted transaction data (we do
              not store full card numbers).
            </li>
            <li>
              <strong>Usage Data:</strong> IP addresses and browser types
              collected via cookies.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.privacy.section_2')}
          </h3>
          <p>
            We implement industry-standard SSL encryption to protect your data
            during transmission. Your information is stored in secure servers
            with restricted access.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.privacy.section_3')}
          </h3>
          <p>
            We do not sell your data. We only share necessary information with
            logistics partners (to deliver your order) and payment processors.
          </p>
        </div>
      </div>
    </div>
  )
}
