import { useState } from 'react';
import { Menu, X, ShoppingCart, Heart, User, Moon, Sun, Flame } from 'lucide-react';
import { useApp } from '@/store';
import type { Page } from '@/types';

const navItems: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Menu', page: 'menu' },
  { label: 'Restaurants', page: 'restaurants' },
  { label: 'Offers', page: 'offers' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Header() {
  const {
    page,
    setPage,
    cartCount,
    setCartOpen,
    favorites,
    user,
    setAuthOpen,
    darkMode,
    toggleDarkMode,
    logout,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (p: Page) => {
    setPage(p);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl dark:bg-zinc-950/80 border-b border-gray-100 dark:border-zinc-800 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 transition-transform hover:scale-105"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30">
              <Flame className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <span className="block font-display text-lg font-bold leading-none text-brand-charcoal dark:text-white">
                TASTY PUNJAB
              </span>
              <span className="block text-[10px] font-medium tracking-widest text-orange-500 uppercase">
                Authentic Flavors
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  page === item.page
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-gray-700 hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400'
                }`}
              >
                {item.label}
                {page === item.page && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-orange-500" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={toggleDarkMode}
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-white/10"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => handleNav('favorites')}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-white/10"
              aria-label="Favorites"
            >
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-white/10"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => handleNav('profile')}
                  className="flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-sm font-medium text-orange-700 transition-colors hover:bg-orange-100 dark:bg-orange-500/10 dark:text-orange-400"
                >
                  <User className="h-4 w-4" />
                  {user.name.split(' ')[0]}
                </button>
                <button
                  onClick={logout}
                  className="btn-ghost text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="hidden sm:inline-flex btn-primary py-2 text-sm"
              >
                Login / Sign Up
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-gray-700 hover:bg-orange-100 dark:text-gray-200 dark:hover:bg-white/10"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                  page === item.page
                    ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user ? (
              <>
                <button
                  onClick={() => handleNav('profile')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5"
                >
                  Profile
                </button>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { setAuthOpen(true); setMobileOpen(false); }}
                className="block w-full rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
