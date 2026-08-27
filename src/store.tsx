import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { CartItem, FoodItem, Order, Toast, User, Page } from '@/types';

interface AppState {
  page: Page;
  setPage: (page: Page) => void;

  cart: CartItem[];
  addToCart: (food: FoodItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;

  favorites: string[];
  toggleFavorite: (id: string) => void;

  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  user: User | null;
  login: (user: User) => void;
  logout: () => void;

  darkMode: boolean;
  toggleDarkMode: () => void;

  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  dismissToast: (id: string) => void;

  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  authOpen: boolean;
  setAuthOpen: (open: boolean) => void;

  selectedRestaurant: string | null;
  setSelectedRestaurant: (id: string | null) => void;
}

const AppContext = createContext<AppState | null>(null);

const STORAGE_KEY = 'tasty-punjab-state';

interface PersistedState {
  cart: CartItem[];
  favorites: string[];
  orders: Order[];
  user: User | null;
  darkMode: boolean;
}

function loadPersisted(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {};
}

export function AppProvider({ children }: { children: ReactNode }) {
  const persisted = loadPersisted();

  const [page, setPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>(persisted.cart ?? []);
  const [favorites, setFavorites] = useState<string[]>(persisted.favorites ?? []);
  const [orders, setOrders] = useState<Order[]>(persisted.orders ?? []);
  const [user, setUser] = useState<User | null>(persisted.user ?? null);
  const [darkMode, setDarkMode] = useState<boolean>(persisted.darkMode ?? false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);

  useEffect(() => {
    const state: PersistedState = { cart, favorites, orders, user, darkMode };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [cart, favorites, orders, user, darkMode]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = useCallback((food: FoodItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.food.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.food.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { food, quantity: 1 }];
    });
    showToast(`${food.name} added to cart`);
  }, [showToast]);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.food.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.food.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.food.id === id ? { ...item, quantity: qty } : item))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((f) => f !== id);
      }
      return [...prev, id];
    });
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }, []);

  const login = useCallback((u: User) => {
    setUser(u);
    showToast(`Welcome, ${u.name}!`);
  }, [showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  }, [showToast]);

  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        page,
        setPage,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        favorites,
        toggleFavorite,
        orders,
        addOrder,
        updateOrderStatus,
        user,
        login,
        logout,
        darkMode,
        toggleDarkMode,
        toasts,
        showToast,
        dismissToast,
        cartOpen,
        setCartOpen,
        authOpen,
        setAuthOpen,
        selectedRestaurant,
        setSelectedRestaurant,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
