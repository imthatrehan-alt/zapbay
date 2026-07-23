import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './i18n'
import './index.css'
import App from './App.jsx'
import { SnackbarProvider } from 'notistack'
import NotFound from './components/pages/NotFound.jsx'
import HomeShimmer from './components/shimmer-pages/HomeShimmer.jsx'
import FeaturedShimmer from './components/shimmer-pages/FeaturedShimmer.jsx'
import CategoriesShimmer from './components/shimmer-pages/CategoriesShimmer.jsx'
import ItemsShimmer from './components/shimmer-pages/ItemsShimmer.jsx'
import AccountShimmer from './components/shimmer-pages/AccountShimmer.jsx'
import WishlistShimmer from './components/shimmer-pages/WishlistShimmer.jsx'
import CartShimmer from './components/shimmer-pages/CartShimmer.jsx'
import CheckoutShimmer from './components/shimmer-pages/CheckoutShimmer.jsx'
import PaymentShimmer from './components/shimmer-pages/PaymentShimmer.jsx'
import HistoryShimmer from './components/shimmer-pages/HistoryShimmer.jsx'
import AboutShimmer from './components/shimmer-pages/AboutShimmer.jsx'
import BlogShimmer from './components/shimmer-pages/BlogShimmer.jsx'
import CustomerServiceShimmer from './components/shimmer-pages/CustomerServiceShimmer.jsx'
import FAQShimmer from './components/shimmer-pages/FAQShimmer.jsx'
import ReturnsShimmer from './components/shimmer-pages/ReturnsShimmer.jsx'
import WarrantyShimmer from './components/shimmer-pages/WarrantyShimmer.jsx'
import HelpCenterShimmer from './components/shimmer-pages/HelpCenterShimmer.jsx'
import PrivacyPolicyShimmer from './components/shimmer-pages/PrivacyPolicyShimmer.jsx'
import TermsShimmer from './components/shimmer-pages/TermsShimmer.jsx'
import SignInShimmer from './components/shimmer-pages/SignInShimmer.jsx'
import SignUpShimmer from './components/shimmer-pages/SignUpShimmer.jsx'

