import React, { useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ZapBayLogo from '../../assets/animations/ZapBayLogo'
import { SiFacebook, SiInstagram, SiTiktok, SiX } from 'react-icons/si'
import { Globe, Mail, Phone } from 'lucide-react'
import { Home, Box, Flame, CartLarge } from '@solar-icons/react'
import ThemeToggle from '../footer-components/ThemeToggle'
import LangCurrencySettings from '../footer-components/LangCurrencySettings'
import { Link, NavLink, useNavigate, useOutletContext } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ThemeContext } from '../../context/ThemeContext'
import Avatar from '../reusable-components/Avatar'

export default function Footer({
  firstName,
  lastName,
  currentUser,
  setCurrentUser,
}) {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { isDark } = useContext(ThemeContext)

  return (
    <div className="pb-13 lg:pb-0">
      <div className="relative flex justify-center items-center flex-col w-full bg-primary p-6 py-14 lg:py-14 lg:p-14 gap-y-2">
        <div className="absolute top-2 left-5 flex justify-start items-center gap-3 w-full">
          <LangCurrencySettings dropdownClassName="z-[70] w-70 top-8 -left-2" />
          <ThemeToggle />
        </div>
        <h2 className="font-saira font-bold tracking-normal text-white text-[22px] lg:text-[26px]">
          {t('pages.footer.stay_in_loop')}
        </h2>
        <p className="font-narrow text-[18px] text-center lg:text-[24px] text-white -mt-2">
          {t('pages.footer.exclusive_deals')}
        </p>
        <div className="flex justify-center items-center w-full gap-2 mt-2">
          <input
            type="email"
            id="email"
            placeholder="abc@domain.com"
            className="w-[80%] lg:w-[50%] h-8 lg:h-10 border-[1.5px] bg-white border-white rounded-lg pl-6"
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            className="px-4 py-1.25 lg:py-1.75 cursor-pointertext-[22px] text-[12px] lg:text-[16px] border-[1.5px] select-none border-black rounded-lg font-saira font-bold text-bg-light hover:bg-bg-light hover:text-text-light hover:border-text-dark"
          >
            {t('pages.footer.subscribe_btn')}
          </motion.button>
        </div>
      </div>
      <div className="bg-white dark:bg-bg-dark flex flex-col w-full">
        <div className="bg-white dark:bg-bg-dark flex justify-evenly lg:flex-row flex-col items-center px-6 py-8">
          <div className="flex flex-col justify-center items-center gap-y-3 mb-6 lg:mb-0">
            <span className="pl-4 translate-x-1.75 lg:translate-x-0">
              <ZapBayLogo textColor={isDark ? '#f8f9fa' : '#1e1e3a'} />
            </span>
            <p className="text-text-light dark:text-text-dark font-narrow font-semibold text-[18px] -mt-3">
              {t('pages.footer.tagline')}
            </p>
            <div className="flex justify-center items-center gap-6 mt-2">
              <SiInstagram
                onClick={() =>
                  window.open(
                    'https://www.instagram.com/versebyrehan/',
                    '_blank',
                  )
                }
                className="text-[22px] text-primary hover:text-primary/60 cursor-pointer"
              />
              <SiFacebook
                onClick={() =>
                  window.open('https://www.facebook.com/imthatrehan/', '_blank')
                }
                className="text-[22px] text-primary hover:text-primary/60 cursor-pointer"
              />
              <SiTiktok
                onClick={() =>
                  window.open('https://www.tiktok.com/@imthatrehan/', '_blank')
                }
                className="text-[22px] text-primary hover:text-primary/60 cursor-pointer"
              />
              <SiX
                onClick={() =>
                  window.open('https://x.com/imthatrehan/', '_blank')
                }
                className="text-[22px] text-primary hover:text-primary/60 cursor-pointer"
              />
            </div>
          </div>
          <div className="hidden lg:flex flex-col justify-center items-center gap-y-3">
            <h1 className="text-text-light dark:text-text-dark font-narrow font-bold text-[18px]">
              {t('pages.footer.quick_links')}
            </h1>
            <div className="flex flex-col justify-start items-start gap-y-2">
              <p
                onClick={() => {
                  navigate('/')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_home')}
              </p>
              <p
                onClick={() => {
                  navigate('/products')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_products')}
              </p>
              <p
                onClick={() => {
                  navigate('/flash-deals')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_deals')}
              </p>
              <p
                onClick={() => {
                  navigate('/about')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_about')}
              </p>
              <p
                onClick={() => {
                  navigate('/blog')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_blog')}
              </p>
            </div>
          </div>
          <div className="hidden lg:flex flex-col justify-center items-center gap-y-3">
            <h1
              onClick={() => {
                navigate('/customer-service')
                window.scrollTo(0, 0)
              }}
              className="text-text-light dark:text-text-dark font-narrow font-bold text-[18px] cursor-pointer hover:underline"
            >
              {t('pages.footer.customer_service')}
            </h1>
            <div className="flex flex-col justify-start items-start gap-y-2">
              <p
                onClick={() => {
                  navigate('/returns')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_returns')}
              </p>
              <p
                onClick={() => {
                  navigate('/warranty')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_warranty')}
              </p>
              <p
                onClick={() => {
                  navigate('/faq')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_faq')}
              </p>
              <p
                onClick={() => {
                  navigate('/history')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_track_order')}
              </p>
              <p
                onClick={() => {
                  navigate('/help-center')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline"
              >
                {t('pages.footer.link_help_center')}
              </p>
            </div>
          </div>
          <div className="hidden lg:flex flex-col justify-center items-center gap-y-3">
            <h1 className="text-text-light dark:text-text-dark font-narrow font-bold text-[18px]">
              {t('pages.footer.contact')}
            </h1>
            <div className="flex flex-col justify-start items-start gap-y-2">
              <div className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline">
                <div className="flex justify-center items-center gap-2">
                  <Mail size={14} />
                  <Link to="mailto:support@zapbay.com">support@zapbay.com</Link>
                </div>
              </div>
              <div className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[16px] text-start cursor-pointer hover:underline">
                <div className="flex justify-center items-center gap-2">
                  <Phone size={14} />
                  <Link to="mailto:+1 800 ZAP BAY">+1 800 ZAP BAY</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-evenly lg:hidden flex-row items-center gap-5">
            <div className="flex flex-col justify-center items-center gap-y-3">
              <h1 className="text-text-light dark:text-text-dark font-narrow font-bold text-[15px] lg:text-[18px]">
                {t('pages.footer.quick_links')}
              </h1>
              <div className="flex flex-col justify-start items-start gap-y-2">
                <p
                  onClick={() => {
                    navigate('/')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_home')}
                </p>
                <p
                  onClick={() => {
                    navigate('/products')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_products')}
                </p>
                <p
                  onClick={() => {
                    navigate('/flash-deals')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_deals')}
                </p>
                <p
                  onClick={() => {
                    navigate('/about')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_about')}
                </p>
                <p
                  onClick={() => {
                    navigate('/blog')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_blog')}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center items-center gap-y-3">
              <h1
                onClick={() => {
                  navigate('/customer-service')
                  window.scrollTo(0, 0)
                }}
                className="text-text-light dark:text-text-dark font-narrow font-bold text-[15px] lg:text-[18px] cursor-pointer hover:underline"
              >
                {t('pages.footer.customer_service')}
              </h1>
              <div className="flex flex-col justify-start items-start gap-y-2">
                <p
                  onClick={() => {
                    navigate('/returns')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_returns')}
                </p>
                <p
                  onClick={() => {
                    navigate('/warranty')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_warranty')}
                </p>
                <p
                  onClick={() => {
                    navigate('/faq')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_faq')}
                </p>
                <p
                  onClick={() => {
                    navigate('/history')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_track_order')}
                </p>
                <p
                  onClick={() => {
                    navigate('/help-center')
                    window.scrollTo(0, 0)
                  }}
                  className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline"
                >
                  {t('pages.footer.link_help_center')}
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center items-center gap-y-3">
              <h1 className="text-text-light dark:text-text-dark font-narrow font-bold text-[15px] lg:text-[18px]">
                {t('pages.footer.contact')}
              </h1>
              <div className="flex flex-col justify-start items-start gap-y-2">
                <div className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline">
                  <div className="flex justify-center items-center gap-2">
                    <Mail size={14} />
                    <Link to="mailto:support@zapbay.com">
                      support@zapbay.com
                    </Link>
                  </div>
                </div>
                <div className="text-text-light/60 dark:text-text-dark/60 font-narrow font-semibold text-[13px] lg:text-[16px] text-start cursor-pointer hover:underline">
                  <div className="flex justify-center items-center gap-2">
                    <Phone size={14} />
                    <Link to="mailto:+1 800 ZAP BAY">+1 800 ZAP BAY</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center mb-2 px-4 border-t-gray-800 border-t">
          <span className="text-gray-500 dark:text-text-dark/80 text-[11px] lg:text-[14px] text-start font-narrow lg:pl-6 mt-0.75">
            © 2025 ZapBay. All rights reserved.
          </span>
          <div className="flex justify-center items-center gap-4 lg:pr-6 mt-0.75 text-[13px] lg:text-[16px]">
            <span
              onClick={() => {
                navigate('/privacy-policy')
                window.scrollTo(0, 0)
              }}
              className="text-gray-500 dark:text-text-dark/80 font-narrow cursor-pointer hover:underline"
            >
              {t('pages.footer.privacy_policy')}
            </span>
            <span
              onClick={() => {
                navigate('/terms')
                window.scrollTo(0, 0)
              }}
              className="text-gray-500 dark:text-text-dark/80 font-narrow cursor-pointer hover:underline"
            >
              {t('pages.footer.terms')}
            </span>
          </div>
        </div>
      </div>

      <div className="fixed z-99999 bottom-0 left-0 w-full flex lg:hidden justify-around gap-0 items-center py-0.5  bg-bg-light/60 dark:bg-bg-dark/60 backdrop-blur-xl supports-backdrop-filter:bg-bg-light/45 border-b border-white/20 shadow-[0_-8px_52px_rgba(0,0,0,0.08)]">
        <NavLink
          to="/"
          onClick={() => {
            window.scrollTo(0, 0)
          }}
          className={({ isActive }) =>
            `flex justify-center items-center flex-col font-saira text-[12px] mt-1 transition-colors ${
              isActive ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Home
                size={24}
                weight={isActive ? 'Bold' : 'Linear'}
                className={isActive ? 'text-primary' : ''}
              />
              <span className="-mt-px">Home</span>
            </>
          )}
        </NavLink>
        <NavLink
          to="/products"
          onClick={() => {
            window.scrollTo(0, 0)
          }}
          className={({ isActive }) =>
            `flex justify-center items-center flex-col font-saira text-[12px] mt-1 transition-colors ${
              isActive ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Box
                size={24}
                weight={isActive ? 'Bold' : 'Linear'}
                className={isActive ? 'text-primary' : ''}
              />
              <span className="-mt-px">products</span>
            </>
          )}
        </NavLink>
        <NavLink
          to="/flash-deals"
          onClick={() => {
            window.scrollTo(0, 0)
          }}
          className={({ isActive }) =>
            `flex justify-center items-center flex-col font-saira text-[12px] mt-1 transition-colors ${
              isActive ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Flame
                size={24}
                weight={isActive ? 'Bold' : 'Linear'}
                className={isActive ? 'text-primary' : ''}
              />
              <span className="-mt-px">Deals</span>
            </>
          )}
        </NavLink>
        <NavLink
          to="/cart"
          onClick={() => {
            window.scrollTo(0, 0)
          }}
          className={({ isActive }) =>
            `flex justify-center items-center flex-col font-saira text-[12px] mt-1 transition-colors ${
              isActive ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <CartLarge
                size={24}
                weight={isActive ? 'Bold' : 'Linear'}
                className={isActive ? 'text-primary' : ''}
              />
              <span className="-mt-px">Cart</span>
            </>
          )}
        </NavLink>
        <NavLink
          to="/account"
          onClick={() => {
            window.scrollTo(0, 0)
          }}
          className={({ isActive }) =>
            `flex justify-center items-center flex-col font-saira text-[12px] mt-1 transition-colors ${
              isActive ? 'text-primary' : 'text-text-light dark:text-text-dark'
            }`
          }
        >
          <Avatar
            firstName={firstName}
            lastName={lastName}
            size="w-7 h-7"
            bgColor={currentUser?.avatarBg}
            textColor={currentUser?.avatarText}
          />
          <span className="-mt-px">Account</span>
        </NavLink>
      </div>
    </div>
  )
}
