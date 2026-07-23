import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  Link,
  useNavigate,
  useOutletContext,
  useLocation,
  Navigate,
} from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTranslation } from 'react-i18next'
import { useCurrency } from '../../hooks/useCurrency'

const ALL_COUNTRIES = [
  { code: 'pk', name: 'Pakistan' },
  { code: 'ps', name: 'Palestine' },
  { code: 'ae', name: 'United Arab Emirates' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'ca', name: 'Canada' },
  { code: 'sa', name: 'Saudi Arabia' },
  { code: 'us', name: 'United States' },
  { code: 'au', name: 'Australia' },
  { code: 'de', name: 'Germany' },
  { code: 'jp', name: 'Japan' },
  { code: 'my', name: 'Malaysia' },
  { code: 'za', name: 'South Africa' },
  { code: 'tr', name: 'Turkey' },
  { code: 'fr', name: 'France' },
  { code: 'lk', name: 'Sri Lanka' },
  { code: 'mx', name: 'Mexico' },
  { code: 'qa', name: 'Qatar' },
  { code: 'th', name: 'Thailand' },
  { code: 'es', name: 'Spain' },
  { code: 'eg', name: 'Egypt' },
  { code: 'sg', name: 'Singapore' },
  { code: 'it', name: 'Italy' },
  { code: 'bd', name: 'Bangladesh' },
  { code: 'kr', name: 'South Korea' },
  { code: 'br', name: 'Brazil' },
  { code: 'nl', name: 'Netherlands' },
  { code: 'cn', name: 'China' },
  { code: 'om', name: 'Oman' },
  { code: 'ng', name: 'Nigeria' },
  { code: 'jo', name: 'Jordan' },
  { code: 'se', name: 'Sweden' },
  { code: 'id', name: 'Indonesia' },
  { code: 'fi', name: 'Finland' },
  { code: 'kw', name: 'Kuwait' },
  { code: 'in', name: 'India' },
  { code: 'ie', name: 'Ireland' },
  { code: 'vn', name: 'Vietnam' },
  { code: 'pt', name: 'Portugal' },
  { code: 'gr', name: 'Greece' },
  { code: 'ch', name: 'Switzerland' },
  { code: 'dk', name: 'Denmark' },
  { code: 'no', name: 'Norway' },
  { code: 'pl', name: 'Poland' },
  { code: 'at', name: 'Austria' },
  { code: 'cz', name: 'Czech Republic' },
  { code: 'hu', name: 'Hungary' },
  { code: 'ro', name: 'Romania' },
  { code: 'ua', name: 'Ukraine' },
  { code: 'nz', name: 'New Zealand' },
  { code: 'ph', name: 'Philippines' },
  { code: 'cl', name: 'Chile' },
  { code: 'co', name: 'Colombia' },
  { code: 'pe', name: 'Peru' },
  { code: 'ma', name: 'Morocco' },
  { code: 'tn', name: 'Tunisia' },
  { code: 'dz', name: 'Algeria' },
  { code: 'ly', name: 'Libya' },
  { code: 'lb', name: 'Lebanon' },
  { code: 'iq', name: 'Iraq' },
  { code: 'sy', name: 'Syria' },
  { code: 'ye', name: 'Yemen' },
  { code: 'uz', name: 'Uzbekistan' },
  { code: 'kz', name: 'Kazakhstan' },
  { code: 've', name: 'Venezuela' },
  { code: 'uy', name: 'Uruguay' },
  { code: 'zm', name: 'Zambia' },
  { code: 'zw', name: 'Zimbabwe' },
]

