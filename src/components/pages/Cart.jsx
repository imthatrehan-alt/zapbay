import React, { useMemo, useEffect } from 'react'
import { Link, Navigate, useNavigate, useOutletContext } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import CartCards from '../cart-components/CartCards.jsx'
import { useTranslation } from 'react-i18next'
import { useCurrency } from '../../hooks/useCurrency';

const INITIAL_SORT = [
  { desc: 'Sort by' },
  { desc: 'Sort A to Z' },
  { desc: 'Sort Z to A' },
]
const DEFAULT_SORT = { desc: 'Sort by' }

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    setCart,
    isLoggedIn,
    currentUser,
    productsData,
  } = useOutletContext()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { convert } = useCurrency()

  const userId = currentUser?.id || ''
  const orderIdKey = userId ? `activeOrderId_${userId}` : 'activeOrderId'
  const fingerprintKey = userId
    ? `lastFingerprint_${userId}`
    : 'lastFingerprint'

  const [orderId, setOrderId] = useLocalStorage(orderIdKey, '')
  const [lastFingerprint, setLastFingerprint] = useLocalStorage(
    fingerprintKey,
    '',
  )

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const syncedCart = useMemo(() => {
    return cart.map((cartItem) => {
      const product = productsData.find((p) => p.id === cartItem.id)
      if (product) {
        return {
          ...product,
          quantity: cartItem.quantity,
          selectedColor: cartItem.selectedColor,
        }
      }
      return cartItem
    })
  }, [cart, productsData])

  const subtotal = useMemo(() => {
    return syncedCart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  }, [syncedCart])

  const shippingFee = subtotal > 500 || syncedCart.length === 0 ? 0 : 15
  const total = subtotal + shippingFee

  const currentFingerprint = useMemo(
    () =>
      syncedCart
        .map((item) => item.id)
        .sort()
        .join(','),
    [syncedCart],
  )

  useEffect(() => {
    if (syncedCart.length === 0) {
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

  const handleColorChange = (itemId, newColor) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, selectedColor: newColor } : item,
      ),
    )
  }

  return (
    <div className="px-4 py-2 w-full flex flex-col gap-y-4 mb-20">
      <div className="text-gray-500 font-saira text-[13px] flex items-center gap-1">
        <Link to="/" className="hover:text-primary">
          ZapBay
        </Link>
        <Icons.ChevronRight size={12} />
        <span className="font-bold text-gray-900 dark:text-text-dark/70">Cart</span>
      </div>

      <h1 className="px-0 lg:px-6 py-0 font-narrow font-bold text-2xl dark:text-text-dark flex items-center gap-2">
        <Icons.ShoppingCart className="text-primary" /> {t('pages.cart.title')}{' '}
        ({syncedCart.length})
      </h1>
      <div className="px-0 lg:px-6 py-2 flex flex-col lg:flex-row justify-between w-full gap-6 lg:gap-8">

        <div className="w-full lg:w-[70%] flex flex-col gap-4">
          {syncedCart.length > 0 ? (
            <CartCards
              cart={syncedCart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              handleColorChange={handleColorChange}
            />
          ) : (
            <div className="py-20 text-center rounded-2xl border border-dashed border-gray-300">
              <Icons.ShoppingBag
                size={48}
                className="mx-auto text-gray-300 mb-4"
              />
              <p className="text-gray-500 dark:text-text-dark/50 font-saira text-lg">
                {t('pages.cart.empty')}
              </p>
              <Link
                to="/products"
                className="text-primary font-bold hover:underline mt-2 inline-block"
              >
                {t('pages.cart.continue_shopping')}
              </Link>
            </div>
          )}
        </div>

        <div className="w-full lg:w-[30%] h-fit lg:sticky lg:top-24 bg-white dark:bg-text-light px-4 lg:px-6 py-4 rounded-2xl border border-gray-200 dark:border-text-dark/20 shadow-sm">
          <h2 className="font-saira font-bold dark:text-text-dark text-xl pb-0 pt-2">
            {t('pages.cart.order_summary')}
          </h2>
          {syncedCart.length > 0 && orderId && (
            <div className="mt-2 border-b border-dashed border-gray-400 flex items-center gap-1 mb-4 pb-2">
              <span className="text-[10px] text-gray-600 dark:text-text-dark/60 uppercase tracking-widest font-bold ml-4">
                {t('pages.cart.order_id')}
              </span>
              <span className="text-sm font-mono font-bold text-gray-500 dark:text-text-dark/80 bg-gray-100 dark:bg-text-dark/20 px-[2.25px] py-[0.25px] rounded-md border border-gray-100">
                #{orderId}
              </span>
            </div>
          )}
          <div className="flex flex-col gap-4 font-narrow">
            <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
              <span>{t('pages.cart.subtotal')} ({syncedCart.length} items)</span>
              <span className="font-bold text-gray-900 dark:text-text-dark">
                {convert(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-text-dark/60">
              <span>{t('pages.cart.shipping_fee')}</span>
              <span className="font-bold text-gray-900 dark:text-text-dark">
                {shippingFee === 0 ? (
                  <span className="text-green-600">{t('pages.cart.free')}</span>
                ) : (
                  `$${shippingFee}`
                )}
              </span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between items-center">
              <span className="text-lg dark:text-text-dark font-bold">{t('pages.cart.total')}</span>
              <span className="text-2xl dark:text-text-dark font-bold text-primary">
                {convert(total)}
              </span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              disabled={syncedCart.length === 0}
              className="w-full py-2 bg-primary text-text-dark font-saira font-bold rounded-xl mt-2 hover:bg-primary/80 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
            >
              {t('pages.cart.proceed_to_checkout')}
            </button>
            <p className="text-[11px] text-gray-400 text-center">
              {t('pages.cart.taxes_and_discounts_note')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}