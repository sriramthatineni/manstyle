export interface Product {
  id: string;
  name: string;
  price: number; // paise
  originalPrice: number; // paise
  discount: number; // percentage
  category: string;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  brand: string;
  fabric: string;
  isActive: boolean;
  salesCount: number;
  rating: number;
  reviewCount: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  displayOrder: number;
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  size: string;
  color: string;
  quantity: number;
}

export interface Cart {
  userId: string;
  items: CartItem[];
}

export interface Address {
  id: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  address: Address;
  paymentMethod: "upi" | "card" | "cod";
  status: "processing" | "confirmed" | "shipped" | "delivered" | "cancelled";
  total: number;
  subtotal: number;
  shippingCost: number;
  discount: number;
  couponCode?: string;
  createdAt: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  addresses: Address[];
  wishlist: string[];
  createdAt: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  minOrderValue: number;
  maxUses: number;
  usedCount: number;
  isActive: boolean;
  expiresAt: number;
}

export type SortOption =
  | "popularity"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "rating";

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  brands?: string[];
  minRating?: number;
  inStock?: boolean;
  sort?: SortOption;
}
