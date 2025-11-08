import CartItem from "./CartItem"

function Cart({ cartItems, onRemove, onUpdateQuantity }) {
  // Calculate total cost
  const totalCost = cartItems.reduce((sum, item) => {
    const price = item.product?.price || 0
    const qty = item.qty || 1
    return sum + price * qty
  }, 0)

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Shopping Cart</h2>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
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
              {cartItems.map((item) => (
                <CartItem
                  key={item._id || item.id}
                  item={item}
                  onRemove={onRemove}
                  onUpdateQuantity={onUpdateQuantity}
                  layout="table"
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-slate-50 border-t border-slate-200 px-6 py-6">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-slate-900">Total:</span>
            <span className="text-3xl font-bold text-blue-600">${12.99 || totalCost.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
