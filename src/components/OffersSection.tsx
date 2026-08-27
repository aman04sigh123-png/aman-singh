import { Tag, Copy } from 'lucide-react';
import { offers } from '@/data';
import { useApp } from '@/store';

export default function OffersSection() {
  const { showToast } = useApp();

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).then(
      () => showToast(`Coupon ${code} copied!`),
      () => showToast('Could not copy code', 'error')
    );
  };

  return (
    <section className="py-16 bg-gradient-to-br from-brand-charcoal via-zinc-900 to-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-sm font-semibold tracking-widest text-orange-500 uppercase">
            Save More
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Special Offers
          </h2>
          <p className="mt-2 text-gray-400">
            Exclusive deals just for you
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer, i) => (
            <div
              key={offer.id}
              className="group relative overflow-hidden rounded-2xl animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-90`} />
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
              <div className="relative p-6">
                <div className="text-4xl mb-3">{offer.emoji}</div>
                <h3 className="font-display text-lg font-bold text-white">{offer.title}</h3>
                <p className="mt-2 text-sm text-white/80">{offer.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-white/40 bg-white/10 px-3 py-2 flex-1">
                    <Tag className="h-4 w-4 text-white" />
                    <span className="font-mono text-sm font-bold text-white tracking-wider">
                      {offer.code}
                    </span>
                  </div>
                  <button
                    onClick={() => copyCode(offer.code)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 text-white transition-colors hover:bg-white/30"
                    aria-label="Copy code"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
