import { Flame } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-4 border-orange-200 dark:border-zinc-700" />
        <div className="absolute inset-0 h-16 w-16 rounded-full border-4 border-transparent border-t-orange-500 animate-spin-slow" />
        <Flame className="absolute inset-0 m-auto h-6 w-6 text-orange-500 animate-pulse-soft" />
      </div>
      <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse-soft">
        Loading delicious food...
      </p>
    </div>
  );
}
