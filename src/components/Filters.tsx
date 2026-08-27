import { Search, SlidersHorizontal, Star } from 'lucide-react';
import type { Category } from '@/types';

export interface FilterState {
  search: string;
  category: Category;
  minRating: number;
  maxPrice: number;
  vegOnly: boolean;
  sort: 'popular' | 'price-low' | 'price-high' | 'rating';
}

interface Props {
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  restaurantFilter: string | null;
  setRestaurantFilter: (id: string | null) => void;
  restaurants: { id: string; name: string }[];
}

export default function Filters({
  filters,
  setFilters,
  restaurantFilter,
  setRestaurantFilter,
  restaurants,
}: Props) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          placeholder="Search for dishes..."
          className="input-field pl-12"
        />
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Restaurant filter */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-gray-400" />
          <select
            value={restaurantFilter ?? ''}
            onChange={(e) => setRestaurantFilter(e.target.value || null)}
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none transition-all focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          >
            <option value="">All Restaurants</option>
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value as FilterState['sort'] })}
          className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none transition-all focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
        >
          <option value="popular">Sort: Popular</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating: High to Low</option>
        </select>

        {/* Min rating */}
        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800">
          <Star className="h-4 w-4 text-orange-500" />
          <select
            value={filters.minRating}
            onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}
            className="bg-transparent text-sm font-medium text-gray-700 outline-none dark:text-white"
          >
            <option value={0}>All Ratings</option>
            <option value={4}>4.0+</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>

        {/* Veg only */}
        <label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 cursor-pointer dark:border-zinc-700 dark:bg-zinc-800">
          <div className={`flex h-5 w-5 items-center justify-center rounded border-2 ${
            filters.vegOnly ? 'border-green-500 bg-green-500' : 'border-gray-300 dark:border-zinc-600'
          }`}>
            {filters.vegOnly && (
              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-white">Veg Only</span>
          <input
            type="checkbox"
            checked={filters.vegOnly}
            onChange={(e) => setFilters({ ...filters, vegOnly: e.target.checked })}
            className="sr-only"
          />
        </label>
      </div>
    </div>
  );
}
