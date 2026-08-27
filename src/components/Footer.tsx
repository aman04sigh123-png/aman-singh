import { Flame, Instagram, Facebook, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { useApp } from '@/store';
import type { Page } from '@/types';

const links: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Menu', page: 'menu' },
  { label: 'Restaurants', page: 'restaurants' },
  { label: 'Offers', page: 'offers' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Footer() {
  const { setPage } = useApp();

  return (
    <footer className="bg-brand-charcoal text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="block font-display text-lg font-bold text-white">TASTY PUNJAB</span>
                <span className="block text-[10px] tracking-widest text-orange-500 uppercase">Authentic Flavors</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Bringing the authentic taste of Punjab to your doorstep. Order your favorite Punjabi dishes online.
            </p>
            <div className="mt-4 flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-400 transition-colors hover:bg-orange-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {links.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => { setPage(link.page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="transition-colors hover:text-orange-500"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-orange-500 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-orange-500 mt-0.5" />
                <span>hello@tastypunjab.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-orange-500 mt-0.5" />
                <span>Lawrence Road, Amritsar, Punjab 143001</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-white mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-orange-500">11am - 11pm</span>
              </li>
              <li className="flex justify-between">
                <span>Fri - Sat</span>
                <span className="text-orange-500">11am - 1am</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-orange-500">12pm - 11pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>© 2026 Tasty Punjab. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
