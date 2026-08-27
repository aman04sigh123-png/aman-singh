import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/store';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    setPage,
  } = useApp();
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');

  const validCoupons: Record<string, number> = {
    FIRST50: 0.5,
    FREEDEL: 0,
    WEEKEND100: 100,
    B1G1: 0.25,
  };

  const subtotal = cart.reduce((sum, item) => {
    const price = item.food.discount > 0
      ? Math.round(item.food.price * (1 - item.food.discount / 100))
      : item.food.price;
    return sum + price * item.quantity;
  }, 0);

  const deliveryCharge = subtotal >= 199 || subtotal === 0 ? 0 : 49;
  const discountAmount = appliedDiscount > 0 && appliedDiscount < 1
    ? Math.round(subtotal * appliedDiscount)
    : appliedDiscount > 1
    ? Math.min(appliedDiscount, subtotal)
    : 0;
  const total = subtotal + deliveryCharge - discountAmount;

  const applyCoupon = () => {
    const code = coupon.toUpperCase().trim();
    if (validCoupons[code] !== undefined) {
      setAppliedDiscount(validCoupons[code]);
      setCouponError('');
      setCoupon('');
    } else {
      setCouponError('Invalid coupon code');
      setAppliedDiscount(0);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Overlay */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md bg-brand-cream dark:bg-zinc-900 shadow-2xl transition-transform duration-300 flex flex-col ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-orange-500" />
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
              Your Cart
            </h2>
            <span className="rounded-full bg-orange-100 dark:bg-orange-500/20 px-2 py-0.5 text-xs font-bold text-orange-600 dark:text-orange-400">
              {cart.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/10 mb-4">
                <ShoppingBag className="h-10 w-10 text-orange-400" />
              </div>
              <p className="font-semibold text-gray-700 dark:text-gray-200">Your cart is empty</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Add some delicious food to get started!</p>
              <button
                onClick={() => { setCartOpen(false); setPage('menu'); }}
                className="btn-primary mt-6"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => {
                const price = item.food.discount > 0
                  ? Math.round(item.food.price * (1 - item.food.discount / 100))
                  : item.food.price;
                return (
                  <div
                    key={item.food.id}
                    className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm dark:bg-zinc-800 animate-slide-in-right"
                  >
                    <img
                      src={item.food.image}
                      alt={item.food.name}
                      className="h-16 w-16 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                          {item.food.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.food.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-orange-600 dark:text-orange-400">
                        ₹{price}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.food.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-gray-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.food.id, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Subtotal</p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">
                        ₹{price * item.quantity}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 dark:border-zinc-800 px-5 py-4 space-y-3 bg-white dark:bg-zinc-900">
            {/* Coupon */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="input-field pl-10 py-2 text-sm"
                />
              </div>
              <button
                onClick={applyCoupon}
                className="rounded-xl bg-gray-900 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-gray-900 transition-colors hover:bg-orange-600 dark:hover:bg-orange-500 dark:hover:text-white"
              >
                Apply
              </button>
            </div>
            {couponError && (
              <p className="text-xs text-red-500">{couponError}</p>
            )}
            {discountAmount > 0 && (
              <p className="text-xs text-green-600 dark:text-green-400">
                Discount applied: -₹{discountAmount}
              </p>
            )}

            {/* Summary */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Delivery</span>
                <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-200 dark:border-zinc-700 pt-2 text-base font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button onClick={handleCheckout} className="btn-primary w-full">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