const Home = lazy(() => import('./components/pages/Home.jsx'))
const Featured = lazy(() => import('./components/pages/Featured.jsx'))
const Categories = lazy(() => import('./components/pages/Categories.jsx'))
const Products = lazy(() => import('./components/pages/Products.jsx'))
const Deals = lazy(() => import('./components/pages/Deals.jsx'))
const Sellers = lazy(() => import('./components/pages/Sellers.jsx'))
const Brands = lazy(() => import('./components/pages/Brands.jsx'))
const Items = lazy(() => import('./components/pages/Items.jsx'))
const Account = lazy(() => import('./components/pages/Account.jsx'))
const Wishlist = lazy(() => import('./components/pages/Wishlist.jsx'))
const Cart = lazy(() => import('./components/pages/Cart.jsx'))
const Checkout = lazy(() => import('./components/pages/Checkout.jsx'))
const Payment = lazy(() => import('./components/pages/Payment.jsx'))
const History = lazy(() => import('./components/pages/History.jsx'))
const About = lazy(() => import('./components/footer-components/About.jsx'))
const Blog = lazy(() => import('./components/footer-components/Blog.jsx'))
const CustomerService = lazy(
  () => import('./components/footer-components/CustomerService.jsx'),
)
const FAQ = lazy(() => import('./components/footer-components/FAQ.jsx'))
const Returns = lazy(() => import('./components/footer-components/Returns.jsx'))
const Warranty = lazy(
  () => import('./components/footer-components/Warranty.jsx'),
)
const HelpCenter = lazy(
  () => import('./components/footer-components/HelpCenter.jsx'),
)
const PrivacyPolicy = lazy(
  () => import('./components/footer-components/PrivacyPolicy.jsx'),
)
const Terms = lazy(() => import('./components/footer-components/Terms.jsx'))
const SignIn = lazy(() => import('./components/pages/SignIn.jsx'))
const SignUp = lazy(() => import('./components/pages/SignUp.jsx'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<HomeShimmer />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/featured-categories',
        element: (
          <Suspense fallback={<FeaturedShimmer />}>
            <Featured />
          </Suspense>
        ),
      },
      {
        path: '/category/:slug',
        element: (
          <Suspense fallback={<CategoriesShimmer />}>
            <Categories />
          </Suspense>
        ),
      },
      {
        path: '/products',
        element: (
          <Suspense fallback={<CategoriesShimmer />}>
            <Products />
          </Suspense>
        ),
      },
      {
        path: '/flash-deals',
        element: (
          <Suspense fallback={<CategoriesShimmer />}>
            <Deals />
          </Suspense>
        ),
      },
      {
        path: '/best-sellers',
        element: (
          <Suspense fallback={<CategoriesShimmer />}>
            <Sellers />
          </Suspense>
        ),
      },
      {
        path: '/brand/:brand',
        element: (
          <Suspense fallback={<CategoriesShimmer />}>
            <Brands />
          </Suspense>
        ),
      },
      {
        path: '/products/:name',
        element: (
          <Suspense fallback={<ItemsShimmer />}>
            <Items />
          </Suspense>
        ),
      },
      {
        path: '/sign-in',
        element: (
          <Suspense fallback={<SignInShimmer />}>
            <SignIn />
          </Suspense>
        ),
      },
      {
        path: '/sign-up',
        element: (
          <Suspense fallback={<SignUpShimmer />}>
            <SignUp />
          </Suspense>
        ),
      },
      {
        path: '/wishlist',
        element: (
          <Suspense fallback={<WishlistShimmer />}>
            <Wishlist />
          </Suspense>
        ),
      },
      {
        path: '/account',
        element: (
          <Suspense fallback={<AccountShimmer />}>
            <Account />
          </Suspense>
        ),
      },
      {
        path: '/cart',
        element: (
          <Suspense fallback={<CartShimmer />}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: '/checkout',
        element: (
          <Suspense fallback={<CheckoutShimmer />}>
            <Checkout />
          </Suspense>
        ),
      },
      {
        path: '/payment',
        element: (
          <Suspense fallback={<PaymentShimmer />}>
            <Payment />
          </Suspense>
        ),
      },
      {
        path: '/history',
        element: (
          <Suspense fallback={<HistoryShimmer />}>
            <History />
          </Suspense>
        ),
      },
      {
        path: '/about',
        element: (
          <Suspense fallback={<AboutShimmer />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: '/blog',
        element: (
          <Suspense fallback={<BlogShimmer />}>
            <Blog />
          </Suspense>
        ),
      },
      {
        path: '/customer-service',
        element: (
          <Suspense fallback={<CustomerServiceShimmer />}>
            <CustomerService />
          </Suspense>
        ),
      },
      {
        path: '/returns',
        element: (
          <Suspense fallback={<ReturnsShimmer />}>
            <Returns />
          </Suspense>
        ),
      },
      {
        path: '/warranty',
        element: (
          <Suspense fallback={<ReturnsShimmer />}>
            <Warranty />
          </Suspense>
        ),
      },
      {
        path: '/faq',
        element: (
          <Suspense fallback={<FAQShimmer />}>
            <FAQ />
          </Suspense>
        ),
      },
      {
        path: '/help-center',
        element: (
          <Suspense fallback={<HelpCenterShimmer />}>
            <HelpCenter />
          </Suspense>
        ),
      },
      {
        path: '/privacy-policy',
        element: (
          <Suspense fallback={<PrivacyPolicyShimmer />}>
            <PrivacyPolicy />
          </Suspense>
        ),
      },
      {
        path: '/terms',
        element: (
          <Suspense fallback={<TermsShimmer />}>
            <Terms />
          </Suspense>
        ),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <SnackbarProvider
    maxSnack={3}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
    autoHideDuration={3000}
  >
    <RouterProvider router={router} />
  </SnackbarProvider>,
)
