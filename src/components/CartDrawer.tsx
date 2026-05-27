import { useCart } from '@/store/cartStore';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <>
      {/* Backdrop */}
      {state.isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-[101] liquid-glass-strong transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${
          state.isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-[#00ee5a]" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wide">Your Cart</h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-[#888888] hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-[#333] mb-4" />
              <p className="text-[#888888] text-sm">Your cart is empty</p>
              <p className="text-[#555] text-xs mt-1">Add items to get started</p>
            </div>
          ) : (
            <div className="space-y-6">
              {state.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 p-3 rounded-xl bg-white/5"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-white text-sm font-medium truncate">
                          {item.product.name}
                        </p>
                        <p className="font-mono-accent text-[10px] text-[#888888] mt-0.5">
                          {item.product.sku}
                        </p>
                        <p className="text-[#00ee5a] text-xs mt-1">Size: {item.size}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="p-1 text-[#555] hover:text-red-400 transition-colors ml-2"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity - 1)
                          }
                          className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-white text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity + 1)
                          }
                          className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-white text-sm font-semibold">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="p-6 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[#888888] text-sm">Subtotal</span>
              <span className="text-white text-lg font-bold">${totalPrice}</span>
            </div>
            <button
              className="w-full py-3 rounded-full bg-[#00ee5a] text-black font-semibold text-sm hover:bg-[#00ff88] transition-colors uppercase tracking-wide"
              onClick={() => alert('Checkout coming soon!')}
            >
              Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2 text-[#555] text-xs hover:text-[#888888] transition-colors uppercase tracking-wide"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
