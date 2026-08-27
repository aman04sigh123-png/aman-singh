import { User as UserIcon, Mail, Phone, Heart, ShoppingBag, LogOut, Edit2 } from 'lucide-react';
import { useApp } from '@/store';

export default function ProfilePage() {
  const { user, logout, orders, favorites, setPage } = useApp();

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/10 mb-4">
            <UserIcon className="h-10 w-10 text-orange-400" />
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Not logged in</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Login to view your profile</p>
        </div>
      </div>
    );
  }

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
          My Profile
        </h1>

        {/* Profile card */}
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white text-2xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
              {user.mobile && <p className="text-sm text-gray-500 dark:text-gray-400">{user.mobile}</p>}
            </div>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10">
              <Edit2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="text-center rounded-xl bg-orange-50 dark:bg-orange-500/10 p-4">
              <ShoppingBag className="h-5 w-5 text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Orders</p>
            </div>
            <div className="text-center rounded-xl bg-red-50 dark:bg-red-500/10 p-4">
              <Heart className="h-5 w-5 text-red-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{favorites.length}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Favorites</p>
            </div>
            <div className="text-center rounded-xl bg-green-50 dark:bg-green-500/10 p-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{totalSpent}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Spent</p>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div className="card p-6 space-y-2">
          <button
            onClick={() => setPage('orders')}
            className="flex items-center gap-3 w-full rounded-xl p-3 text-left text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-white/5 transition-colors"
          >
            <ShoppingBag className="h-5 w-5 text-orange-500" />
            <span className="font-medium">Order History</span>
          </button>
          <button
            onClick={() => setPage('favorites')}
            className="flex items-center gap-3 w-full rounded-xl p-3 text-left text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-white/5 transition-colors"
          >
            <Heart className="h-5 w-5 text-red-500" />
            <span className="font-medium">Favorite Foods</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full rounded-xl p-3 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
