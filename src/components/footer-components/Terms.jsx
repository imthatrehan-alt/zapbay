import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Terms() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto py-20 px-10 font-narrow text-gray-700 dark:text-text-dark/70">
      <h1 className="text-3xl font-bold mb-10 font-saira text-primary lg:-ml-8 capitalize">
        {t('pages.footer.terms')}
      </h1>
      <p className="mb-6 italic text-sm">
        {t('pages.terms.last_updated')}
      </p>
      
      <div className="space-y-8">
        <p>
          {t('pages.terms.intro')}
        </p>
        
        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.terms.accounts')}
          </h3>
          <p className='ml-4'>
            {t('pages.terms.accounts_text')}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.terms.intellectual_property')}
          </h3>
          <p className='ml-4'>
            {t('pages.terms.ip_text')}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.terms.liability')}
          </h3>
          <p className='ml-4'>
            {t('pages.terms.liability_text')}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2 text-text-light dark:text-text-dark">
            {t('pages.terms.governing_law')}
          </h3>
          <p className='ml-4'>
            {t('pages.terms.law_text')}
          </p>
        </div>
      </div>
    </div>
  )
}