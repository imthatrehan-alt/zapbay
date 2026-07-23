import React, { useState, useMemo, useEffect } from 'react'
import { Link, Navigate, useLocation, useOutletContext } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useTranslation } from 'react-i18next'

export default function History() {
  const { t } = useTranslation()
  const location = useLocation()
  const { currentUser, isLoggedIn } = useOutletContext()
  const userId = currentUser?.id || ''
  const ordersKey = userId ? `orderHistory_${userId}` : 'orderHistory'
  const pathnames = location.pathname.split('/').filter((x) => x)
  const [orders] = useLocalStorage(ordersKey, [])
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedOrder, setExpandedOrder] = useState(null)

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024)
  
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(interval)
  }, [])

  const formatTimeAgo = (timestamp) => {
    const seconds = Math.floor((now - timestamp) / 1000)
    if (seconds < 10) return t('pages.orders.time_just_now')
    if (seconds < 60) return `${seconds}${t('pages.orders.time_sec_ago')}`
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}${t('pages.orders.time_min_ago')}`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}${t('pages.orders.time_hr_ago')}`
    const days = Math.floor(hours / 24)
    if (days < 30) return `${days}${t('pages.orders.time_days_ago')}`
    const months = Math.floor(days / 30)
    if (months < 12) return `${months}${t('pages.orders.time_months_ago')}`
    return `${Math.floor(days / 365)}${t('pages.orders.time_years_ago')}`
  }

  const getOrderStatus = (createdAt) => {
    const stepTimes = [
      createdAt,
      createdAt + 10 * 60 * 1000,
      createdAt + 15 * 60 * 1000,
      createdAt + 35 * 60 * 1000,
      createdAt + 50 * 60 * 1000,
    ]

    let step = 1
    for (let i = 0; i < stepTimes.length; i++) {
      if (now >= stepTimes[i]) step = i + 1
      else break
    }

    return {
      step: Math.min(step, 5),
      stepTimes: stepTimes,
    }
  }

  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [orders, searchQuery])

  const stepColorMap = [
    '',
    'bg-yellow-100 text-yellow-700',
    'bg-sky-100 text-sky-700',
    'bg-indigo-100 text-indigo-700',
    'bg-purple-100 text-purple-700',
    'bg-green-100 text-green-600',
  ]

  return (
    <div className="px-4 lg:px-6 py-2 w-full flex flex-col gap-y-4 mb-8">
      <div className="flex justify-between items-center">
        <div className="text-gray-600 font-saira text-[13px] flex items-center gap-1">
          <Link to="/" className="hover:text-primary transition-colors -mt-px">
            ZapBay
          </Link>
          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1
            const label =
              value === 'history'
                ? t('pages.orders.order_history')
                : value.replace(/-/g, ' ')
            const to = `/${pathnames.slice(0, index + 1).join('/')}`
            return (
              <React.Fragment key={index}>
                <Icons.ChevronRight
                  size={12}
                  className="mt-0.5 text-gray-400"
                />
                {last ? (
                  <span className="font-semibold text-gray-500 capitalize">
                    {label}
                  </span>
                ) : (
                  <Link
                    to={to}
                    className="hover:text-primary transition-colors capitalize"
                  >
                    {label}
                  </Link>
                )}
              </React.Fragment>
            )
          })}
        </div>
      </div>
      <div className=" lg:px-8 py-2 w-full flex flex-col gap-y-6 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold font-saira text-gray-800 dark:text-text-dark">
              {t('pages.orders.order_history')}
            </h1>
            <p className="text-sm text-gray-500 dark:text-text-dark/50 font-narrow">
              {t('pages.orders.track_manage_purchases')}
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Icons.Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-text-dark/40"
              size={18}
            />
            <input
              type="text"
              placeholder={t('pages.orders.search_by_order_id')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-text-light dark:text-text-dark border border-gray-200 dark:border-text-dark/20 rounded-xl outline-none focus:border-primary shadow-sm font-narrow"
            />
          </div>
        </div>
        <div className='lg:px-6 overflow-y-auto h-screen no-scrollBar lg:h-auto lg:overflow-y-hidden'>

        <div className="flex flex-col gap-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => {
              const status = getOrderStatus(order.createdAt)
              const isExpanded = expandedOrder === order.id

              const timelineSteps = [
                {
                  label: t('pages.orders.payment_confirmed'),
                  icon: <Icons.CreditCard size={16} />,
                  timestamp: status.stepTimes[0],
                },
                {
                  label: t('pages.orders.order_packed'),
                  icon: <Icons.Package size={16} />,
                  timestamp: status.stepTimes[1],
                },
                {
                  label: t('pages.orders.shipped'),
                  icon: <Icons.Truck size={16} />,
                  timestamp: status.stepTimes[2],
                },
                {
                  label: t('pages.orders.out_for_delivery'),
                  icon: <Icons.MapPin size={16} />,
                  timestamp: status.stepTimes[3],
                },
                {
                  label: t('pages.orders.delivered'),
                  icon: <Icons.CheckCircle2 size={16} />,
                  timestamp: status.stepTimes[4],
                },
              ]

              return (
                <div
                  key={order.id}
                  className="bg-white dark:bg-text-light rounded-2xl border border-gray-300 dark:border-text-light/30 shadow-sm overflow-hidden transition-all hover:border-primary"
                >
                  <div
                    onClick={() =>
                      setExpandedOrder(isExpanded ? null : order.id)
                    }
                    className="p-2 py-2.75 lg:p-5 w-full flex flex-wrap items-center justify-between cursor-pointer hover:bg-gray-50 hover:dark:bg-text-light/90 transition-colors"
                  >
                    <div className="flex items-center gap-2 lg:gap-4 w-1/2 lg:w-[25%]">
                      <div className="p-2 lg:p-3 bg-primary/10 rounded-xl text-primary">
                        <Icons.ShoppingBag size={isDesktop ? 24 : 18} />
                      </div>
                      <div className="flex flex-col justify-between items-start">
                        <p className="text-[10px] lg:text-xs font-bold font-saira text-gray-400 dark:text-text-dark/40 uppercase tracking-widest">
                          {t('pages.orders.order_id')}
                        </p>
                        <p className="font-bold text-[8px] lg:text-[14px] font-narrow tracking-wider text-gray-600 dark:text-text-dark/60 -mb-1">
                          #{order.id}
                        </p>
                      </div>
                    </div>

                    <div className="hidden md:block w-[25%] font-saira">
                      <p className="text-xs font-bold text-gray-400 dark:text-text-dark/40 uppercase tracking-widest text-center mb-1">
                        {t('pages.orders.items')}
                      </p>
                      <p className="font-bold text-gray-700 dark:text-text-dark/90 text-center">
                        {order.items.length}
                      </p>
                    </div>

                    <div className="hidden md:block w-[25%] font-saira">
                      <p className="text-xs font-bold text-gray-400 dark:text-text-dark/40 uppercase tracking-widest text-center mb-1">
                        {t('pages.orders.total_amount')}
                      </p>
                      <p className="font-bold text-primary text-center">
                        {order.totalInCurrency || `$${order.total.toFixed(2)}`}
                      </p>
                    </div>
                    <div className="flex justify-end items-center gap-2 lg:gap-8 w-1/2 lg:w-[25%] font-saira">
                      <div
                        className={`px-4 py-1.5 rounded-full text-[10px] lg:text-xs font-bold flex items-center gap-2 ${stepColorMap[status.step]}`}
                      >
                        {timelineSteps[status.step - 1].icon}
                        {timelineSteps[status.step - 1].label}
                      </div>
                      <Icons.ChevronDown size={isDesktop ? 24 : 18}
                        className={`text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="border-t border-gray-50 dark:border-text-dark/50 bg-gray-400/30 dark:bg-text-dark/5"
                      >
                        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
                          <div className="flex flex-col gap-4">
                            <h3 className="font-bold text-gray-800 dark:text-text-dark mb-2 flex items-center gap-2 font-saira">
                              <Icons.MapPin
                                size={18}
                                className="text-primary"
                              />
                              {t('pages.orders.live_tracking')}
                            </h3>

                            <div className="relative ml-4 pl-6 py-2 flex flex-col gap-8 border-dashed lg:border-r-[1.25px] lg:border-r-gray-500">
                              <div className="absolute left-1.75 top-0 bottom-0 w-[2.5px] border-l-2 border-dashed border-gray-200"></div>

                              <div
                                className="absolute left-1.75 top-0 w-[2.5px] rounded-full bg-primary transition-all duration-1000"
                                style={{
                                  height: `${(status.step / 5) * 100}%`,
                                }}
                              ></div>
                              {timelineSteps.map((step, index) => {
                                const stepIndex = index + 1
                                const isActive = status.step >= stepIndex
                                const showCurrentTimer =
                                  isActive && index === status.step - 1

                                return (
                                  <div
                                    key={index}
                                    className="relative flex items-start gap-4 font-saira"
                                  >
                                    <div
                                      className={`w-4 h-4 ml-[-23.65px] rounded-full border-4 border-white shadow-sm z-10 mt-1 shrink-0 ${isActive ? 'bg-primary' : 'bg-gray-200'}`}
                                    ></div>
                                    <div
                                      className={`flex items-start gap-3 ${isActive ? 'opacity-100' : 'opacity-40'}`}
                                    >
                                      <div
                                        className={`p-1.5 -mt-0.5 rounded-lg ${isActive ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500 dark:text-text-light'}`}
                                      >
                                        {step.icon}
                                      </div>
                                      <div className="flex flex-col gap-0.5 mt-0.5">
                                        <p
                                          className={`text-sm font-bold ${isActive ? 'text-gray-800 dark:text-text-dark' : 'text-gray-500 dark:text-text-dark'}`}
                                        >
                                          {step.label}
                                        </p>
                                        {showCurrentTimer && (
                                          <p className="text-[10px] text-gray-500 dark:text-text-dark/50 font-medium uppercase tracking-tighter">
                                            {formatTimeAgo(step.timestamp)}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                          <div className="flex flex-col gap-4 pt-4 lg:pt-0 border-dashed border-t-[1.25px] border-t-gray-500 lg:border-none">
                            <h3 className="font-bold font-saira text-gray-800 dark:text-text-dark mb-2 flex items-center gap-2">
                              <Icons.List size={18} className="text-primary" />
                              {t('pages.orders.order_items')}
                            </h3>
                            {order.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex font-saira items-center justify-between bg-white dark:bg-text-light p-3 rounded-xl border border-gray-100 dark:border-text-dark/10"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 bg-gray-400 rounded-lg flex items-center justify-center text-gray-100 dark:text-text-dark/80">
                                    {Icons[item.icon] ? (
                                      React.createElement(Icons[item.icon], {
                                        size: 24,
                                      })
                                    ) : (
                                      <Icons.Package size={24} />
                                    )}
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-gray-800 dark:text-text-dark leading-tight mb-1">
                                      {item.name}
                                    </p>
                                    <p className="text-[12px] font-narrow tracking-wide text-gray-500 dark:text-text-dark/50 uppercase">
                                      {item.brand}&nbsp;&nbsp; |
                                      &nbsp;&nbsp;Qty: {item.quantity}
                                    </p>
                                  </div>
                                </div>
                                <span className="font-bold text-primary text-sm">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })
          ) : (
            <div className="py-20 text-center bg-white dark:bg-text-light rounded-3xl border border-dashed border-gray-200 dark:border-text-dark/20">
              <Icons.SearchX size={64} className="mx-auto text-gray-200 dark:text-text-dark mb-4" />
              <p className="text-gray-500 dark:border-text-dark font-saira text-lg">
                {t('pages.orders.no_orders_found')}
              </p>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  )
}
