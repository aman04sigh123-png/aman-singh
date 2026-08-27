import { Heart, ArrowLeft } from 'lucide-react';
import { useApp } from '@/store';
import { foods } from '@/data';
import FoodCard from '@/components/FoodCard';

export default function FavoritesPage() {
  const { favorites, setPage } = useApp();
  const favFoods = foods.filter((f) => favorites.includes(f.id));

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setPage('home')}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </button>

        <div className="flex items-center gap-3 mb-8">
          <Heart className="h-7 w-7 text-red-500 fill-red-500" />
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
            Favorite Foods
          </h1>
        </div>

        {favFoods.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/10 mb-4">
              <Heart className="h-10 w-10 text-red-400" />
            </div>
            <p className="font-semibold text-gray-700 dark:text-gray-200">No favorites yet</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Tap the heart icon on any food to save it here
            </p>
            <button onClick={() => setPage('menu')} className="btn-primary mt-6">
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