export default function Checkout() {
  const { cart, isLoggedIn, currentUser } = useOutletContext()
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()
  const { convert } = useCurrency();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const isBuyNow = location.state?.buyNow === true

  const userId = currentUser?.id || ''

  const orderIdKey = userId
    ? isBuyNow
      ? `buyNowOrderId_${userId}`
      : `activeOrderId_${userId}`
    : isBuyNow
      ? 'buyNowOrderId'
      : 'activeOrderId'

  const fingerprintKey = userId
    ? isBuyNow
      ? `buyNowFingerprint_${userId}`
      : `lastFingerprint_${userId}`
    : isBuyNow
      ? 'buyNowFingerprint'
      : 'lastFingerprint'

  const addressKey = userId ? `userAddress_${userId}` : 'userAddress'
  const countryKey = userId ? `userCountry_${userId}` : 'userCountry'

  const buyNowProductKey = userId ? `buyNowProduct_${userId}` : 'buyNowProduct'
  const buyNowProduct = useMemo(() => {
    if (!isBuyNow) return null
    try {
      const data = JSON.parse(localStorage.getItem(buyNowProductKey))
      return data
    } catch {
      return null
    }
  }, [isBuyNow, buyNowProductKey])

  const displayItems = useMemo(() => {
    if (isBuyNow && buyNowProduct) {
      return [{ ...buyNowProduct.product, quantity: buyNowProduct.quantity }]
    }
    return cart
  }, [isBuyNow, buyNowProduct, cart])

  const [orderId, setOrderId] = useLocalStorage(orderIdKey, '')
  const [lastFingerprint, setLastFingerprint] = useLocalStorage(
    fingerprintKey,
    '',
  )
  const [savedAddress, setSavedAddress] = useLocalStorage(addressKey, null)
  const [userCountry, setUserCountry] = useLocalStorage(countryKey, {
    name: 'Pakistan',
    code: 'pk',
  })

  const currentFingerprint = useMemo(
    () =>
      displayItems
        .map((item) => item.id)
        .sort()
        .join(','),
    [displayItems],
  )

  useEffect(() => {
    if (displayItems.length === 0) {
      setOrderId('')
      setLastFingerprint('')
      return
    }

    if (currentFingerprint !== lastFingerprint) {
      const generateId = () => {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
        let result = ''
        for (let i = 0; i < 18; i++) {
          result += characters.charAt(
            Math.floor(Math.random() * characters.length),
          )
        }
        return result
      }

      setOrderId(generateId())
      setLastFingerprint(currentFingerprint)
    }
  }, [currentFingerprint])

  const [provinces, setProvinces] = useState([])
  const [isFetchingProvinces, setIsFetchingProvinces] = useState(false)

  const [isEditing, setIsEditing] = useState(!savedAddress)
  const [formData, setFormData] = useState(
    savedAddress || {
      fullName: '',
      phone: '',
      province: '',
      city: '',
      area: '',
      address: '',
      label: 'HOME',
    },
  )

  const [showCountryDropdown, setShowCountryDropdown] = useState(false)
  const countryDropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target)
      ) {
        setShowCountryDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const fetchProvinces = async () => {
      setIsFetchingProvinces(true)
      try {
        const response = await fetch(
          'https://countriesnow.space/api/v0.1/countries/states',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ country: userCountry.name }),
          },
        )
        const data = await response.json()
        if (!data.error) {
          setProvinces(data.data.states)
        } else {
          setProvinces([])
        }
      } catch (error) {
        setProvinces([])
      } finally {
        setIsFetchingProvinces(false)
      }
    }

    fetchProvinces()
    if (!savedAddress || isEditing) {
      setFormData((prev) => ({ ...prev, province: '' }))
    }
  }, [userCountry.name])

  const subtotal = useMemo(
    () =>
      displayItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [displayItems],
  )
  const shippingFee = subtotal > 500 || displayItems.length === 0 ? 0 : 15
  const total = subtotal + shippingFee

  const handleSaveAddress = (e) => {
    e.preventDefault()
    setSavedAddress(formData)
    setIsEditing(false)
  }

  const handleDeleteAddress = () => {
    localStorage.removeItem(addressKey)
    setSavedAddress(null)
    setIsEditing(true)
    setFormData({
      fullName: '',
      phone: '',
      province: '',
      city: '',
      area: '',
      address: '',
      label: 'HOME',
    })
  }

  if (displayItems.length === 0) {
    return (
      <div className="h-96 flex flex-col items-center justify-center">
        <Icons.ShoppingBag size={48} className="text-gray-300 mb-2" />
        <p className="text-gray-500 font-saira text-lg">
          {t('pages.checkout.no_items')}
        </p>
        <Link
          to="/products"
          className="mt-4 text-primary font-bold hover:underline"
        >
          {t('pages.cart.continue_shopping')}
        </Link>
      </div>
    )
  }

  return (
    <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-20 min-h-screen">
      <div className="text-gray-500 font-saira text-[13px] flex items-center gap-1">
        <Link to="/" className="hover:text-primary">
          ZapBay
        </Link>
        <Icons.ChevronRight size={12} />
        <Link to="/cart" className="hover:text-primary">
          Cart
        </Link>
        <Icons.ChevronRight size={12} />
        <span className="font-bold text-gray-900 dark:text-text-dark/70">Checkout</span>
      </div>

      <div className="flex flex-col gap-6 lg:hidden">
        <div className="bg-white dark:bg-text-light p-4 lg:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-text-dark/20">
          <div className="flex justify-start items-start flex-col mb-1">
            <h2 className="text-sm font-bold dark:text-text-dark font-saira flex items-center gap-2">
              <Icons.MapPin size={20} className="text-primary" />
              {t('pages.checkout.delivery_info')}
              <span className="text-xs font-narrow text-gray-400 dark:text-text-dark/50 ml-2">
                ({t('pages.checkout.shipping_to')} {userCountry.name})
              </span>
            </h2>
          </div>
            {!isEditing && (
              <div className="flex justify-end items-end gap-4 mb-1">
                <button
                  onClick={handleDeleteAddress}
                  className="text-red-300 flex items-center gap-1 text-sm font-saira font-bold hover:underline hover:text-red-500 cursor-pointer"
                >
                  <Icons.Trash2 size={16} />
                  {t('pages.checkout.delete')}
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-primary flex items-center gap-1 text-sm font-bold hover:underline cursor-pointer"
                >
                  <Icons.PencilLine size={16} />
                  {t('pages.checkout.edit')}
                </button>
              </div>
            )}

          {isEditing ? (
            <form onSubmit={handleSaveAddress} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                  {t('pages.checkout.full_name')}
                </label>
                <input required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm" placeholder={t('pages.checkout.name_placeholder')} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                  {t('pages.checkout.phone_number')}
                </label>
                <input required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm" placeholder={t('pages.checkout.phone_placeholder')} />
              </div>
              <div className="flex flex-col gap-1 relative" ref={countryDropdownRef}>
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 uppercase font-saira">
                  {t('pages.checkout.country_region')}
                </label>
                <div onClick={() => setShowCountryDropdown(!showCountryDropdown)} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm cursor-pointer flex justify-between items-center">
                  <span>{userCountry.name}</span>
                  <Icons.ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${showCountryDropdown ? 'rotate-180' : ''}`} />
                </div>
                {showCountryDropdown && (
                  <div className="absolute top-full left-0 w-full bg-white border border-gray-200 dark:border-text-dark/20 rounded-xl shadow-xl mt-1 z-50 max-h-63 overflow-y-auto py-1">
                    {ALL_COUNTRIES.map((country, index) => (
                      <div key={index} onClick={() => { setUserCountry(country); setFormData({ ...formData, province: '' }); setShowCountryDropdown(false) }} className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${userCountry.name === country.name ? 'bg-blue-600/10 text-blue-400 font-medium' : 'text-gray-800'}`}>
                        {country.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 uppercase font-saira">
                  {t('pages.checkout.state_province')}
                </label>
                {provinces.length > 0 ? (
                  <select required value={formData.province} onChange={(e) => setFormData({ ...formData, province: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm cursor-pointer">
                    <option value="">{t('pages.checkout.select_state')}</option>
                    {provinces.map((state, index) => (
                      <option className=' dark:text-text-light' key={index} value={state.name}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input required value={formData.province} onChange={(e) => setFormData({ ...formData, province: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm" placeholder={isFetchingProvinces ? 'Loading...' : t('pages.checkout.enter_state')} />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                  {t('pages.checkout.city')}
                </label>
                <input required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm" placeholder={t('pages.checkout.city_placeholder')} />
              </div>
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                  {t('pages.checkout.detailed_address')}
                </label>
                <textarea required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm h-24 resize-none" placeholder={t('pages.checkout.address_placeholder')} />
              </div>
              <div className="col-span-2 flex items-center gap-4 mt-2">
                <span className="text-sm font-bold text-gray-400 font-saira">
                  {t('pages.checkout.save_as')}
                </span>
                <button type="button" onClick={() => setFormData({ ...formData, label: 'HOME' })} className={`px-6 py-2 rounded-full text-xs flex justify-center items-center gap-1.5 font-bold border transition-all ${formData.label === 'HOME' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 dark:text-text-light border-gray-200'}`}>
                  <Icons.Home size={14} />
                  {t('pages.checkout.home')}
                </button>
                <button type="button" onClick={() => setFormData({ ...formData, label: 'OFFICE' })} className={`px-6 py-2 rounded-full text-xs font-saira flex justify-center items-center gap-1.5 font-bold border transition-all ${formData.label === 'OFFICE' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 dark:text-text-light border-gray-200'}`}>
                  <Icons.Briefcase size={14} />
                  {t('pages.checkout.office')}
                </button>
              </div>
              <button type="submit" className="col-span-2 mt-4 py-2 bg-primary font-saira text-text-dark font-bold rounded-xl hover:bg-primary/80 cursor-pointer transition-all uppercase tracking-widest">
                {t('pages.checkout.save_address')}
              </button>
            </form>
          ) : (
            <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                {savedAddress.label === 'HOME' ? <Icons.Home size={24} /> : <Icons.Briefcase size={24} />}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  {savedAddress.fullName} <span className="ml-2 px-2 py-0.5 bg-primary text-white text-[10px] rounded-md">{savedAddress.label}</span>
                </span>
                <span className="text-sm text-gray-600 dark:text-text-dark/60 mt-1">
                  {savedAddress.address}, {savedAddress.city}, {savedAddress.province}
                </span>
                <span className="text-sm font-bold text-gray-800 dark:text-text-dark/80 mt-1 uppercase tracking-tighter">
                  {userCountry.name}
                </span>
                <span className="text-sm text-gray-600 dark:text-text-dark/60">
                  {savedAddress.phone}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-text-light px-4 py-4 lg:px-6 lg:py-4 rounded-2xl shadow-sm border border-gray-100 dark:border-text-dark/20">
          <h2 className="text-lg font-bold font-saira dark:text-text-dark pb-2 flex items-center gap-2 border-b border-dashed border-gray-400">
            <Icons.Package size={20} className="text-primary" />
            {t('pages.checkout.review_order')}
          </h2>
          <div className="flex flex-col gap-0">
            {displayItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between px-4 py-4 border-b border-gray-300 dark:border-text-dark/30 last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#9b98983c] rounded-lg flex items-center justify-center">
                    {Icons[item.icon] ? React.createElement(Icons[item.icon], { size: 32, className: 'text-gray-600 dark:text-text-dark/70' }) : <Icons.Package size={32} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-text-dark text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-400 dark:text-text-dark/40 uppercase">{item.brand} | Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="text-sm whitespace-nowrap font-bold text-gray-900 dark:text-text-dark">{convert(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-text-light p-4 lg:p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-text-dark/20">
          <h2 className="font-saira dark:text-text-dark font-bold text-xl mb-4">
            {t('pages.cart.order_summary')}
          </h2>
          <div className="mb-6 p-3 bg-gray-50 dark:bg-text-dark/20 rounded-xl border border-dashed border-gray-300 dark:border-text-dark/30 flex flex-col items-center">
            <span className="text-[10px] text-gray-400 dark:text-text-dark/40 font-bold uppercase tracking-widest">
              {t('pages.checkout.tracking_id')}
            </span>
            <span className="text-sm font-mono font-bold text-gray-600 dark:text-text-dark/60">
              #{orderId}
            </span>
          </div>
          <div className="flex flex-col gap-3 font-narrow">
            <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
              <span>{t('pages.checkout.items_total')} ({displayItems.length})</span>
              <span className="font-bold text-gray-900 dark:text-text-dark">{convert(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
              <span>{t('pages.checkout.delivery_fee')}</span>
              <span className="font-bold text-gray-900 dark:text-text-dark">
                {shippingFee === 0 ? t('pages.cart.free') : `$${shippingFee}`}
              </span>
            </div>
            <hr className="my-1 border-gray-400" />
            <div className="flex justify-between items-center">
              <span className="text-lg dark:text-text-dark font-bold">{t('pages.checkout.total_amount')}</span>
              <span className="text-2xl font-bold text-primary">{convert(total)}</span>
            </div>
            <button
              onClick={() => navigate('/payment', { state: { buyNow: isBuyNow } })}
              disabled={isEditing || !savedAddress}
              className="w-full py-2 bg-primary text-text-dark cursor-pointer font-saira font-bold rounded-xl mt-4 hover:bg-primary/70 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest shadow-lg shadow-primary/20"
            >
              {t('pages.checkout.proceed_to_pay')}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-row justify-between w-full gap-8">
        <div className="w-[70%] flex flex-col gap-6">
          <div className="bg-white dark:bg-text-light p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-text-dark/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold dark:text-text-dark font-saira flex items-center gap-2">
                <Icons.MapPin size={20} className="text-primary" />
                {t('pages.checkout.delivery_info')}
                <span className="text-xs font-narrow text-gray-400 dark:text-text-dark/50 ml-2">
                  ({t('pages.checkout.shipping_to')} {userCountry.name})
                </span>
              </h2>
              {!isEditing && (
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleDeleteAddress}
                    className="text-red-300 flex items-center gap-1 text-sm font-saira font-bold hover:underline hover:text-red-500 cursor-pointer"
                  >
                    <Icons.Trash2 size={16} />
                    {t('pages.checkout.delete')}
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-primary flex items-center gap-1 text-sm font-bold hover:underline cursor-pointer"
                  >
                    <Icons.PencilLine size={16} />
                    {t('pages.checkout.edit')}
                  </button>
                </div>
              )}
            </div>

            {isEditing ? (
              <form
                onSubmit={handleSaveAddress}
                className="grid grid-cols-2 gap-4"
              >
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                    {t('pages.checkout.full_name')}
                  </label>
                  <input
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm"
                    placeholder={t('pages.checkout.name_placeholder')}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                    {t('pages.checkout.phone_number')}
                  </label>
                  <input
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm"
                    placeholder={t('pages.checkout.phone_placeholder')}
                  />
                </div>
                <div
                  className="flex flex-col gap-1 relative"
                  ref={countryDropdownRef}
                >
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 uppercase font-saira">
                    {t('pages.checkout.country_region')}
                  </label>
                  <div
                    onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm cursor-pointer flex justify-between items-center"
                  >
                    <span>{userCountry.name}</span>
                    <Icons.ChevronDown
                      size={16}
                      className={`text-gray-400 transition-transform duration-200 ${showCountryDropdown ? 'rotate-180' : ''}`}
                    />
                  </div>

                  {showCountryDropdown && (
                    <div className="absolute top-full left-0 w-full bg-white border border-gray-200 dark:border-text-dark/20 rounded-xl shadow-xl mt-1 z-50 max-h-63 overflow-y-auto py-1">
                      {ALL_COUNTRIES.map((country, index) => (
                        <div
                          key={index}
                          onClick={() => {
                            setUserCountry(country)
                            setFormData({ ...formData, province: '' })
                            setShowCountryDropdown(false)
                          }}
                          className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-gray-50 transition-colors ${
                            userCountry.name === country.name
                              ? 'bg-blue-600/10 text-blue-400 font-medium'
                              : 'text-gray-800'
                          }`}
                        >
                          {country.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 uppercase font-saira">
                    {t('pages.checkout.state_province')}
                  </label>
                  {provinces.length > 0 ? (
                    <select
                      required
                      value={formData.province}
                      onChange={(e) =>
                        setFormData({ ...formData, province: e.target.value })
                      }
                      className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm cursor-pointer"
                    >
                      <option value="">{t('pages.checkout.select_state')}</option>
                      {provinces.map((state, index) => (
                        <option className=' dark:text-text-light' key={index} value={state.name}>
                          {state.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      value={formData.province}
                      onChange={(e) =>
                        setFormData({ ...formData, province: e.target.value })
                      }
                      className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm"
                      placeholder={
                        isFetchingProvinces
                          ? 'Loading...'
                          : t('pages.checkout.enter_state')
                      }
                    />
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                    {t('pages.checkout.city')}
                  </label>
                  <input
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm"
                    placeholder={t('pages.checkout.city_placeholder')}
                  />
                </div>

                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-500 dark:text-text-dark/50 ml-1 font-saira">
                    {t('pages.checkout.detailed_address')}
                  </label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary text-sm h-24 resize-none"
                    placeholder={t('pages.checkout.address_placeholder')}
                  />
                </div>

                <div className="col-span-2 flex items-center gap-4 mt-2">
                  <span className="text-sm font-bold text-gray-400 font-saira">
                    {t('pages.checkout.save_as')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, label: 'HOME' })}
                    className={`px-6 py-2 rounded-full text-xs flex justify-center items-center gap-1.5 font-bold border transition-all ${formData.label === 'HOME' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 dark:text-text-light border-gray-200'}`}
                  >
                    <Icons.Home size={14} />
                    {t('pages.checkout.home')}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, label: 'OFFICE' })
                    }
                    className={`px-6 py-2 rounded-full text-xs font-saira flex justify-center items-center gap-1.5 font-bold border transition-all ${formData.label === 'OFFICE' ? 'bg-primary text-white border-primary' : 'bg-white text-gray-400 dark:text-text-light border-gray-200'}`}
                  >
                    <Icons.Briefcase size={14} />
                    {t('pages.checkout.office')}
                  </button>
                </div>
                <button
                  type="submit"
                  className="col-span-2 mt-4 py-2 bg-primary font-saira text-text-dark font-bold rounded-xl hover:bg-primary/80 cursor-pointer transition-all uppercase tracking-widest"
                >
                  {t('pages.checkout.save_address')}
                </button>
              </form>
            ) : (
              <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  {savedAddress.label === 'HOME' ? (
                    <Icons.Home size={24} />
                  ) : (
                    <Icons.Briefcase size={24} />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 dark:text-text-dark">
                    {savedAddress.fullName}{' '}
                    <span className="ml-2 px-2 py-0.5 bg-primary text-white text-[10px] rounded-md">
                      {savedAddress.label}
                    </span>
                  </span>
                  <span className="text-sm text-gray-600 dark:text-text-dark/60 mt-1">
                    {savedAddress.address}, {savedAddress.city},{' '}
                    {savedAddress.province}
                  </span>
                  <span className="text-sm font-bold text-gray-800 dark:text-text-dark/80 mt-1 uppercase tracking-tighter">
                    {userCountry.name}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-text-dark/60">
                    {savedAddress.phone}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-text-light px-6 py-4 rounded-2xl shadow-sm border border-gray-100 dark:border-text-dark/20">
            <h2 className="text-lg font-bold font-saira dark:text-text-dark pb-2 flex items-center gap-2 border-b border-dashed border-gray-400">
              <Icons.Package size={20} className="text-primary" />
              {t('pages.checkout.review_order')}
            </h2>
            <div className="flex flex-col gap-0">
              {displayItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-4 py-4 border-b border-gray-300 dark:border-text-dark/30 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#9b98983c] rounded-lg flex items-center justify-center">
                      {Icons[item.icon] ? (
                        React.createElement(Icons[item.icon], {
                          size: 32,
                          className: 'text-gray-600 dark:text-text-dark/70',
                        })
                      ) : (
                        <Icons.Package size={32} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-text-dark text-sm">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-400 dark:text-text-dark/40 uppercase">
                        {item.brand} | Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-text-dark">
                    {convert(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-[30%] h-fit sticky top-24 flex flex-col gap-4">
          <div className="bg-white dark:bg-text-light p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-text-dark/20">
            <h2 className="font-saira dark:text-text-dark font-bold text-xl mb-4">
              {t('pages.cart.order_summary')}
            </h2>
            <div className="mb-6 p-3 bg-gray-50 dark:bg-text-dark/20 rounded-xl border border-dashed border-gray-300 dark:border-text-dark/30 flex flex-col items-center">
              <span className="text-[10px] text-gray-400 dark:text-text-dark/40 font-bold uppercase tracking-widest">
                {t('pages.checkout.tracking_id')}
              </span>
              <span className="text-sm font-mono font-bold text-gray-600 dark:text-text-dark/60">
                #{orderId}
              </span>
            </div>
            <div className="flex flex-col gap-3 font-narrow">
              <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
                <span>
                  {t('pages.checkout.items_total')} ({displayItems.length})
                </span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  {convert(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
                <span>{t('pages.checkout.delivery_fee')}</span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  {shippingFee === 0 ? t('pages.cart.free') : `$${shippingFee}`}
                </span>
              </div>
              <hr className="my-1 border-gray-400" />
              <div className="flex justify-between items-center">
                <span className="text-lg dark:text-text-dark font-bold">
                  {t('pages.checkout.total_amount')}
                </span>
                <span className="text-2xl font-bold text-primary">
                  {convert(total)}
                </span>
              </div>
              <button
                onClick={() =>
                  navigate('/payment', { state: { buyNow: isBuyNow } })
                }
                disabled={isEditing || !savedAddress}
                className="w-full py-2 bg-primary text-text-dark cursor-pointer font-saira font-bold rounded-xl mt-4 hover:bg-primary/70 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest shadow-lg shadow-primary/20"
              >
                {t('pages.checkout.proceed_to_pay')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}