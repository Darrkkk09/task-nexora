"use client"

export default function CartItem({ item, onRemove, onUpdateQuantity, layout = "table" }) {
  // Support populated product or fallback
  const product = item.product || {}
  const name = product.name || item.name || "USB-C Cable"
  const price = product.price || item.price || 12.99
  const image = product.image || item.image || "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop"
  const quantity = item.qty || 12.99
  const subtotal = (price * quantity).toFixed(2)

  if (layout === "table") {
    return (
      <tr className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
        <td className="px-6 py-4">
          <div className="flex items-center gap-4">
            <img src={image} alt={name} className="w-16 h-16 rounded-lg object-cover" />
            <span className="font-medium text-slate-900">{name}</span>
          </div>
        </td>
        <td className="px-6 py-4 text-center text-slate-700">${price.toFixed(2)}</td>
        <td className="px-6 py-4 text-center">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => onUpdateQuantity(item._id || item.id, Math.max(1, parseInt(e.target.value)))}
            className="w-16 px-2 py-1 border border-slate-300 rounded-lg text-center"
          />
        </td>
        <td className="px-6 py-4 text-center font-bold text-slate-900">${subtotal}</td>
        <td className="px-6 py-4 text-center">
          <button
            onClick={() => onRemove(item._id || item.id)}
            className="px-3 py-1 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors text-sm"
          >
            Remove
          </button>
        </td>
      </tr>
    )
  }

  // Default: card layout
  return (
    <div className="p-6 flex gap-6 hover:bg-gray-50 transition-colors">
      <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-blue-600 font-bold mb-4">${price.toFixed(2)}</p>

        <div className="flex items-center gap-4">
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={() => onUpdateQuantity(item._id || item.id, Math.max(1, quantity - 1))}
              className="px-3 py-1 text-gray-600 hover:bg-gray-100"
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) =>
                onUpdateQuantity(item._id || item.id, Math.max(1, parseInt(e.target.value) || 1))
              }
              className="w-12 text-center border-0 focus:outline-none"
            />
            <button
              onClick={() => onUpdateQuantity(item._id || item.id, quantity + 1)}
              className="px-3 py-1 text-gray-600 hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onRemove(item._id || item.id)}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="text-right flex flex-col justify-center">
        <p className="text-sm text-gray-600">Subtotal</p>
        <p className="text-xl font-bold text-gray-900">${subtotal}</p>
      </div>
    </div>
  )
}
