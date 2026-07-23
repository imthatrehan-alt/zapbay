import { useEffect, useState } from 'react'
import Header from './components/pages/Header'
import './App.css'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './components/pages/Footer'
import ChatBot from './components/pages/ChatBot.jsx'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ThemeProvider } from './context/ThemeContext.jsx'

function App() {
  const [categoriesData, setCategoriesData] = useState([])
  const [productsData, setProductsData] = useState([])

  const [users, setUsers] = useLocalStorage('users', [])
  const [currentUser, setCurrentUser] = useLocalStorage('currentUser', {})
  const isLoggedIn = currentUser && Object.keys(currentUser).length > 0
  const userId = currentUser?.id || ''

  const wishlistKey = userId ? `wishlist_${userId}` : 'wishlist'
  const cartKey = userId ? `cart_${userId}` : 'cart'

  const [wishlist, setWishlist] = useLocalStorage(wishlistKey, [])
  const [cart, setCart] = useLocalStorage(cartKey, [])

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const isExist = prev.find((item) => item.id === product.id)
      if (isExist) {
        return prev.filter((item) => item.id !== product.id)
      }
      return [...prev, product]
    })
  }

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    )
  }

  useEffect(() => {
    fetch('https://zapbay-api-production.up.railway.app/categories')
      .then((res) => res.json())
      .then((data) => setCategoriesData(data))
  }, [])

  useEffect(() => {
    fetch('https://zapbay-api-production.up.railway.app/products')
      .then((res) => res.json())
      .then((data) => setProductsData(data))
  }, [])

  const location = useLocation()
  const pathnames =
    location.pathname.includes('sign-in') ||
    location.pathname.includes('sign-up') 
  const isAuthPage = pathnames === true
  const isAccountPage = location.pathname.includes('account')  === true

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  useEffect(() => {
    if (currentUser) {
      setFirstName(currentUser.firstName || '')
      setLastName(currentUser.lastName || '')
    }
  }, [currentUser])

  return (
    <>
      <ThemeProvider>
        <div className="min-h-screen w-full">
          <Header
            categoriesData={categoriesData}
            productsData={productsData}
            wishlist={wishlist}
            cartCount={cart.length}
            isAuthPage={isAuthPage}
            isAccountPage={isAccountPage}
            isLoggedIn={isLoggedIn}
            firstName={firstName}
            lastName={lastName}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
          />
          <ChatBot
          users={users}
          setUsers={setUsers}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
        />
          <main className="w-full">
            <Outlet
              context={{
                categoriesData,
                productsData,
                wishlist,
                toggleWishlist,
                cart,
                setCart,
                addToCart,
                removeFromCart,
                updateQuantity,
                isLoggedIn,
                currentUser,
                setCurrentUser,
                users,
                setUsers,
              }}
            />
          </main>
          
          <Footer
            categoriesData={categoriesData}
            productsData={productsData}
            firstName={firstName}
            lastName={lastName}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
          />
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
