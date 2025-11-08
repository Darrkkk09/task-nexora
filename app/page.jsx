"use client"

import { useState } from "react"

// Mock products data for preview
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "USB-C Cable",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Portable Charger",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Screen Protector Pack",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1580910051074-3877e33b2dac?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Phone Case",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1611532736979-d9d9b1c1f5c8?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
  },
  {
    id: 7,
    name: "Wireless Charger",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1591290619735-8f1a80e5e6b1?w=400&h=400&fit=crop",
  },
  {
    id: 8,
    name: "Phone Stand",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
  },
]

export default function Page() {
  const [view, setView] = useState("products")
  const [cart, setCart] = useState([])
  const [cartTotal, setCartTotal] = useState(0)
  const [itemCount, setItemCount] = useState(0)
  const [quantities, setQuantities] = useState({})
  const [checkoutName, setCheckoutName] = useState("")
  const [checkoutEmail, setCheckoutEmail] = useState("")
  const [receipt, setReceipt] = useState(null)
  const [error, setError] = useState("")

  // Add to cart
  const handleAddToCart = (productId) => {
    const qty = quantities[productId] || 1
    const existingItem = cart.find((item) => item.productId === productId)

    let newCart
    if (existingItem) {
      newCart = cart.map((item) => (item.productId === productId ? { ...item, qty: item.qty + qty } : item))
    } else {
      newCart = [...cart, { id: Date.now(), productId, qty }]
    }

    updateCart(newCart)
    setQuantities((prev) => ({ ...prev, [productId]: 1 }))
  }

  // Update cart helper
  const updateCart = (newCart) => {
    setCart(newCart)
    const newTotal = newCart.reduce((sum, item) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === item.productId)
      return sum + (product ? product.price * item.qty : 0)
    }, 0)
    setCartTotal(Number.parseFloat(newTotal.toFixed(2)))
    setItemCount(newCart.reduce((sum, item) => sum + item.qty, 0))
  }

  // Remove from cart
  const handleRemoveFromCart = (itemId) => {
    updateCart(cart.filter((item) => item.id !== itemId))
  }

  // Update quantity
  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty < 1) {
      handleRemoveFromCart(itemId)
    } else {
      updateCart(cart.map((item) => (item.id === itemId ? { ...item, qty: newQty } : item)))
    }
  }

  // Handle checkout
  const handleCheckout = (e) => {
    e.preventDefault()

    if (!checkoutName.trim() || !checkoutEmail.trim()) {
      setError("Please fill in all fields")
      return
    }

    if (!checkoutEmail.includes("@")) {
      setError("Please enter a valid email")
      return
    }

    const receiptData = {
      orderId: `ORD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      customer: { name: checkoutName, email: checkoutEmail },
      items: cart.map((item) => {
        const product = MOCK_PRODUCTS.find((p) => p.id === item.productId)
        return {
          name: product?.name,
          price: product?.price,
          quantity: item.qty,
          subtotal: (product?.price || 0) * item.qty,
        }
      }),
      total: cartTotal,
    }

    setReceipt(receiptData)
    setCart([])
    setCartTotal(0)
    setItemCount(0)
    setCheckoutName("")
    setCheckoutEmail("")
    setError("")
  }

  if (receipt) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
            <h2 className="text-2xl font-bold">Order Confirmed!</h2>
            <p className="text-green-100 mt-1">Thank you for your purchase</p>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-600 text-sm">Order ID</p>
                <p className="font-bold text-slate-900">{receipt.orderId}</p>
              </div>
              <div>
                <p className="text-slate-600 text-sm">Date</p>
                <p className="font-bold text-slate-900">{new Date(receipt.timestamp).toLocaleString()}</p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-slate-900 font-bold mb-2">Customer</p>
              <p className="text-slate-700">{receipt.customer.name}</p>
              <p className="text-slate-700">{receipt.customer.email}</p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="text-slate-900 font-bold mb-3">Items</p>
              <div className="space-y-2">
                {receipt.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-slate-700">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>${item.subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-slate-900">Total:</span>
              <span className="text-2xl font-bold text-green-600">${receipt.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-slate-50 border-t border-slate-200 p-6">
            <button
              onClick={() => {
                setReceipt(null)
                setView("products")
              }}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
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
        {view === "products" && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Featured Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MOCK_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full"
                >
                  <div className="h-48 bg-slate-200 overflow-hidden flex items-center justify-center">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{product.name}</h3>
                    <p className="text-blue-600 font-bold text-xl mb-4">${product.price.toFixed(2)}</p>

                    <div className="flex gap-2 mt-auto">
                      <select
                        value={quantities[product.id] || 1}
                        onChange={(e) =>
                          setQuantities((prev) => ({ ...prev, [product.id]: Number.parseInt(e.target.value) }))
                        }
                        className="flex-1 px-2 py-2 border border-slate-300 rounded-lg bg-white text-slate-900"
                      >
                        {[1, 2, 3, 4, 5, 10].map((qty) => (
                          <option key={qty} value={qty}>
                            {qty}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => handleAddToCart(product.id)}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "cart" && (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Shopping Cart</h2>

            {cart.length > 0 ? (
              <>
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-100 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-4 text-left font-bold text-slate-900">Product</th>
                          <th className="px-6 py-4 text-center font-bold text-slate-900">Price</th>
                          <th className="px-6 py-4 text-center font-bold text-slate-900">Quantity</th>
                          <th className="px-6 py-4 text-center font-bold text-slate-900">Subtotal</th>
                          <th className="px-6 py-4 text-center font-bold text-slate-900">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map((item) => {
                          const product = MOCK_PRODUCTS.find((p) => p.id === item.productId)
                          return product ? (
                            <tr key={item.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                  <img
                                    src={product.image || "/placeholder.svg"}
                                    alt={product.name}
                                    className="w-16 h-16 rounded-lg object-cover"
                                  />
                                  <span className="font-medium text-slate-900">{product.name}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-center text-slate-700">${product.price.toFixed(2)}</td>
                              <td className="px-6 py-4 text-center">
                                <input
                                  type="number"
                                  min="1"
                                  value={item.qty}
                                  onChange={(e) => handleUpdateQuantity(item.id, Number.parseInt(e.target.value))}
                                  className="w-16 px-2 py-1 border border-slate-300 rounded-lg text-center"
                                />
                              </td>
                              <td className="px-6 py-4 text-center font-bold text-slate-900">
                                ${(product.price * item.qty).toFixed(2)}
                              </td>
                              <td className="px-6 py-4 text-center">
                                <button
                                  onClick={() => handleRemoveFromCart(item.id)}
                                  className="px-3 py-1 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors text-sm"
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ) : null
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-slate-50 border-t border-slate-200 px-6 py-6">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-slate-900">Total:</span>
                      <span className="text-3xl font-bold text-blue-600">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setView("checkout")}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors"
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
            )}
          </>
        )}

        {view === "checkout" && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Checkout</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Order Form */}
              <div className="md:col-span-2">
                <form onSubmit={handleCheckout} className="bg-white rounded-lg shadow-md p-6 space-y-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={checkoutName}
                      onChange={(e) => setCheckoutName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={checkoutEmail}
                      onChange={(e) => setCheckoutEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {error && <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">{error}</div>}

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setView("cart")}
                      className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Complete Purchase
                    </button>
                  </div>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-lg shadow-md p-6 h-fit">
                <h3 className="font-bold text-slate-900 mb-4">Order Summary</h3>

                <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                  {cart.map((item) => {
                    const product = MOCK_PRODUCTS.find((p) => p.id === item.productId)
                    return product ? (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-slate-700">
                          {product.name} x{item.qty}
                        </span>
                        <span className="font-medium text-slate-900">${(product.price * item.qty).toFixed(2)}</span>
                      </div>
                    ) : null
                  })}
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-blue-600">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
