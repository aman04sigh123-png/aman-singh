import { useState, useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { foods, restaurants } from '@/data';
import type { Category } from '@/types';
import { useApp } from '@/store';
import FoodCard from '@/components/FoodCard';
import CategoryBar from '@/components/CategoryBar';
import Filters, { type FilterState } from '@/components/Filters';
import Loader from '@/components/Loader';

export default function MenuPage() {
  const { selectedRestaurant } = useApp();
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    minRating: 0,
    maxPrice: 500,
    vegOnly: false,
    sort: 'popular',
  });

  const restaurantList = restaurants.map((r) => ({ id: r.id, name: r.name }));

  const filteredFoods = useMemo(() => {
    let result = [...foods];

    if (filters.category !== 'All') {
      result = result.filter((f) => f.category === filters.category);
    }
    if (selectedRestaurant) {
      result = result.filter((f) => f.restaurantId === selectedRestaurant);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (f) => f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)
      );
    }
    if (filters.minRating > 0) {
      result = result.filter((f) => f.rating >= filters.minRating);
    }
    if (filters.vegOnly) {
      result = result.filter((f) => f.isVeg);
    }

    const discountedPrice = (f: (typeof foods)[0]) =>
      f.discount > 0 ? Math.round(f.price * (1 - f.discount / 100)) : f.price;

    switch (filters.sort) {
      case 'price-low':
        result.sort((a, b) => discountedPrice(a) - discountedPrice(b));
        break;
      case 'price-high':
        result.sort((a, b) => discountedPrice(b) - discountedPrice(a));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [filters, selectedRestaurant]);

  const handleCategoryChange = (cat: Category) => {
    setLoading(true);
    setFilters({ ...filters, category: cat });
    setTimeout(() => setLoading(false), 400);
  };

  const selectedRestaurantName = restaurants.find((r) => r.id === selectedRestaurant)?.name;

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
            Our Menu
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400">
            {selectedRestaurantName
              ? `Dishes from ${selectedRestaurantName}`
              : 'Explore our delicious Punjabi dishes'}
          </p>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <CategoryBar selected={filters.category} onSelect={handleCategoryChange} />
        </div>

        {/* Filters toggle (mobile) */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center gap-2 rounded-full bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm mb-4"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        {/* Filters */}
        <div className={`${showFilters ? 'block' : 'hidden lg:block'} mb-8`}>
          <Filters
            filters={filters}
            setFilters={setFilters}
            restaurantFilter={selectedRestaurant}
            setRestaurantFilter={(id) => {
              setFilters({ ...filters });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            restaurants={restaurantList}
          />
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {filteredFoods.length} {filteredFoods.length === 1 ? 'dish' : 'dishes'} found
        </p>

        {/* Grid */}
        {loading ? (
          <Loader />
        ) : filteredFoods.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-semibold text-gray-700 dark:text-gray-200">No dishes found</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Try adjusting your filters or search
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFoods.map((food, i) => (
              <div
                key={food.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${Math.min(i * 0.05, 0.5)}s` }}
              >
                <FoodCard food={food} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
