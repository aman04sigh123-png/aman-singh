import { Tag, Copy } from 'lucide-react';
import { offers } from '@/data';
import { useApp } from '@/store';

export default function OffersPage() {
  const { showToast } = useApp();

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).then(
      () => showToast(`Coupon ${code} copied!`),
      () => showToast('Could not copy code', 'error')
    );
  };

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Special Offers
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Save big with these exclusive deals
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {offers.map((offer, i) => (
            <div
              key={offer.id}
              className="group relative overflow-hidden rounded-2xl animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-90`} />
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
              <div className="relative p-8">
                <div className="text-5xl mb-4">{offer.emoji}</div>
                <h3 className="font-display text-2xl font-bold text-white">{offer.title}</h3>
                <p className="mt-2 text-white/80">{offer.description}</p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-white/40 bg-white/10 px-4 py-2.5 flex-1">
                    <Tag className="h-4 w-4 text-white" />
                    <span className="font-mono text-base font-bold text-white tracking-wider">
                      {offer.code}
                    </span>
                  </div>
                  <button
                    onClick={() => copyCode(offer.code)}
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/20 text-white transition-colors hover:bg-white/30"
                  >
                    <Copy className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
