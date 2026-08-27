import { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Phone } from 'lucide-react';
import { useApp } from '@/store';

export default function AuthModal() {
  const { authOpen, setAuthOpen, login } = useApp();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');

  if (!authOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    if (mode === 'signup' && (!name || !mobile)) return;
    login({
      name: mode === 'signup' ? name : email.split('@')[0],
      email,
      mobile: mode === 'signup' ? mobile : '',
    });
    setAuthOpen(false);
    setName('');
    setEmail('');
    setMobile('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={() => setAuthOpen(false)}
      />
      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl animate-scale-in">
        <button
          onClick={() => setAuthOpen(false)}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="px-8 py-8">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30">
              <FlameIcon />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-gray-900 dark:text-white">
              {mode === 'login' ? 'Welcome Back!' : 'Join Tasty Punjab'}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {mode === 'login' ? 'Login to continue ordering' : 'Sign up to start your food journey'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className="input-field pl-12"
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="input-field pl-12"
              />
            </div>
            {mode === 'signup' && (
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile Number"
                  required
                  className="input-field pl-12"
                />
              </div>
            )}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="input-field pl-12"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              {mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="font-semibold text-orange-600 dark:text-orange-400 hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function FlameIcon() {
  return (
    <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C9 6 7 8 7 12c0 3 2 5 5 5s5-2 5-5c0-2-1-4-2-5 0 1-1 2-2 2 1-2 1-5-1-7z" />
    </svg>
  );
}
