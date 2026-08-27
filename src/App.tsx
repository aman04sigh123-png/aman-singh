import { AppProvider, useApp } from '@/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ToastContainer from '@/components/ToastContainer';
import AuthModal from '@/components/AuthModal';
import HomePage from '@/pages/HomePage';
import MenuPage from '@/pages/MenuPage';
import RestaurantsPage from '@/pages/RestaurantsPage';
import OffersPage from '@/pages/OffersPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrdersPage from '@/pages/OrdersPage';
import ProfilePage from '@/pages/ProfilePage';
import FavoritesPage from '@/pages/FavoritesPage';

function PageRouter() {
  const { page } = useApp();

  switch (page) {
    case 'home':
      return <HomePage />;
    case 'menu':
      return <MenuPage />;
    case 'restaurants':
      return <RestaurantsPage />;
    case 'offers':
      return <OffersPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'checkout':
      return <CheckoutPage />;
    case 'orders':
      return <OrdersPage />;
    case 'profile':
      return <ProfilePage />;
    case 'favorites':
      return <FavoritesPage />;
    default:
      return <HomePage />;
  }
}

function AppContent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PageRouter />
      </main>
      <Footer />
      <CartDrawer />
      <AuthModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
