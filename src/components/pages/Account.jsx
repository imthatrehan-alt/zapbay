import React from 'react'
import { useNavigate, useOutletContext, Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import ThemeToggle from '../footer-components/ThemeToggle'
import LangCurrencySettings from '../footer-components/LangCurrencySettings'
import Avatar from '../reusable-components/Avatar'
import AccordionLangCurrency from '../reusable-components/AccordionLangCurrency'

export default function Account() {
  const { isLoggedIn, currentUser, setCurrentUser } = useOutletContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    setCurrentUser({})
    navigate('/')
  }

  const handleContact = () => {
    window.location.href = 'mailto:support@zapbay.com'
  }

  return (
    <div className="block lg:hidden min-h-screen bg-gray-50 dark:bg-[#0B0B0F] pb-8">
      <div className="sticky top-0 z-10 px-4 py-4 dark:border-gray-800 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1 text-gray-800 dark:text-white">
          <Icons.ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-saira font-bold text-gray-900 dark:text-white">Account</h1>
      </div>

      <div className="p-4 space-y-6">
        {!isLoggedIn ? (
          <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl px-5 py-3 flex items-center justify-between shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <p className="text-gray-700 dark:text-gray-300 font-narrow text-sm">
                Log in to get exclusive offers
              </p>
            </div>
            <Link to="/sign-in">
              <button className="bg-blue-600 text-white font-saira font-bold px-6 py-1.25 rounded-lg hover:bg-blue-700 transition-colors">
                Log In
              </button>
            </Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <Avatar
              firstName={currentUser?.firstName}
              lastName={currentUser?.lastName}
              size="w-12 h-12"
              bgColor={currentUser?.avatarBg}
              textColor={currentUser?.avatarText}
            />
            <div className="flex flex-col">
              <span className="font-saira font-bold text-gray-900 dark:text-white text-lg">
                {currentUser?.firstName} {currentUser?.lastName}
              </span>
              <span className="text-gray-500 dark:text-gray-400 text-sm font-narrow">
                {currentUser?.email}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-6">
          
          {isLoggedIn && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 font-saira uppercase tracking-wider px-2 mt-2">
                My Activity
              </h3>
              <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
                <AccountItem
                  icon={<Icons.Heart size={20} className="text-red-500" />}
                  label="Wishlist"
                  onClick={() => navigate('/wishlist')}
                />
                <AccountItem
                  icon={<Icons.History size={20} className="text-blue-500" />}
                  label="Order History"
                  onClick={() => navigate('/history')}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 font-saira uppercase tracking-wider px-2 mt-2">
              Settings
            </h3>
            
            <div className="mt-1">
              <AccordionLangCurrency />
            </div>

            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 mt-2">
              <div className="px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Icons.Sun size={20} className="text-orange-500" />
                  <span className="font-medium text-gray-800 dark:text-white font-narrow">Theme</span>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 font-saira uppercase tracking-wider px-2 mt-2">
              Help & Information
            </h3>
            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
              <AccountItem
                icon={<Icons.Info size={20} className="text-blue-500" />}
                label="About ZapBay"
                onClick={() => navigate('/about')}
              />
              <AccountItem
                icon={<Icons.Headset size={20} className="text-green-500" />}
                label="Customer Service"
                onClick={() => navigate('/customer-service')}
              />
              <AccountItem
                icon={<Icons.HelpCircle size={20} className="text-orange-500" />}
                label="Help Center"
                onClick={() => navigate('/help-center')}
              />
              <AccountItem
                icon={<Icons.FileQuestion size={20} className="text-purple-500" />}
                label="FAQs"
                onClick={() => navigate('/faq')}
              />
              <AccountItem
                icon={<Icons.Mail size={20} className="text-primary" />}
                label="Contact Us"
                onClick={handleContact}
              />
            </div>
          </div>

          {isLoggedIn && (
            <div className="bg-white dark:bg-[#1A1A1E] rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
              <div
                onClick={handleLogout}
                className="px-4 py-4 flex items-center gap-4 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
              >
                <Icons.LogOut size={20} className="text-red-500" />
                <span className="font-medium text-red-500 font-narrow">Log out</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const AccountItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    className="px-4 py-3.5 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-100 dark:border-gray-800 last:border-0"
  >
    <div className="flex items-center gap-4">
      <div className="shrink-0">{icon}</div>
      <span className="font-medium text-gray-800 dark:text-white font-narrow">{label}</span>
    </div>
    <Icons.ChevronRight size={18} className="text-gray-400" />
  </div>
)