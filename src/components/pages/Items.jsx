import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade } from 'swiper/modules';
import { getBrandLogoUrl } from '../../utils/brandLogos';
import 'swiper/css';
import 'swiper/css/effect-fade';
import Avatar from '../reusable-components/Avatar';
import FeaturedCategories from '../home-components/FeaturedCategories';

export default function Items() {
  const {
    categoriesData,
    productsData,
    wishlist,
    toggleWishlist,
    cart,
    addToCart,
    isLoggedIn,
    currentUser,
  } = useOutletContext();
  const { name } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const [showBuyNowModal, setShowBuyNowModal] = useState(false);
  const [buyNowQty, setBuyNowQty] = useState(1);
  const [buyNowColor, setBuyNowColor] = useState(null);
  const [buyNowItem, setBuyNowItem] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [pendingAction, setPendingAction] = useState('');
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  const [brandImgError, setBrandImgError] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollY } = useScroll();
  const barOpacity = useTransform(scrollY, [200, 400], [0, 1]);
  const barY = useTransform(scrollY, [200, 400], [40, 0]);

  const product = useMemo(() => {
    return productsData.find((item) => item.name === name.replaceAll('-', ' '));
  }, [productsData, name]);

  const categoryCounts = productsData.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const topCategoryIds = [
    'cat1',
    'cat2',
    'cat3',
    'cat4',
    'cat5',
    'cat7',
    isDesktop ? 'cat9' : '',
  ];
  const topCategories = categoriesData.filter((item) =>
    topCategoryIds.includes(item.id)
  );

  const pathnames = location.pathname.split('/').filter((x) => x);

  if (!product) {
    return (
      <div className="p-32 text-center font-saira text-2xl text-gray-400">
        Product not found...
      </div>
    );
  }

  const isWishlisted = wishlist.some((p) => p.id === product.id);
  const isInCart = cart.some((p) => p.id === product.id);
  const discount = product.originalPrice
    ? Math.round(100 - (product.price / product.originalPrice) * 100)
    : 0;
  const Icon = Icons[product.icon] || Icons.Package;
  const activeColor = product.colors[activeColorIndex] || product.colors[0];
  const brandSlug = product.brand.toLowerCase().replace(/\s+/g, '');

  const brandLogoUrl = getBrandLogoUrl(product.brand);

  const requireAuth = (action, fn) => {
    if (!isLoggedIn) {
      setPendingAction(action);
      setShowLoginPopup(true);
      return;
    }
    fn();
  };

  const handleBuyNow = () => {
    const userId = currentUser?.id || '';
    const buyNowProductKey = userId
      ? `buyNowProduct_${userId}`
      : 'buyNowProduct';
    const buyNowOrderIdKey = userId
      ? `buyNowOrderId_${userId}`
      : 'buyNowOrderId';
    const buyNowFingerprintKey = userId
      ? `buyNowFingerprint_${userId}`
      : 'buyNowFingerprint';

    const selectedColor = buyNowColor || product.colors[0];
    const buyNowData = {
      product: { ...product },
      quantity: buyNowQty,
      color: selectedColor,
    };

    localStorage.setItem(buyNowProductKey, JSON.stringify(buyNowData));

    const generateId = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = '';
      for (let i = 0; i < 18; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    };

    localStorage.setItem(buyNowOrderIdKey, JSON.stringify(generateId()));
    localStorage.setItem(buyNowFingerprintKey, JSON.stringify('buynow'));

    setShowBuyNowModal(false);
    setBuyNowItem(null);
    navigate('/checkout', { state: { buyNow: true } });
  };

  const specEntries = Object.entries(product.specs || {});

  return (
    <div className="relative w-full bg-white dark:bg-bg-dark overflow-hidden">
      <div
        className="absolute top-10 left-[-8%] pointer-events-none transition-colors duration-700"
        style={{ opacity: 0.045, color: activeColor }}
      >
        <Icon
          size={780}
          strokeWidth={1}
          className="rotate-12 text-text-light dark:text-text-dark"
        />
      </div>

      <div className="relative z-10 px-4 lg:px-6 py-4 max-w-full mx-auto">
        <div className="flex items-center gap-0.75 -mt-1 text-gray-500 font-saira text-[12px] lg:text-[13px] mb-6 tracking-wide flex-wrap">
          <Link to="/" className="hover:text-primary transition-colors -mt-px">
            ZapBay
          </Link>
          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1;
            let label = value.replace(/-/g, ' ');
            let to = `/${pathnames.slice(0, index + 1).join('/')}`;
            if (value === 'products') {
              label = 'Products';
              to = '/products';
            }

            return (
              <React.Fragment key={index}>
                <Icons.ChevronRight
                  size={12}
                  className="mt-0.5 text-gray-400"
                />
                {last ? (
                  <span className="font-semibold text-gray-600 dark:text-text-dark/60 capitalize">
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
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative aspect-square rounded-[48px] flex items-center justify-center border border-gray-200/60 dark:border-white/5 shadow-2xl overflow-hidden"
              style={{
                background: `radial-gradient(circle at 30% 20%, ${activeColor}22, transparent 60%), linear-gradient(to bottom right, #fafafa, #f0f0f0)`,
              }}
            >
              {discount > 0 && (
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: -12 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  className="absolute top-4 lg:top-8 left-4 lg:left-8 z-20 bg-primary text-text-dark px-3 lg:px-5 p-1.25 lg:py-2 rounded-2xl font-black text-md lg:text-lg shadow-xl"
                >
                  -{discount}%
                </motion.div>
              )}

              <button
                onClick={() =>
                  requireAuth('add to wishlist', () => toggleWishlist(product))
                }
                className={`absolute top-4 lg:top-8 right-4 lg:right-8 z-20 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md transition-all cursor-pointer ${
                  isWishlisted
                    ? 'bg-primary text-white'
                    : 'bg-white/60 dark:bg-black/40 text-gray-500 hover:text-primary'
                }`}
              >
                <Icons.Heart
                  size={22}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>

              <Swiper
                effect={'fade'}
                modules={[EffectFade]}
                onSwiper={(s) => (swiperRef.current = s)}
                onSlideChange={(s) => setActiveColorIndex(s.activeIndex)}
                className="w-full h-full"
              >
                {product.colors.map((color, index) => (
                  <SwiperSlide
                    key={index}
                    className="flex items-center justify-center p-6 lg:p-16 w-full"
                  >
                    <motion.div
                      animate={{ y: [0, -16, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 4,
                        ease: 'easeInOut',
                      }}
                    >
                      <Icon
                        style={{
                          color,
                          filter: `drop-shadow(0 30px 30px ${color}44)`,
                        }}
                        size={isDesktop ? 280 : 180}
                        className="text-center mx-auto my-auto dark:text-text-dark translate-y-8"
                      />
                    </motion.div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="absolute bottom-4 lg:bottom-8 left-1/2 -translate-x-1/2 flex gap-3 bg-gray-300/20 dark:bg-black/40 backdrop-blur-xl p-2.5 rounded-3xl border border-white/30 shadow-lg z-30">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => swiperRef.current?.slideTo(i)}
                    onMouseEnter={() => swiperRef.current?.slideTo(i)}
                    className={`w-7 lg:w-9 h-7 lg:h-9 rounded-full transition-all cursor-pointer ${
                      activeColorIndex === i
                        ? 'border-primary border-[3px] scale-125'
                        : 'dark:border-white border-black border-2 opacity-60 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
          <div className="flex flex-col gap-5 lg:gap-7 py-2 lg:py-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-[44px] lg:text-5xl font-saira font-black text-gray-900 dark:text-white leading-[0.95]">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="relative w-6 h-6 shrink-0 flex items-center justify-center bg-white rounded-full border border-gray-200 dark:border-white/10">
                    {brandLogoUrl && !brandImgError ? (
                      <img
                        onClick={() => navigate(`/brand/${product.brand}`)}
                        src={brandLogoUrl}
                        alt={product.brand}
                        className="w-8 h-8 object-contain cursor-pointer"
                        onError={() => setBrandImgError(true)}
                      />
                    ) : (
                      <div className="fallback-avatar w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                        <Icons.User size={11} strokeWidth={2.5} />
                      </div>
                    )}
                  </div>
                  <span
                    onClick={() => navigate(`/brand/${product.brand}`)}
                    className="text-[14px] font-saira font-semibold text-gray-700 dark:text-gray-300 hover:text-primary/80 hover:underline cursor-pointer transition-colors"
                  >
                    {product.brand}
                  </span>
                </div>

                <span className="text-gray-300 dark:text-white/20">•</span>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Icons.Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? '#FFB800' : 'none'}
                      className={
                        i < Math.floor(product.rating)
                          ? 'text-[#FFB800]'
                          : 'text-gray-300'
                      }
                    />
                  ))}
                  <span className="ml-1.5 font-bold text-[16px] text-gray-800 dark:text-white">
                    {product.rating}
                  </span>
                  <span
                    onClick={() =>
                      document
                        .getElementById('rating-panel')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="ml-1 text-gray-500 dark:text-gray-400 text-[13px] font-medium hover:underline decoration-primary underline-offset-4 cursor-pointer"
                  >
                    ({product.reviewCount} verified reviews)
                  </span>
                </div>
              </div>
            </motion.div>
            <div className="rounded-[28px] border border-primary/15 bg-linear-to-br from-primary/6 to-transparent dark:from-primary/10 dark:to-white/2 p-7">
              <div className="flex items-start gap-8 flex-wrap">
                <div>
                  <p className="text-[11px] font-saira font-bold text-gray-500 dark:text-gray-500 uppercase tracking-widest mb-1.5">
                    {product.originalPrice ? 'After discount' : 'Price'}
                  </p>
                  <span className="text-[40px] leading-none font-black font-saira text-primary">
                    ${product.price}
                  </span>
                </div>

                {product.originalPrice && (
                  <>
                    <div>
                      <p className="text-[11px] font-saira font-bold text-gray-500 dark:text-gray-500 uppercase tracking-widest mb-1.5">
                        Original
                      </p>
                      <span className="text-2xl font-bold text-[#0066cc] line-through">
                        ${product.originalPrice}
                      </span>
                    </div>

                    <span className="ml-auto mt-0.5 font-saira bg-primary text-white text-[13px] font-black px-3.5 py-1.5 rounded-full shadow-lg shadow-primary/25">
                      {discount} % off
                    </span>
                  </>
                )}
              </div>

              {product.originalPrice && (
                <p className="-mt-6 lg:mt-4 text-[13px] text-gray-500 dark:text-gray-400 font-narrow flex justify-start items-center gap-1">
                  <span>You save </span>
                  <span className="font-bold text-[15px] text-primary">
                    ${Math.floor(product.originalPrice - product.price)}
                  </span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <SpecCard
                icon={<Icons.Cpu size={20} />}
                label="Processor"
                value={product.specs.Processor || 'High-End'}
              />
              <SpecCard
                icon={<Icons.BatteryCharging size={20} />}
                label="Battery"
                value={product.specs.Battery || 'All Day'}
              />
              <SpecCard
                icon={<Icons.ShieldCheck size={20} />}
                label="Warranty"
                value="2 Years"
              />
            </div>

            <div className="flex items-center justify-between text-[12px] text-gray-500 dark:text-gray-400 font-narrow px-1">
              <span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {product.stockCount}
                </span>{' '}
                left in stock
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                In high demand
              </span>
            </div>

            <div className="flex flex-col gap-3 -mt-4 lg:-mt-6">
              <div className="flex gap-3">
                <motion.button
                  onClick={() =>
                    requireAuth('add to cart', () => addToCart(product))
                  }
                  whileTap={{ scale: 0.96 }}
                  className={`flex-2 py-3.5 rounded-2xl font-black font-saira text-[15px] flex items-center justify-center gap-3 transition-all cursor-pointer ${
                    isInCart
                      ? 'bg-emerald-500 text-white'
                      : 'bg-primary text-text-dark hover:shadow-[0_0_30px_rgba(255,107,0,0.35)]'
                  }`}
                >
                  {isInCart ? (
                    <Icons.CheckCircle size={20} />
                  ) : (
                    <Icons.ShoppingBag size={20} />
                  )}
                  {isInCart ? 'In your cart' : 'Add to cart'}
                </motion.button>

                <motion.button
                  onClick={() =>
                    requireAuth('add to wishlist', () =>
                      toggleWishlist(product)
                    )
                  }
                  whileTap={{ scale: 0.96 }}
                  className={`flex-1 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
                    isWishlisted
                      ? 'bg-primary border-primary text-white'
                      : 'border-gray-200 dark:border-white/10 text-gray-400 hover:border-primary hover:text-primary'
                  }`}
                >
                  <Icons.Heart
                    size={22}
                    fill={isWishlisted ? 'currentColor' : 'none'}
                  />
                </motion.button>
              </div>

              <motion.button
                onClick={() =>
                  requireAuth('buy now', () => {
                    setBuyNowItem(product);
                    setBuyNowQty(1);
                    setBuyNowColor(product.colors[0] || null);
                    setShowBuyNowModal(true);
                  })
                }
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-gray-800 font-saira dark:bg-white text-white dark:text-black rounded-2xl font-black text-[15px] uppercase tracking-[0.15em] hover:bg-black dark:hover:bg-gray-100 transition-all cursor-pointer flex items-center justify-center gap-3"
              >
                <Icons.ShoppingCart size={16} fill="currentColor" />
                Buy it now
              </motion.button>
            </div>
          </div>
        </div>

        <div className="mt-14 lg:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-saira font-black mb-7 flex items-center gap-3 text-gray-900 dark:text-white">
              <span className="w-10 h-1 bg-primary rounded-full" />
              The full story
            </h2>
            <p className="text-xl font-narrow text-blue-400 leading-relaxed">
              "{product.description}"
            </p>

            <div className="relative mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className="absolute top-20 lg:-top-8 left-0 lg:left-[22%] pointer-events-none transition-colors duration-700"
                style={{ opacity: 0.045, color: activeColor }}
              >
                <Icons.Zap
                  size={460}
                  strokeWidth={1}
                  className="rotate-12 dark:text-text-dark"
                />
              </div>
              {specEntries.map(([key, value], i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="p-5 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5"
                >
                  <p className="text-[10px] font-black text-primary font-saira uppercase tracking-[0.2em] mb-1">
                    {key}
                  </p>
                  <p className="text-lg font-bold text-gray-800 font-narrow ml-4 dark:text-white">
                    {value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4" id="rating-panel">
            <div className="lg:sticky lg:top-24 bg-[#0B1530] rounded-[30px] p-9 text-white shadow-2xl">
              <h3 className="text-xl font-bold font-saira mb-4 flex justify-start items-center gap-2 -ml-4">
                <span className="w-5 h-1 bg-primary rounded-full" />
                User sentiment
              </h3>
              <div className="flex items-baseline gap-2 mb-1.5">
                <span className="text-6xl font-saira font-black text-primary">
                  {product.rating}
                </span>
                <span className="text-lg opacity-40">/ 5.0</span>
              </div>
              <p className="text-[13px] opacity-60 mb-8 font-narrow">
                Based on {product.reviewCount} verified purchases
              </p>

              <div className="space-y-3.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = product.ratingBreakdown[star] || 0;
                  const total = Object.values(product.ratingBreakdown).reduce(
                    (a, b) => a + b,
                    0
                  );
                  const progress = total > 0 ? (count / total) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-[11px] font-bold w-3 opacity-70">
                        {star}
                      </span>
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="h-full bg-primary rounded-full"
                        />
                      </div>
                      <span className="text-[10px] font-bold opacity-60 w-8 text-right">
                        {Math.round(progress)}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-28">
          <h2 className="text-2xl font-saira font-black mb-10 text-center text-gray-900 dark:text-white">
            What the community says
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {product.reviews.map((r) => (
              <div
                key={r.id}
                className="break-inside-avoid bg-white dark:bg-white/5 p-7 rounded-[28px] border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-3">
                    <Avatar name={r.name} size="w-9 h-9" />
                    <div>
                      <p className="font-bold text-[14px] font-saira text-gray-900 dark:text-white flex items-center gap-1">
                        {r.name}
                        {r.verified && (
                          <Icons.BadgeCheck
                            size={13}
                            className="text-primary"
                          />
                        )}
                      </p>
                      <p className="text-[10px] text-gray-400 font-narrow uppercase font-bold tracking-wide">
                        {r.date}
                      </p>
                    </div>
                  </div>
                  <div className="bg-primary/10 text-primary px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0">
                    ★ {r.rating}
                  </div>
                </div>
                <p className="text-[14px] text-gray-600 dark:text-gray-400 font-narrow leading-relaxed">
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-1.25 lg:gap-2">
              <Icons.Boxes
                strokeWidth={1}
                size={isDesktop ? 24 : 18}
                className="text-primary hover:rotate-180"
              />
              <span className="font-saira dark:text-text-dark font-semibold text-[16px] lg:text-[20px]">
                Featured categories
              </span>
            </div>
            <div
              onClick={() => navigate('/featured-categories')}
              className="flex justify-center items-center gap-1 text-primary cursor-pointer active:[&_svg]:translate-x-1"
            >
              <span className="font-saira font-semibold text-[13px] lg:text-[16px] hover:underline select-none">
                View all
              </span>
              <Icons.MoveRight size={isDesktop ? 24 : 18} className=" " />
            </div>
          </div>
          <FeaturedCategories
            topCategories={topCategories}
            categoryCounts={categoryCounts}
          />
        </div>
      </div>

      <motion.div
        style={{ opacity: barOpacity, y: barY }}
        className="hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-100 w-[92%] max-w-150 bg-gray-900/75 backdrop-blur-2xl px-4 py-3 rounded-[26px] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] lg:flex items-center justify-between pointer-events-auto"
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white/50 rounded-xl flex items-center justify-center text-primary shrink-0">
            <Icon size={20} />
          </div>
          <div className="hidden sm:block">
            <p className="text-white font-saira font-bold text-[13px] truncate max-w-50">
              {product.name}
            </p>
            <p className="text-primary font-saira font-black text-[15px]">
              ${product.price}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/cart')}
            className="p-3 text-white hover:text-primary transition-colors cursor-pointer"
          >
            <Icons.ShoppingCart size={20} />
          </button>
          <button
            onClick={() => requireAuth('add to cart', () => addToCart(product))}
            className={`px-6 py-2.5 rounded-2xl font-saira font-black uppercase tracking-widest text-[12px] hover:scale-105 transition-transform cursor-pointer ${
              isInCart
                ? 'bg-emerald-500 text-white'
                : 'bg-primary text-text-dark'
            }`}
          >
            {isInCart ? 'In cart' : 'Add to cart'}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showBuyNowModal && buyNowItem && (
          <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-md p-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-[#1A1A1E] rounded-2xl shadow-2xl py-6 px-8 max-w-md w-full border border-white/5"
            >
              <div className="flex justify-between items-center mb-7">
                <h3 className="text-2xl font-saira font-black text-gray-900 dark:text-white">
                  Checkout
                </h3>
                <button
                  onClick={() => setShowBuyNowModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors cursor-pointer"
                >
                  <Icons.X size={24} />
                </button>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-5 p-5 bg-gray-200 dark:bg-white/15 rounded-3xl">
                  {Icons[buyNowItem.icon] &&
                    React.createElement(Icons[buyNowItem.icon], {
                      size: 44,
                      className: 'text-primary',
                    })}
                  <div>
                    <h4 className="font-bold font-saira text-gray-900 dark:text-white leading-tight">
                      {buyNowItem.name}
                    </h4>
                    <p className="text-primary font-saira font-black text-lg">
                      ${buyNowItem.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between font-saira px-1">
                  <span className="font-bold text-gray-500 uppercase tracking-widest text-[11px]">
                    Quantity :
                  </span>
                  <div className="flex items-center bg-gray-200 dark:bg-white/10 rounded-2xl p-1">
                    <button
                      onClick={() => setBuyNowQty(Math.max(1, buyNowQty - 1))}
                      className="w-9 h-9 flex items-center justify-center font-bold hover:bg-white dark:hover:bg-black rounded-xl transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-11 text-center font-black">
                      {buyNowQty}
                    </span>
                    <button
                      onClick={() => setBuyNowQty(buyNowQty + 1)}
                      className="w-9 h-9 flex items-center justify-center font-bold hover:bg-white dark:hover:bg-black rounded-xl transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-gray-500 font-saira uppercase tracking-widest text-[11px] block mb-2 px-1">
                    Color
                  </span>
                  <div className="flex gap-2 px-1">
                    {buyNowItem.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setBuyNowColor(color)}
                        className={`w-9 h-9 rounded-full border-2 transition-all cursor-pointer ${
                          buyNowColor === color
                            ? 'border-primary scale-110'
                            : 'border-gray-300 dark:border-white/20'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-3.5 bg-primary font-saira text-text-dark font-black rounded-2xl shadow-md shadow-primary/25 hover:scale-[1.02] transition-all uppercase tracking-[0.15em] cursor-pointer"
                >
                  Confirm order
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLoginPopup && (
          <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-md p-2">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-white dark:bg-[#1A1A1E] rounded-3xl p-8 max-w-sm w-full text-center border border-white/5 shadow-2xl"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-[28px] flex items-center justify-center mx-auto mb-7 text-primary">
                <Icons.Lock size={40} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-saira font-black text-gray-900 dark:text-white mb-3">
                Hold on!
              </h3>
              <p className="text-gray-500 dark:text-gray-400 font-narrow leading-relaxed mb-9">
                You need to be part of the ZapBay family to{' '}
                <span className="text-primary font-bold">{pendingAction}</span>.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setShowLoginPopup(false);
                    navigate('/sign-in');
                  }}
                  className="w-full py-3 bg-primary font-saira text-text-dark font-black rounded-2xl shadow-md shadow-primary/25 hover:bg-primary/90 transition-all uppercase tracking-widest cursor-pointer"
                >
                  Sign in
                </button>
                <button
                  onClick={() => setShowLoginPopup(false)}
                  className="w-full py-2.5 text-gray-400 font-saira font-bold hover:text-gray-600 transition-colors cursor-pointer"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const SpecCard = ({ icon, label, value }) => (
  <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-3xl border border-gray-2300 dark:border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-all">
    <div className="text-primary mb-2 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <p className="text-[9px] font-black text-gray-400 font-saira uppercase tracking-widest mt-0.5">
      {label}
    </p>
    <p className="text-xs font-bold text-gray-800 font-narrow tracking-wider dark:text-white truncate w-full">
      {value}
    </p>
  </div>
);