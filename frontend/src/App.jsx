"use client"

import { useState, useEffect } from "react"
import Products from "./components/Products"
import Cart from "./components/Cart"
import Checkout from "./components/Checkout"
import "./App.css"

const API_BASE_URL = "http://localhost:5000/api"

function App() {
  const [view, setView] = useState("products") // 'products', 'cart', 'checkout'
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [cartTotal, setCartTotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_BASE_URL}/products`)
        if (!response.ok) throw new Error("Failed to fetch products")
        const data = await response.json()
        setProducts(data)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Fetch cart on mount and when items are added/removed
  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart`)
      if (!response.ok) throw new Error("Failed to fetch cart")
      const data = await response.json()
      setCart(data.items)
      setCartTotal(data.total)
      setItemCount(data.itemCount)
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [])

  // Add to cart handler
const handleAddToCart = (productId, qty = 1) => {
  setCart((prevCart) => {
    const existing = prevCart.find((i) => i.productId === productId)
    if (existing) {
      return prevCart.map((i) =>
        i.productId === productId ? { ...i, qty: i.qty + qty } : i
      )
    } else {
      return [...prevCart, { id: Date.now(), productId, qty }]
    }
  })
}


  // Remove from cart handler
  const handleRemoveFromCart = async (cartItemId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to remove from cart")
      await fetchCart()
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  // Update quantity handler
  const handleUpdateQuantity = async (cartItemId, qty) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qty }),
      })
      if (!response.ok) throw new Error("Failed to update cart")
      await fetchCart()
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  // Checkout handler
 const handleCheckout = async (formData) => {
  try {
    // Mock receipt generation
    const items = cart.map((item) => {
      const product = products.find((p) => p.id === item.productId)
      const qty = item.qty ?? 1
      return {
        name: product.name,
        quantity: qty,
        subtotal: product.price * qty,
      }
    })

    const subtotal = items.reduce((sum, i) => sum + i.subtotal, 0)
    const tax = subtotal * 0.1
    const total = subtotal + tax

    // Clear cart after checkout
    setCart([])
    setCartTotal(0)
    setItemCount(0)

    return {
      orderId: Math.floor(Math.random() * 100000),
      timestamp: Date.now(),
      customer: formData,
      items,
      total,
    }
  } catch (err) {
    setError(err.message)
    throw err
  }
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-slate-900">Vibe Commerce</h1>

          <nav className="flex gap-4 items-center">
            <button
              onClick={() => setView("products")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                view === "products" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              Products
            </button>

            <button
              onClick={() => setView("cart")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                view === "cart" ? "bg-blue-600 text-white" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Error Display */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center min-h-96">
            <div className="text-xl text-slate-600">Loading...</div>
          </div>
        ) : view === "products" ? (
          <Products products={products} onAddToCart={handleAddToCart} />
        ) : view === "cart" ? (
          cart.length > 0 ? (
            <>
              <Cart
                cartItems={cart}
                products={products}
                total={cartTotal}
                onRemove={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
              <button
                onClick={() => setView("checkout")}
                className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors"
              >
                Proceed to Checkout
              </button>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-slate-600 mb-4">Your cart is empty</p>
              <button
                onClick={() => setView("products")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )
        ) : (
          <Checkout
            cartItems={cart}
            onCheckout={handleCheckout}
            products={products}
            total={cartTotal}
            onCancel={() => setView("cart")}
          />
        )}
      </main>
    </div>
  )
}

export default App
