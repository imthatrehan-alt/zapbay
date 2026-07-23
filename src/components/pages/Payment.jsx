import React, { useState, useMemo, useEffect } from 'react'
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useOutletContext,
} from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTranslation } from 'react-i18next'
import { useCurrency } from '../../hooks/useCurrency'

export default function Payment() {
  const { cart, setCart, isLoggedIn, currentUser } = useOutletContext()
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { convert, currencyCode } = useCurrency()

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const userId = currentUser?.id || ''

  const buyNowProductKey = userId ? `buyNowProduct_${userId}` : 'buyNowProduct'
  const buyNowOrderIdKey = userId ? `buyNowOrderId_${userId}` : 'buyNowOrderId'
  const buyNowFingerprintKey = userId
    ? `buyNowFingerprint_${userId}`
    : 'buyNowFingerprint'
  const activeOrderIdKey = userId ? `activeOrderId_${userId}` : 'activeOrderId'
  const userAddressKey = userId ? `userAddress_${userId}` : 'userAddress'
  const userCardsKey = userId ? `userCards_${userId}` : 'userCards'
  const orderHistoryKey = userId ? `orderHistory_${userId}` : 'orderHistory'

  const isBuyNow = location.state?.buyNow === true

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

  const [savedAddress] = useLocalStorage(userAddressKey, null)

  const [orderId] = useLocalStorage(
    isBuyNow ? buyNowOrderIdKey : activeOrderIdKey,
    '',
  )

  const [savedCards, setSavedCards] = useLocalStorage(userCardsKey, [])
  const [selectedMethod, setSelectedMethod] = useState('card')
  const [selectedCardId, setSelectedCardId] = useState(
    savedCards[0]?.id || null,
  )
  const [showAddForm, setShowAddForm] = useState(savedCards.length === 0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  })

  const subtotal = useMemo(
    () =>
      displayItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [displayItems],
  )
  const shippingFee = subtotal > 500 || displayItems.length === 0 ? 0 : 15
  const total = subtotal + shippingFee

  const handleAddCard = (e) => {
    e.preventDefault()
    const newCard = { ...cardData, id: Date.now() }
    setSavedCards([...savedCards, newCard])
    setSelectedCardId(newCard.id)
    setShowAddForm(false)
    setCardData({ number: '', name: '', expiry: '', cvv: '' })
  }

  const deleteCard = (id, e) => {
    e.stopPropagation()
    const updated = savedCards.filter((c) => c.id !== id)
    setSavedCards(updated)
    if (selectedCardId === id) setSelectedCardId(updated[0]?.id || null)
    if (updated.length === 0) setShowAddForm(true)
  }

  const processPayment = () => {
    setShowConfirm(false)
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setIsSuccess(true)
    }, 2500)
  }

  return (
    <>
      <div className="px-4 py-2 w-full hidden lg:flex flex-col gap-y-6 mb-20 min-h-screen relative">
        <div className="text-gray-500 font-saira text-[13px] flex items-center gap-1">
          <Link to="/" className="hover:text-primary">
            ZapBay
          </Link>
          <Icons.ChevronRight size={12} />
          <Link to="/cart" className="hover:text-primary">
            Cart
          </Link>
          <Icons.ChevronRight size={12} />
          <Link to="/checkout" className="hover:text-primary">
            Checkout
          </Link>
          <Icons.ChevronRight size={12} />
          <span className="font-bold text-gray-900 dark:text-text-dark/70">
            Pay Now
          </span>
        </div>
        <div className="px-6 py-0 flex flex-col gap-1">
          <h1 className="text-2xl font-bold font-saira text-gray-800 dark:text-text-dark">
            {t('pages.payment.select_method')}
          </h1>
          <p className="text-sm text-gray-500 dark:text-text-dark/50 font-narrow uppercase tracking-wider">
            {t('pages.payment.order_id_hash', { orderId })}
          </p>
        </div>

        <div className="px-4 py-2 flex flex-row justify-between w-full gap-8">
          <div className="w-[70%] flex flex-col gap-6">
            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-white dark:bg-text-light border-2 border-primary rounded-2xl flex flex-col items-center gap-2 cursor-pointer shadow-sm">
                <Icons.CreditCard className="text-primary" size={32} />
                <span className="font-bold dark:text-text-dark text-sm">
                  {t('pages.payment.credit_debit_card')}
                </span>
              </div>
              <div className="flex-1 p-4 bg-gray-100 dark:bg-text-dark/20 border border-gray-200 dark:border-text-dark/10 rounded-2xl flex flex-col items-center gap-2 opacity-50 cursor-not-allowed">
                <Icons.Truck
                  className="text-gray-400 dark:text-text-dark/40"
                  size={32}
                />
                <span className="font-bold text-sm text-gray-400 dark:text-text-dark/40">
                  {t('pages.payment.cash_on_delivery')}
                </span>
              </div>
              <div className="flex-1 p-4 bg-gray-100 dark:bg-text-dark/20 border border-gray-200 dark:border-text-dark/10 rounded-2xl flex flex-col items-center gap-2 opacity-50 cursor-not-allowed">
                <Icons.CalendarClock
                  className="text-gray-400 dark:text-text-dark/40"
                  size={32}
                />
                <span className="font-bold text-sm text-gray-400 dark:text-text-dark/40">
                  {t('pages.payment.installments')}
                </span>
              </div>
            </div>
            <div className="bg-white dark:bg-text-light p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-text-dark/20">
              {showAddForm ? (
                <form
                  onSubmit={handleAddCard}
                  className="max-w-md flex flex-col gap-4"
                >
                  <h3 className="font-bold font-saira text-gray-700 dark:text-text-dark/90 mb-2">
                    {t('pages.payment.add_new_card')}
                  </h3>
                  <input
                    required
                    placeholder={t('pages.payment.card_number')}
                    maxLength="16"
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                    onChange={(e) =>
                      setCardData({ ...cardData, number: e.target.value })
                    }
                  />
                  <input
                    required
                    placeholder={t('pages.payment.name_on_card')}
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                    onChange={(e) =>
                      setCardData({ ...cardData, name: e.target.value })
                    }
                  />
                  <div className="flex gap-4">
                    <input
                      required
                      placeholder={t('pages.payment.mm_yy')}
                      maxLength="5"
                      className="flex-1 p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                      onChange={(e) =>
                        setCardData({ ...cardData, expiry: e.target.value })
                      }
                    />
                    <input
                      required
                      placeholder={t('pages.payment.cvv')}
                      maxLength="3"
                      type="password"
                      className="flex-1 p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                      onChange={(e) =>
                        setCardData({ ...cardData, cvv: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex gap-3 mt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-primary text-white font-bold rounded-xl font-saira hover:bg-primary/70 transition-all cursor-pointer"
                    >
                      {t('pages.payment.save_card')}
                    </button>
                    {savedCards.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-6 py-2 border border-gray-200 dark:border-text-dark/20 hover:bg-gray-300 font-saira rounded-xl font-bold text-gray-400 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold font-saira text-gray-700 dark:text-text-dark">
                      {t('pages.payment.your_saved_cards')}
                    </h3>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="text-primary text-sm font-bold flex items-center gap-1 font-narrow tracking-widest hover:underline cursor-pointer"
                    >
                      <Icons.Plus size={16} />
                      {t('pages.payment.add_new')}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {savedCards.map((card) => (
                      <div
                        key={card.id}
                        onClick={() => setSelectedCardId(card.id)}
                        className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all ${selectedCardId === card.id ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                      >
                        <div className="flex justify-between items-start">
                          <Icons.CreditCard
                            size={24}
                            className={
                              selectedCardId === card.id
                                ? 'text-primary'
                                : 'text-gray-300 dark:text-text-dark/40'
                            }
                          />
                          <button
                            onClick={(e) => deleteCard(card.id, e)}
                            className="text-gray-300 dark:text-text-dark/30 hover:text-red-500"
                          >
                            <Icons.Trash2 size={16} />
                          </button>
                        </div>
                        <p className="mt-4 font-mono font-bold text-gray-700 dark:text-text-dark/90">
                          **** **** **** {card.number.slice(-4)}
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-text-dark/40 uppercase mt-1">
                          {card.name}
                        </p>
                        {selectedCardId === card.id && (
                          <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-1">
                            <Icons.Check size={12} strokeWidth={4} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="w-[30%] h-fit sticky top-24 bg-white dark:bg-text-light p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-text-dark/20">
            <h2 className="font-saira font-bold text-xl mb-6 dark:text-text-dark/50 border-dashed border-b pb-4">
              {t('pages.cart.order_summary')}
            </h2>
            <div className="flex flex-col gap-4 font-narrow">
              <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
                <span>{t('pages.payment.subtotal')}</span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  {convert(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t('pages.payment.shipping')}</span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  ${shippingFee}
                </span>
              </div>
              <hr />
              <div className="flex justify-between items-center">
                <span className="text-lg dark:text-text-dark font-bold">
                  {t('pages.payment.total')}
                </span>
                <span className="text-2xl font-bold text-primary">
                  {convert(total)}
                </span>
              </div>
              <button
                disabled={!selectedCardId || showAddForm}
                onClick={() => setShowConfirm(true)}
                className="w-full py-2 bg-primary text-text-dark font-saira font-bold rounded-xl mt-2 hover:bg-primary/70 transition-all disabled:opacity-50 uppercase tracking-widest shadow-lg shadow-primary/20 cursor-pointer"
              >
                {t('pages.payment.pay_now')}
              </button>
            </div>
          </div>
        </div>
        <AnimatePresence>
          {showConfirm && (
            <div className="fixed inset-0 z-1000 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-text-light rounded-3xl p-8 max-w-104 w-full shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <Icons.ShieldCheck size={30} />
                </div>
                <h2 className="text-2xl font-bold dark:text-text-dark font-saira">
                  {t('pages.payment.confirm_payment')}
                </h2>

                <div className="mt-2">
                  <p className="text-gray-500 dark:text-text-dark/50 mb-1">
                    {t('pages.payment.pay_amount_for_order', {
                      total: convert(total),
                    })}
                  </p>
                  <span className="text-gray-500 dark:text-text-dark/80 font-narrow font-semibold">
                    {t('pages.payment.order_id_hash', { orderId })}
                  </span>
                  {savedCards.find((c) => c.id === selectedCardId) &&
                    (() => {
                      const selectedCard = savedCards.find(
                        (c) => c.id === selectedCardId,
                      )
                      return (
                        <div className="mt-4 bg-primary/15 p-4 rounded-xl border border-gray-300 dark:border-text-dark/30 text-left flex items-center gap-3">
                          <Icons.CreditCard
                            className="text-primary shrink-0"
                            size={24}
                          />
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-mono font-bold text-gray-800 dark:text-text-dark/90">
                              **** **** **** {selectedCard.number.slice(-4)}
                            </span>
                            <span className="text-[11px] text-gray-500 dark:text-text-dark/50 font-narrow tracking-wide">
                              {t('pages.payment.expires')}
                              {selectedCard.expiry}
                            </span>
                          </div>
                        </div>
                      )
                    })()}
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-2 border border-gray-200 dark:border-text-dark/20 rounded-xl font-saira font-bold text-gray-400 dark:text-text-dark/60 hover:bg-gray-200 hover:dark:bg-gray-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={processPayment}
                    className="flex-1 py-2 bg-primary text-white font-bold font-saira rounded-xl hover:bg-primary/70 shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    Confirm
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {(isProcessing || isSuccess) && (
            <div className="fixed inset-0 z-2000 flex items-center justify-center p-4 bg-white/70 dark:bg-text-light/50 backdrop-blur-md">
              {isProcessing ? (
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: 'linear',
                    }}
                    className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
                  />
                  <p className="font-saira font-bold text-xl text-gray-700 dark:text-text-dark/90">
                    {t('pages.payment.processing_payment')}
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-white dark:bg-text-light rounded-2xl p-10 max-w-md w-full shadow-[0_30px_100px_rgba(0,0,0,0.1)] text-center border border-gray-400 dark:border-text-dark/40"
                >
                  <div className="w-18 h-18 bg-green-400 rounded-full flex items-center justify-center gap-2 mx-auto mb-6 text-white shadow-md shadow-green-200">
                    <Icons.Check size={38} strokeWidth={3} />
                  </div>
                  <h2 className="text-3xl font-bold font-saira text-gray-900 dark:text-text-dark">
                    {t('pages.payment.cash_detected')}
                  </h2>
                  <p className="text-gray-500 dark:text-text-dark/50 mt-4 text-lg leading-tight font-narrow mb-2">
                    {t('pages.payment.order_success_message')}
                  </p>{' '}
                  <span className="font-mono font-bold text-primary bg-primary/20 rounded-lg border border-dashed border-primary px-1.5 py-px">
                    {t('pages.payment.order_id_hash', { orderId })}
                  </span>
                  <button
                    onClick={() => {
                      const newOrder = {
                        id: orderId,
                        items: displayItems,
                        total: total,
                        totalInCurrency: convert(total),
                        currency: currencyCode,
                        createdAt: Date.now(),
                        address: savedAddress,
                      }
                      const existingOrders = JSON.parse(
                        localStorage.getItem(orderHistoryKey) || '[]',
                      )
                      localStorage.setItem(
                        orderHistoryKey,
                        JSON.stringify([newOrder, ...existingOrders]),
                      )

                      if (!isBuyNow) {
                        setCart([])
                      } else {
                        localStorage.removeItem(buyNowProductKey)
                        localStorage.removeItem(buyNowOrderIdKey)
                        localStorage.removeItem(buyNowFingerprintKey)
                      }

                      navigate('/history')
                    }}
                    className="w-full mt-8 py-2.5 bg-gray-800 text-white font-bold rounded-xl font-saira hover:bg-black transition-all shadow-xl cursor-pointer"
                  >
                    {t('pages.payment.track_my_order')}
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 lg:px-6 py-2 w-full flex lg:hidden flex-col gap-y-6 mb-20 min-h-screen relative">
        <div className="text-gray-500 font-saira text-[13px] flex items-center gap-1">
          <Link to="/" className="hover:text-primary">
            ZapBay
          </Link>
          <Icons.ChevronRight size={12} />
          <Link to="/cart" className="hover:text-primary">
            Cart
          </Link>
          <Icons.ChevronRight size={12} />
          <Link to="/checkout" className="hover:text-primary">
            Checkout
          </Link>
          <Icons.ChevronRight size={12} />
          <span className="font-bold text-gray-900 dark:text-text-dark/70">
            Pay Now
          </span>
        </div>
        <div className="px-0 lg:px-6 py-0 flex flex-col gap-1">
          <h1 className="text-2xl font-bold font-saira text-gray-800 dark:text-text-dark">
            {t('pages.payment.select_method')}
          </h1>
          <p className="text-sm text-gray-500 dark:text-text-dark/50 font-narrow uppercase tracking-wider">
            {t('pages.payment.order_id_hash', { orderId })}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="w-full flex flex-col gap-6">
            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-white dark:bg-text-light border-2 border-primary rounded-2xl flex flex-col items-center gap-2 cursor-pointer shadow-sm">
                <Icons.CreditCard className="text-primary" size={32} />
                <span className="font-bold dark:text-text-dark text-sm">
                  {t('pages.payment.credit_debit_card')}
                </span>
              </div>
              <div className="flex-1 p-4 bg-gray-100 dark:bg-text-dark/20 border border-gray-200 dark:border-text-dark/10 rounded-2xl flex flex-col items-center gap-2 opacity-50 cursor-not-allowed">
                <Icons.Truck
                  className="text-gray-400 dark:text-text-dark/40"
                  size={32}
                />
                <span className="font-bold text-sm text-gray-400 dark:text-text-dark/40">
                  {t('pages.payment.cash_on_delivery')}
                </span>
              </div>
            </div>
            <div className="bg-white dark:bg-text-light p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-text-dark/20">
              {showAddForm ? (
                <form
                  onSubmit={handleAddCard}
                  className="max-w-md flex flex-col gap-4"
                >
                  <h3 className="font-bold font-saira text-gray-700 dark:text-text-dark/90 mb-2">
                    {t('pages.payment.add_new_card')}
                  </h3>
                  <input
                    required
                    placeholder={t('pages.payment.card_number')}
                    maxLength="16"
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                    onChange={(e) =>
                      setCardData({ ...cardData, number: e.target.value })
                    }
                  />
                  <input
                    required
                    placeholder={t('pages.payment.name_on_card')}
                    className="p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                    onChange={(e) =>
                      setCardData({ ...cardData, name: e.target.value })
                    }
                  />
                  <div className="flex w-full gap-4">
                    <input
                      required
                      placeholder={t('pages.payment.mm_yy')}
                      maxLength="5"
                      className="w-[65%] p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                      onChange={(e) =>
                        setCardData({ ...cardData, expiry: e.target.value })
                      }
                    />
                    <input
                      required
                      placeholder={t('pages.payment.cvv')}
                      maxLength="3"
                      type="password"
                      className="w-[35%] p-3 bg-gray-50 dark:bg-text-dark/10 dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary"
                      onChange={(e) =>
                        setCardData({ ...cardData, cvv: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex gap-3 mt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-primary text-white font-bold rounded-xl font-saira hover:bg-primary/70 transition-all cursor-pointer"
                    >
                      {t('pages.payment.save_card')}
                    </button>
                    {savedCards.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-6 py-2 border border-gray-200 dark:border-text-dark/20 hover:bg-gray-300 font-saira rounded-xl font-bold text-gray-400 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold font-saira text-gray-700 dark:text-text-dark">
                      {t('pages.payment.your_saved_cards')}
                    </h3>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="text-primary text-sm font-bold flex items-center gap-1 font-narrow tracking-widest hover:underline cursor-pointer"
                    >
                      <Icons.Plus size={16} />
                      {t('pages.payment.add_new')}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {savedCards.map((card) => (
                      <div
                        key={card.id}
                        onClick={() => setSelectedCardId(card.id)}
                        className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all ${selectedCardId === card.id ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                      >
                        <div className="flex justify-between items-start">
                          <Icons.CreditCard
                            size={24}
                            className={
                              selectedCardId === card.id
                                ? 'text-primary'
                                : 'text-gray-300 dark:text-text-dark/40'
                            }
                          />
                          <button
                            onClick={(e) => deleteCard(card.id, e)}
                            className="text-gray-300 dark:text-text-dark/30 hover:text-red-500"
                          >
                            <Icons.Trash2 size={16} />
                          </button>
                        </div>
                        <p className="mt-4 font-mono font-bold text-gray-700 dark:text-text-dark/90">
                          **** **** **** {card.number.slice(-4)}
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-text-dark/40 uppercase mt-1">
                          {card.name}
                        </p>
                        {selectedCardId === card.id && (
                          <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-1">
                            <Icons.Check size={12} strokeWidth={4} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="w-full bg-white dark:bg-text-light p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-text-dark/20">
            <h2 className="font-saira font-bold text-xl mb-6 dark:text-text-dark/50 border-dashed border-b pb-4">
              {t('pages.cart.order_summary')}
            </h2>
            <div className="flex flex-col gap-4 font-narrow">
              <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
                <span>{t('pages.payment.subtotal')}</span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  {convert(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t('pages.payment.shipping')}</span>
                <span className="font-bold text-gray-900 dark:text-text-dark">
                  ${shippingFee}
                </span>
              </div>
              <hr />
              <div className="flex justify-between items-center">
                <span className="text-lg dark:text-text-dark font-bold">
                  {t('pages.payment.total')}
                </span>
                <span className="text-2xl font-bold text-primary">
                  {convert(total)}
                </span>
              </div>
              <button
                disabled={!selectedCardId || showAddForm}
                onClick={() => setShowConfirm(true)}
                className="w-full py-2 bg-primary text-text-dark font-saira font-bold rounded-xl mt-2 hover:bg-primary/70 transition-all disabled:opacity-50 uppercase tracking-widest shadow-lg shadow-primary/20 cursor-pointer"
              >
                {t('pages.payment.pay_now')}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showConfirm && (
            <div className="fixed inset-0 z-1000 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-text-light rounded-3xl p-8 max-w-104 w-full shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  <Icons.ShieldCheck size={30} />
                </div>
                <h2 className="text-2xl font-bold dark:text-text-dark font-saira">
                  {t('pages.payment.confirm_payment')}
                </h2>

                <div className="mt-2">
                  <p className="text-gray-500 dark:text-text-dark/50 mb-1">
                    {t('pages.payment.pay_amount_for_order', {
                      total: convert(total),
                    })}
                  </p>
                  <span className="text-gray-500 dark:text-text-dark/80 font-narrow font-semibold">
                    {t('pages.payment.order_id_hash', { orderId })}
                  </span>
                  {savedCards.find((c) => c.id === selectedCardId) &&
                    (() => {
                      const selectedCard = savedCards.find(
                        (c) => c.id === selectedCardId,
                      )
                      return (
                        <div className="mt-4 bg-primary/15 p-4 rounded-xl border border-gray-300 dark:border-text-dark/30 text-left flex items-center gap-3">
                          <Icons.CreditCard
                            className="text-primary shrink-0"
                            size={24}
                          />
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-mono font-bold text-gray-800 dark:text-text-dark/90">
                              **** **** **** {selectedCard.number.slice(-4)}
                            </span>
                            <span className="text-[11px] text-gray-500 dark:text-text-dark/50 font-narrow tracking-wide">
                              {t('pages.payment.expires')}
                              {selectedCard.expiry}
                            </span>
                          </div>
                        </div>
                      )
                    })()}
                </div>

                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 py-2 border border-gray-200 dark:border-text-dark/20 rounded-xl font-saira font-bold text-gray-400 dark:text-text-dark/60 hover:bg-gray-200 hover:dark:bg-gray-600 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={processPayment}
                    className="flex-1 py-2 bg-primary text-white font-bold font-saira rounded-xl hover:bg-primary/70 shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    Confirm
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {(isProcessing || isSuccess) && (
            <div className="fixed inset-0 z-2000 flex items-center justify-center p-4 bg-white/70 dark:bg-text-light/50 backdrop-blur-md">
              {isProcessing ? (
                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: 'linear',
                    }}
                    className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
                  />
                  <p className="font-saira font-bold text-xl text-gray-700 dark:text-text-dark/90">
                    {t('pages.payment.processing_payment')}
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-white dark:bg-text-light rounded-2xl p-10 max-w-md w-full shadow-[0_30px_100px_rgba(0,0,0,0.1)] text-center border border-gray-400 dark:border-text-dark/40"
                >
                  <div className="w-18 h-18 bg-green-400 rounded-full flex items-center justify-center gap-2 mx-auto mb-6 text-white shadow-md shadow-green-200">
                    <Icons.Check size={38} strokeWidth={3} />
                  </div>
                  <h2 className="text-3xl font-bold font-saira text-gray-900 dark:text-text-dark">
                    {t('pages.payment.cash_detected')}
                  </h2>
                  <p className="text-gray-500 dark:text-text-dark/50 mt-4 text-lg leading-tight font-narrow mb-2">
                    {t('pages.payment.order_success_message')}
                  </p>{' '}
                  <span className="font-mono font-bold text-primary bg-primary/20 rounded-lg border border-dashed border-primary px-1.5 py-px">
                    {t('pages.payment.order_id_hash', { orderId })}
                  </span>
                  <button
                    onClick={() => {
                      const newOrder = {
                        id: orderId,
                        items: displayItems,
                        total: total,
                        totalInCurrency: convert(total),
                        currency: currencyCode,
                        createdAt: Date.now(),
                        address: savedAddress,
                      }
                      const existingOrders = JSON.parse(
                        localStorage.getItem(orderHistoryKey) || '[]',
                      )
                      localStorage.setItem(
                        orderHistoryKey,
                        JSON.stringify([newOrder, ...existingOrders]),
                      )

                      if (!isBuyNow) {
                        setCart([])
                      } else {
                        localStorage.removeItem(buyNowProductKey)
                        localStorage.removeItem(buyNowOrderIdKey)
                        localStorage.removeItem(buyNowFingerprintKey)
                      }

                      navigate('/history')
                    }}
                    className="w-full mt-8 py-2.5 bg-gray-800 text-white font-bold rounded-xl font-saira hover:bg-black transition-all shadow-xl cursor-pointer"
                  >
                    {t('pages.payment.track_my_order')}
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
