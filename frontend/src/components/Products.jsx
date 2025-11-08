"use client"

import { useState } from "react"
import ProductCard from "./ProductCard"

function Products({ products, onAddToCart }) {
  const [quantities, setQuantities] = useState({})

  const handleQuantityChange = (productId, newQty) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: newQty,
    }))
  }

  const handleAddToCart = (productId) => {
    const qty = quantities[productId] || 1
    onAddToCart(productId, qty)
    setQuantities((prev) => ({
      ...prev,
      [productId]: 1,
    }))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-8">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={quantities[product.id] || 1}
            onQuantityChange={(qty) => handleQuantityChange(product.id, qty)}
            onAddToCart={() => handleAddToCart(product.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default Products
