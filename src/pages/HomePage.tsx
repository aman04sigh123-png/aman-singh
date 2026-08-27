import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { foods } from '@/data';
import { useApp } from '@/store';
import Hero from '@/components/Hero';
import FoodCard from '@/components/FoodCard';
import CategoryBar from '@/components/CategoryBar';
import RestaurantSection from '@/components/RestaurantSection';
import OffersSection from '@/components/OffersSection';
import type { Category } from '@/types';

export default function HomePage() {
  const { setPage } = useApp();
  const [category, setCategory] = useState<Category>('All');

  const popularFoods = useMemo(() => {
    const sorted = [...foods].sort((a, b) => b.rating - a.rating);
    return category === 'All' ? sorted.slice(0, 8) : sorted.filter((f) => f.category === category).slice(0, 8);
  }, [category]);

  return (
    <div>
      <Hero />

      {/* Popular Dishes */}
      <section className="py-16 bg-brand-cream dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-sm font-semibold tracking-widest text-orange-500 uppercase">
              Most Loved
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Popular Dishes
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Our customers' all-time favorites
            </p>
          </div>

          <div className="mb-8">
            <CategoryBar selected={category} onSelect={setCategory} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {popularFoods.map((food, i) => (
              <div
                key={food.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${Math.min(i * 0.08, 0.5)}s` }}
              >
                <FoodCard food={food} />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button onClick={() => setPage('menu')} className="btn-secondary">
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <OffersSection />
      <RestaurantSection />
    </div>
  );
}
