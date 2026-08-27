import { Star, Clock, MapPin } from 'lucide-react';
import { restaurants } from '@/data';
import { useApp } from '@/store';

export default function RestaurantsPage() {
  const { setSelectedRestaurant, setPage } = useApp();

  const handleViewMenu = (id: string) => {
    setSelectedRestaurant(id);
    setPage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Restaurants
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Discover the best Punjabi restaurants near you
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((r, i) => (
            <div
              key={r.id}
              className="group card overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={r.image}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-3 py-1 shadow-lg">
                  <Star className="h-4 w-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm font-bold text-gray-900">{r.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">{r.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{r.cuisine}</p>
                <div className="mt-3 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-orange-500" />
                    {r.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    {r.location}
                  </span>
                </div>
                <button
                  onClick={() => handleViewMenu(r.id)}
                  className="mt-4 w-full rounded-full bg-orange-50 dark:bg-orange-500/10 py-2.5 text-sm font-semibold text-orange-600 dark:text-orange-400 transition-colors hover:bg-orange-500 hover:text-white"
                >
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
