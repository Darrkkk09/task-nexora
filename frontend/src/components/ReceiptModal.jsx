"use client"

function ReceiptModal({ receipt, onClose }) {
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
            onClick={onClose}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReceiptModal
