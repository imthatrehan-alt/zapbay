import React from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const CategoryMegaMenu = ({ data, brands, products, setActiveTab, slug }) => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  if (!data) return null

  const categorySlug = slug
  const i18nSlug = slug?.replace(/-/g, '_')

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="absolute top-full left-0 right-0 z-100 mx-auto flex w-full max-w-[95%] overflow-hidden rounded-b-3xl bg-white dark:bg-gray-900 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 dark:border-gray-700"
    >
      <div className="flex w-1/3 justify-between px-4 py-2 border-r border-gray-100 dark:border-gray-700">
        <div className="flex flex-col gap-3 w-[32%]">
          <h3 className="font-saira font-bold text-gray-900 dark:text-text-dark text-lg border-b dark:border-gray-700 pb-1">
            {t('pages.mega_menu.top_brands')}
          </h3>
          <ul className="flex flex-col gap-2">
            {brands.slice(0, 6).map((brand, i) => (
              <Link
                onClick={() => setActiveTab(null)}
                to={`/brand/${brand}`}
                key={i}
                className="text-gray-600 dark:text-text-dark hover:text-primary hover:text-[15px] cursor-pointer text-sm font-medium transition-colors truncate"
              >
                {brand}
              </Link>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 w-[68%] pl-4">
          <h3 className="font-saira font-bold text-gray-900 dark:text-text-dark text-lg border-b dark:border-gray-700 pb-1">
            {t('pages.mega_menu.trending_products')}
          </h3>
          <ul className="flex flex-col gap-2">
            {products.slice(0, 12).map((product, i) => (
              <Link
                to={`/products/${product.name.replace(/\s+/g, '-')}`}
                onClick={() => {
                  setActiveTab(null)
                  window.scrollTo(0, 0)
                }}
                key={i}
                className="text-gray-600 dark:text-text-dark hover:text-primary font-narrow hover:text-[15px] cursor-pointer text-sm font-medium transition-colors max-w-40 truncate"
              >
                {product.name}
              </Link>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex-1 pl-6">
        <div
          className={`relative flex h-full min-h-80 w-full items-center justify-between overflow-hidden rounded-3xl ${data.bgColor} p-8`}
        >
          <div className="z-10 flex max-w-62 flex-col items-start gap-3">
            <div className="-translate-y-10">
              <h1
                className={`text-2xl font-bold tracking-tight text-${data.textColor} whitespace-nowrap`}
              >
                {t(`pages.mega_menu.title_${i18nSlug}`)}
              </h1>
              <p
                className={`mt-2 text-lg w-40 leading-tight font-narrow text-${data.textColor} whitespace-break-spaces`}
              >
                {t(`pages.mega_menu.desc_${i18nSlug}`)}
              </p>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setActiveTab(null)
                window.scrollTo(0, 0)
                navigate(`/category/${categorySlug}`)
              }}
              className={`mt-2 cursor-pointer rounded-full border border-${data.textColor} px-6 py-2 text-sm text-${data.textColor} font-semibold transition duration-300 hover:bg-[#0B1530] hover:text-white`}
            >
              {t('pages.mega_menu.explore_now')}
            </motion.button>
          </div>

          <div className="relative z-10 flex items-center gap-2 select-none">
            <div className="h-30 w-30 shrink-0 translate-x-10 relative z-30 -translate-y-4 -rotate-6 transform overflow-hidden rounded-3xl bg-white shadow-xl md:h-45 md:w-45">
              <img
                src={data.images[0]}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-30 w-30 shrink-0 translate-x-2 relative z-20 -translate-y-1 rotate-6 transform overflow-hidden rounded-3xl bg-white/20 shadow-xl md:h-45 md:w-45">
              <img
                src={data.images[1]}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-30 w-30 shrink-0 -translate-x-6 translate-y-4 relative z-10 -rotate-6 transform overflow-hidden rounded-3xl bg-white/10 shadow-xl md:h-45 md:w-45">
              <img
                src={data.images[2]}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CategoryMegaMenu
