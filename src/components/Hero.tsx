import { useState } from 'react';
import { Search, Star, Clock, Truck, Shield } from 'lucide-react';
import { useApp } from '@/store';

export default function Hero() {
  const { setPage } = useApp();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-charcoal via-zinc-900 to-black">
      {/* Decorative glow */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-red-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 border border-orange-500/30 px-4 py-1.5 text-sm font-medium text-orange-400">
              <Star className="h-4 w-4 fill-orange-400" />
              #1 Punjabi Food Delivery in Punjab
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              ਸੁਆਦ ਜੋ ਦਿਲ ਜਿੱਤ ਲਵੇ{' '}
              <span className="text-red-500">❤</span>
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0">
              ਆਪਣਾ ਮਨਪਸੰਦ ਖਾਣਾ ਆਰਡਰ ਕਰੋ ਅਤੇ ਆਪਣੇ ਘਰ ਤੱਕ ਮੰਗਵਾਓ।
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="mt-8 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 p-2 pl-5 transition-all focus-within:border-orange-500/50 focus-within:ring-2 focus-within:ring-orange-500/20">
                <Search className="h-5 w-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ਤੁਸੀਂ ਕੀ ਖਾਣਾ ਚਾਹੁੰਦੇ ਹੋ?"
                  className="flex-1 bg-transparent text-white placeholder:text-gray-400 outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
                >
                  Search
                </button>
              </div>
            </form>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
              <button onClick={() => setPage('menu')} className="btn-primary">
                Order Now
              </button>
              <button
                onClick={() => setPage('menu')}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 backdrop-blur px-6 py-3 font-semibold text-white transition-all hover:bg-white/10 active:scale-95"
              >
                Explore Menu
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-orange-500" />
                Free Delivery
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                30 min Delivery
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-orange-500" />
                100% Fresh
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500/30 to-red-600/20 blur-3xl" />
              <img
                src="https://images.pexels.com/photos/35158690/pexels-photo-35158690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Delicious Punjabi food"
                className="relative rounded-3xl shadow-2xl shadow-black/50 w-full h-full object-cover"
              />
              {/* Floating cards */}
              <div className="absolute -top-4 -left-4 rounded-2xl bg-white/95 backdrop-blur shadow-xl px-4 py-3 animate-bounce-slow">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                    <Star className="h-5 w-5 fill-orange-500 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">4.9 Rating</p>
                    <p className="text-xs text-gray-500">10k+ Reviews</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white/95 backdrop-blur shadow-xl px-4 py-3 animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                    <Truck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Fast Delivery</p>
                    <p className="text-xs text-gray-500">25-30 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
