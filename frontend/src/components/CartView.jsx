"use client"

import CartItem from "./CartItem"

export default function CartView({ cart, onRemoveItem, onUpdateQuantity }) {
  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Cart is Empty</h2>
        <p className="text-gray-600">Start shopping to add items to your cart!</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
        <p className="text-gray-600">{cart.length} items</p>
      </div>

      <div className="divide-y divide-gray-200">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onRemove={() => onRemoveItem(item.id)}
            onUpdateQuantity={(qty) => onUpdateQuantity(item.id, qty)}
          />
        ))}
      </div>
    </div>
  )
}
