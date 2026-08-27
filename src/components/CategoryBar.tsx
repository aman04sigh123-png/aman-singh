import { categories } from '@/data';
import type { Category } from '@/types';

interface Props {
  selected: Category;
  onSelect: (cat: Category) => void;
}

export default function CategoryBar({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
      {categories.map((cat) => {
        const isActive = selected === cat.name;
        return (
          <button
            key={cat.name}
            onClick={() => onSelect(cat.name)}
            className={`flex flex-col items-center gap-2 rounded-2xl px-4 py-3 min-w-[88px] transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-105'
                : 'bg-white text-gray-700 hover:bg-orange-50 hover:scale-105 dark:bg-zinc-900 dark:text-gray-200 dark:hover:bg-zinc-800'
            }`}
          >
            <span className="text-2xl">{cat.emoji}</span>
            <span className="text-xs font-semibold whitespace-nowrap">{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
