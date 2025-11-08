"use client"

import { useState, useEffect } from "react"

export default function ProductCard({ product, onAddToCart, quantity: propQuantity, onQuantityChange }) {
  const [quantity, setQuantity] = useState(propQuantity || 1)
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    if (propQuantity !== undefined) {
      setQuantity(propQuantity)
    }
  }, [propQuantity])

  const handleQuantityChange = (value) => {
    setQuantity(value)
    if (onQuantityChange) onQuantityChange(value)
  }

  const handleAddToCart = () => {
    if (onAddToCart) onAddToCart(product.id, quantity)
    setIsAdding(true)
    setQuantity(1)
    if (onQuantityChange) onQuantityChange(1)
    setTimeout(() => setIsAdding(false), 500)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="relative h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-blue-600 font-bold text-xl mb-4">${product.price.toFixed(2)}</p>

        <div className="space-y-3 mt-auto">
          {/* Quantity Selector */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => handleQuantityChange(Math.max(1, quantity - 1))}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => handleQuantityChange(Math.max(1, Number.parseInt(e.target.value) || 1))}
                className="w-12 text-center border-0 focus:outline-none"
              />
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="px-2 py-1 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-lg font-semibold hover:shadow-md transition-all disabled:opacity-70"
          >
            {isAdding ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  )
}
