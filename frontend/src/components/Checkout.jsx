"use client"

import { useState } from "react"
import ReceiptModal from "./ReceiptModal"

export default function Checkout({ cartItems = [], products = [], onCheckout, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
  })
  const [loading, setLoading] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Please fill in all required fields")
      return
    }
    if (!formData.email.includes("@")) {
      setError("Please enter a valid email")
      return
    }

    try {
      setLoading(true)
      setError("")
      const receiptData = await onCheckout(formData)
      setReceipt(receiptData)
    } catch (err) {
      setError(err.message || "Checkout failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (receipt) {
    return <ReceiptModal receipt={receipt} onClose={onCancel} />
  }

  // Calculate cart totals
  const cartTotal = cartItems.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId)
    return product ? sum + product.price * (item.qty ?? 1) : sum
  }, 0)
  const tax = cartTotal * 0.1
  const total = cartTotal + tax

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Checkout</h2>
        <button onClick={onCancel} className="text-gray-600 hover:text-gray-900 font-medium">
          Back to Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Billing & Payment Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Billing & Payment Information</h3>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="ZIP Code"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="Card Number"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <p className="text-xs text-gray-500">This is a mock checkout. Use any test card number.</p>
            </div>

            {error && <div className="p-2 bg-red-100 text-red-700 rounded">{error}</div>}

            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {loading ? "Processing..." : "Complete Purchase"}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 sticky top-24 h-fit">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
            {cartItems.map((item) => {
              const product = products.find((p) => p.id === item.productId)
              if (!product) return null
              return (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{product.name} x{item.qty}</span>
                  <span>${(product.price * item.qty).toFixed(2)}</span>
                </div>
              )
            })}
          </div>
          <div className="border-t border-gray-200 pt-2 space-y-1">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (10%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-lg">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
