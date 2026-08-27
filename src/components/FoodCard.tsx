import { Star, Heart, Plus } from 'lucide-react';
import type { FoodItem } from '@/types';
import { useApp } from '@/store';

interface Props {
  food: FoodItem;
}

export default function FoodCard({ food }: Props) {
  const { addToCart, favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(food.id);

  const discountedPrice = food.discount > 0
    ? Math.round(food.price * (1 - food.discount / 100))
    : food.price;

  return (
    <div className="group card overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Veg/Non-veg badge */}
        <div className="absolute top-3 left-3">
          <div className={`flex h-6 w-6 items-center justify-center rounded-md border-2 bg-white/90 backdrop-blur ${
            food.isVeg ? 'border-green-500' : 'border-red-500'
          }`}>
            <div className={`h-2.5 w-2.5 rounded-full ${food.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
        </div>
        {/* Discount badge */}
        {food.discount > 0 && (
          <div className="absolute top-3 right-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
            {food.discount}% OFF
          </div>
        )}
        {/* Favorite button */}
        <button
          onClick={() => toggleFavorite(food.id)}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-lg transition-all hover:scale-110 active:scale-90"
          aria-label="Toggle favorite"
        >
          <Heart
            className={`h-5 w-5 transition-all ${
              isFav ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 dark:text-white leading-tight">
            {food.name}
          </h3>
          <div className="flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-500/10 px-2 py-0.5 flex-shrink-0">
            <Star className="h-3.5 w-3.5 fill-green-500 text-green-500" />
            <span className="text-xs font-bold text-green-600 dark:text-green-400">{food.rating}</span>
          </div>
        </div>

        <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {food.description}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              ₹{discountedPrice}
            </span>
            {food.discount > 0 && (
              <span className="text-sm text-gray-400 line-through">₹{food.price}</span>
            )}
          </div>

          <button
            onClick={() => addToCart(food)}
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition-all hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
