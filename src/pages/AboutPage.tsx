import { Flame, Heart, Users, Award, Truck, Clock } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers' },
    { icon: Flame, value: '100+', label: 'Dishes' },
    { icon: Truck, value: '25+', label: 'Cities' },
    { icon: Award, value: '4.9', label: 'Avg Rating' },
  ];

  return (
    <div className="min-h-screen bg-brand-cream dark:bg-zinc-950">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-charcoal via-zinc-900 to-black py-20">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-semibold tracking-widest text-orange-500 uppercase">Our Story</span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white">
            Bringing Punjab to Your Door
          </h1>
          <p className="mt-6 text-lg text-gray-300">
            Tasty Punjab was born from a simple love for authentic Punjabi cuisine. Our mission is to deliver the rich, bold flavors of Punjab straight to your home — made with traditional recipes, fresh ingredients, and a whole lot of love.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="card p-6 text-center animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-500/10 mb-3">
                    <Icon className="h-6 w-6 text-orange-500" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white dark:bg-zinc-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Why Choose Us
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-500/10 mb-4">
                <Flame className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Authentic Recipes</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Traditional Punjabi recipes passed down through generations, made with real ingredients.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-500/10 mb-4">
                <Clock className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Fast Delivery</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Hot, fresh food delivered to your doorstep in 30 minutes or less.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 dark:bg-orange-500/10 mb-4">
                <Heart className="h-7 w-7 text-orange-500" />
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Made with Love</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Every dish is prepared with care and passion, just like home-cooked Punjabi food.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
