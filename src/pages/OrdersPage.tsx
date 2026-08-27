import { useEffect } from 'react';
import { CheckCircle, Package, Truck, Home, Clock } from 'lucide-react';
import { useApp } from '@/store';
import type { Order, OrderStatus } from '@/types';

const statusSteps: { status: OrderStatus; icon: typeof CheckCircle; label: string }[] = [
  { status: 'Order Confirmed', icon: CheckCircle, label: 'Order Confirmed' },
  { status: 'Preparing', icon: Package, label: 'Preparing' },
  { status: 'Out for Delivery', icon: Truck, label: 'Out for Delivery' },
  { status: 'Delivered', icon: Home, label: 'Delivered' },
];

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useApp();

  // Auto-advance the most recent active order
  useEffect(() => {
    const activeOrder = orders.find(
      (o) => o.status !== 'Delivered'
    );
    if (!activeOrder) return;

    const currentIndex = statusSteps.findIndex((s) => s.status === activeOrder.status);
    if (currentIndex >= statusSteps.length - 1) return;

    const timer = setTimeout(() => {
      const nextStatus = statusSteps[currentIndex + 1].status;
      updateOrderStatus(activeOrder.id, nextStatus);
    }, 8000);

    return () => clearTimeout(timer);
  }, [orders, updateOrderStatus]);

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/10 mb-4">
            <Package className="h-10 w-10 text-orange-400" />
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">No orders yet</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Your order history will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Your Orders
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Track and manage your orders</p>

        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const currentIndex = statusSteps.findIndex((s) => s.status === order.status);
  const isActive = order.status !== 'Delivered';

  return (
    <div className="card p-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-gray-900 dark:text-white">#{order.id}</span>
            {isActive && (
              <span className="flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse-soft" />
                Active
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {new Date(order.placedAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg text-orange-600 dark:text-orange-400">₹{order.total}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod === 'upi' ? 'UPI' : 'Card'}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="flex flex-wrap gap-2 mb-5">
        {order.items.map((item) => (
          <div key={item.food.id} className="flex items-center gap-2 rounded-lg bg-gray-50 dark:bg-zinc-800 px-3 py-1.5">
            <img src={item.food.image} alt={item.food.name} className="h-8 w-8 rounded-md object-cover" />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {item.food.name} × {item.quantity}
            </span>
          </div>
        ))}
      </div>

      {/* Tracking */}
      <div className="relative">
        <div className="flex justify-between">
          {statusSteps.map((step, i) => {
            const Icon = step.icon;
            const isCompleted = i <= currentIndex;
            const isCurrent = i === currentIndex;
            return (
              <div key={step.status} className="flex flex-col items-center flex-1 relative z-10">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 ${
                    isCompleted
                      ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                      : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'
                  } ${isCurrent ? 'scale-110 ring-4 ring-orange-500/20' : ''}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`mt-2 text-xs font-medium text-center ${
                  isCompleted ? 'text-orange-600 dark:text-orange-400' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
        {/* Progress line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-zinc-800 -z-0">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-500"
            style={{ width: `${(currentIndex / (statusSteps.length - 1)) * 100}%` }}
          />
        </div>
      </div>

      {isActive && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Clock className="h-4 w-4 text-orange-500" />
          Estimated delivery: {order.estimatedDelivery}
        </div>
      )}

      {/* Delivery address */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800 text-sm text-gray-500 dark:text-gray-400">
        <p className="font-medium text-gray-700 dark:text-gray-300">Deliver to:</p>
        <p>{order.customer.name} • {order.customer.mobile}</p>
        <p>{order.customer.address}, {order.customer.pincode}</p>
      </div>
    </div>
  );
}
