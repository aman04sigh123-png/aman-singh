import { useState } from 'react';
import { ArrowLeft, CreditCard, Wallet, Banknote, CheckCircle, Tag, X } from 'lucide-react';
import { useApp } from '@/store';
import type { Order } from '@/types';

export default function CheckoutPage() {
  const { cart, setPage, addOrder, clearCart, showToast, user } = useApp();
  const [form, setForm] = useState({
    name: user?.name ?? '',
    mobile: user?.mobile ?? '',
    email: user?.email ?? '',
    address: '',
    pincode: '',
    paymentMethod: 'cod',
  });
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const validCoupons: Record<string, number> = {
    FIRST50: 0.5,
    WEEKEND100: 100,
    B1G1: 0.25,
  };

  const subtotal = cart.reduce((sum, item) => {
    const price = item.food.discount > 0
      ? Math.round(item.food.price * (1 - item.food.discount / 100))
      : item.food.price;
    return sum + price * item.quantity;
  }, 0);

  const deliveryCharge = subtotal >= 199 ? 0 : 49;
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
      showToast(`Coupon ${code} applied!`);
      setCoupon('');
    } else {
      showToast('Invalid coupon code', 'error');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const order: Order = {
      id: 'TP' + Date.now().toString().slice(-8),
      items: [...cart],
      subtotal,
      discount: discountAmount,
      deliveryCharge,
      total,
      customer: {
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        address: form.address,
        pincode: form.pincode,
      },
      paymentMethod: form.paymentMethod,
      status: 'Order Confirmed',
      placedAt: Date.now(),
      estimatedDelivery: '30-40 min',
    };

    addOrder(order);
    clearCart();
    setPlacedOrder(order);
    showToast('Order Placed Successfully! 🎉');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placedOrder) {
    return <OrderSuccess order={placedOrder} onTrack={() => setPage('orders')} />;
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/10 mb-4">
            <Tag className="h-10 w-10 text-orange-400" />
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Your cart is empty</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Add some items before checking out!</p>
          <button onClick={() => setPage('menu')} className="btn-primary mt-6">Browse Menu</button>
        </div>
      </div>
    );
  }

  const paymentMethods = [
    { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
    { id: 'upi', label: 'UPI Payment', icon: Wallet },
    { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setPage('menu')}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </button>

        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Checkout
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-5 gap-6">
          {/* Form fields */}
          <div className="lg:col-span-3 space-y-6">
            {/* Delivery Details */}
            <div className="card p-6">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">
                Delivery Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="input-field"
                    placeholder="10-digit mobile number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Pincode
                  </label>
                  <input
                    type="text"
                    required
                    pattern="[0-9]{6}"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="input-field"
                    placeholder="6-digit pincode"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Full Address
                  </label>
                  <textarea
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    rows={3}
                    className="input-field resize-none"
                    placeholder="House no, street, area, landmark..."
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card p-6">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">
                Payment Method
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const isActive = form.paymentMethod === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 rounded-xl border-2 p-4 cursor-pointer transition-all ${
                        isActive
                          ? 'border-orange-500 bg-orange-50 dark:bg-orange-500/10'
                          : 'border-gray-200 dark:border-zinc-700 hover:border-orange-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={isActive}
                        onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                        className="sr-only"
                      />
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isActive ? 'bg-orange-500 text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-500'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{method.label}</span>
                      {isActive && <CheckCircle className="h-5 w-5 text-orange-500 ml-auto" />}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="card p-6 sticky top-20">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">
                Order Summary
              </h2>

              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {cart.map((item) => {
                  const price = item.food.discount > 0
                    ? Math.round(item.food.price * (1 - item.food.discount / 100))
                    : item.food.price;
                  return (
                    <div key={item.food.id} className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        {item.food.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ₹{price * item.quantity}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Coupon */}
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="input-field py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="rounded-xl bg-gray-900 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-gray-900 hover:bg-orange-600 dark:hover:bg-orange-500 dark:hover:text-white transition-colors"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-2 text-sm border-t border-gray-200 dark:border-zinc-700 pt-4">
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
                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white border-t border-gray-200 dark:border-zinc-700 pt-2">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full mt-6">
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function OrderSuccess({ order, onTrack }: { order: Order; onTrack: () => void }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-md animate-scale-in">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/10 mb-6">
          <CheckCircle className="h-14 w-14 text-green-500" />
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
          Order Placed Successfully! 🎉
        </h1>
        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Thank you for your order. Your food is being prepared!
        </p>

        <div className="mt-6 card p-6 text-left">
          <div className="flex justify-between mb-3">
            <span className="text-sm text-gray-500 dark:text-gray-400">Order ID</span>
            <span className="font-mono font-bold text-gray-900 dark:text-white">#{order.id}</span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-sm text-gray-500 dark:text-gray-400">Total Amount</span>
            <span className="font-bold text-orange-600 dark:text-orange-400">₹{order.total}</span>
          </div>
          <div className="flex justify-between mb-3">
            <span className="text-sm text-gray-500 dark:text-gray-400">Payment</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod === 'upi' ? 'UPI' : 'Card'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">Est. Delivery</span>
            <span className="font-medium text-gray-900 dark:text-white">{order.estimatedDelivery}</span>
          </div>
        </div>

        <button onClick={onTrack} className="btn-primary mt-8">
          Track Your Order
        </button>
      </div>
    </div>
  );
}
