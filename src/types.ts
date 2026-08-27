export type Category =
  | 'All'
  | 'Pizza'
  | 'Burger'
  | 'Biryani'
  | 'Punjabi Food'
  | 'Chicken'
  | 'Chinese'
  | 'Desserts'
  | 'Drinks';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  discount: number; // percentage
  category: Category;
  image: string;
  isVeg: boolean;
  restaurantId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
  location: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  emoji: string;
  color: string;
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  customer: {
    name: string;
    mobile: string;
    email: string;
    address: string;
    pincode: string;
  };
  paymentMethod: string;
  status: OrderStatus;
  placedAt: number;
  estimatedDelivery: string;
}

export type OrderStatus =
  | 'Order Confirmed'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered';

export interface User {
  name: string;
  email: string;
  mobile: string;
}

export type Page =
  | 'home'
  | 'menu'
  | 'restaurants'
  | 'offers'
  | 'about'
  | 'contact'
  | 'checkout'
  | 'orders'
  | 'profile'
  | 'favorites';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
