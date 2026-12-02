import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { restaurants } from './app.js'
import Header from './components/Header'
import Hero from './components/Hero'
import RestaurantStrip from './components/RestaurantStrip'
import MenuGrid from './components/MenuGrid'
import CartPanel from './components/CartPanel'
import PaymentModal from './components/PaymentModal'
import './App.css'

function App() {
  const navigate = useNavigate()
  const [activeRestaurant, setActiveRestaurant] = useState(restaurants[0].id)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('luxjuris_current_user') || 'null')
    } catch {
      return null
    }
  })()

  const handleLogout = () => {
    localStorage.removeItem('luxjuris_current_user')
    navigate('/', { replace: true })
  }

  const restaurant = restaurants.find((item) => item.id === activeRestaurant) ?? restaurants[0]
  const categories = ['All', ...new Set(restaurant.menu.map((item) => item.category))]

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase()
    return restaurant.menu.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [restaurant, category, search])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartQuantities = Object.fromEntries(
    cart.map((item) => [item.id, item.quantity]),
  )
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 500 ? 0 : 40
  const total = subtotal + deliveryFee

  const addToCart = (item) => {
    setCart((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }
      return [...current, { ...item, quantity: 1 }]
    })
  }

  const changeQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const selectRestaurant = (id) => {
    setActiveRestaurant(id)
    setCategory('All')
    setSearch('')
  }

  const completePayment = (method) => {
    if (!cart.length) return
    const order = {
      id: `LUX-${Date.now().toString().slice(-8)}`,
      items: cart,
      total,
      method,
      createdAt: new Date().toISOString(),
    }
    const previousOrders = (() => {
      try {
        return JSON.parse(localStorage.getItem('luxjuris_orders') || '[]')
      } catch {
        return []
      }
    })()
    localStorage.setItem('luxjuris_orders', JSON.stringify([order, ...previousOrders]))
    setPaymentOpen(false)
    setOrderPlaced(true)
    setCart([])
  }

  return (
    <div className="app-shell">
      <Header
        cartCount={cartCount}
        search={search}
        onSearch={setSearch}
        onCartOpen={() => setCartOpen(true)}
        onHome={() => selectRestaurant(restaurants[0].id)}
        userName={user?.name?.split(' ')[0]}
        onLogout={handleLogout}
      />

      <main>
        <Hero />
        <RestaurantStrip
          restaurants={restaurants}
          activeId={activeRestaurant}
          onSelect={selectRestaurant}
        />
        <MenuGrid
          restaurant={restaurant}
          categories={categories}
          category={category}
          visibleItems={visibleItems}
          cartQuantities={cartQuantities}
          onCategory={setCategory}
          onAdd={addToCart}
          onQuantity={changeQuantity}
        />
      </main>

      <CartPanel
        open={cartOpen}
        cart={cart}
        cartCount={cartCount}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
        onClose={() => setCartOpen(false)}
        onQuantity={changeQuantity}
        onCheckout={() => {
          setCartOpen(false)
          setPaymentOpen(true)
        }}
      />

      <PaymentModal
        open={paymentOpen}
        total={total}
        onClose={() => setPaymentOpen(false)}
        onPaid={completePayment}
      />

      {orderPlaced && (
        <div className="modal-backdrop" role="presentation">
          <div className="success-modal" role="dialog" aria-modal="true" aria-labelledby="order-title">
            <span className="success-icon">✓</span>
            <p className="eyebrow">Order confirmed</p>
            <h2 id="order-title">Your meal is on the way!</h2>
            <p>Estimated delivery: 25–35 minutes.</p>
            <button type="button" onClick={() => { setOrderPlaced(false); setCartOpen(false) }}>Done</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
