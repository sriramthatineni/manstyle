import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Category {
    id: bigint;
    displayOrder: bigint;
    name: string;
    slug: string;
    imageUrl: string;
}
export type UserId = string;
export type Timestamp = bigint;
export interface Banner {
    id: bigint;
    title: string;
    displayOrder: bigint;
    isActive: boolean;
    ctaLink: string;
    imageUrl: string;
    ctaText: string;
    subtitle: string;
}
export interface AnalyticsData {
    totalProducts: bigint;
    totalOrders: bigint;
    totalUsers: bigint;
    topProducts: Array<[bigint, string, bigint]>;
    totalRevenue: bigint;
}
export interface Address {
    id: bigint;
    street: string;
    city: string;
    fullName: string;
    state: string;
    isDefault: boolean;
    phone: string;
    pincode: string;
}
export interface Coupon {
    id: bigint;
    expiresAt: Timestamp;
    code: string;
    usedCount: bigint;
    discountPercent: bigint;
    isActive: boolean;
    maxUses: bigint;
}
export interface User {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    role: string;
    email: string;
    addresses: Array<Address>;
    wishlist: Array<bigint>;
}
export interface Cart {
    userId: UserId;
    updatedAt: Timestamp;
    items: Array<CartItem>;
}
export interface CartItem {
    color: string;
    size: string;
    productId: bigint;
    quantity: bigint;
}
export interface Order {
    id: bigint;
    status: string;
    couponCode?: string;
    total: bigint;
    paymentMethod: string;
    userId: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    address: Address;
    discount: bigint;
    items: Array<CartItem>;
}
export interface Product {
    id: bigint;
    originalPrice: bigint;
    name: string;
    createdAt: Timestamp;
    description: string;
    isActive: boolean;
    sizes: Array<string>;
    stock: bigint;
    discount: bigint;
    category: string;
    salesCount: bigint;
    brand: string;
    rating: number;
    colors: Array<string>;
    price: bigint;
    fabric: string;
    images: Array<string>;
}
export interface Review {
    id: bigint;
    userName: string;
    userId: UserId;
    createdAt: Timestamp;
    productId: bigint;
    comment: string;
    rating: bigint;
}
export interface backendInterface {
    addAddress(userId: UserId, address: Address): Promise<User | null>;
    addBanner(banner: Banner): Promise<Banner>;
    addCategory(category: Category): Promise<Category>;
    addProduct(product: Product): Promise<Product>;
    addReview(review: Review): Promise<Review>;
    addToCart(userId: UserId, item: CartItem): Promise<Cart>;
    addToWishlist(userId: UserId, productId: bigint): Promise<boolean>;
    clearCart(userId: UserId): Promise<void>;
    createCoupon(coupon: Coupon): Promise<Coupon>;
    createOrder(order: Order): Promise<Order>;
    deleteAddress(userId: UserId, addressId: bigint): Promise<User | null>;
    deleteProduct(id: bigint): Promise<boolean>;
    getAllOrders(): Promise<Array<Order>>;
    getAllUsers(): Promise<Array<User>>;
    getAnalytics(): Promise<AnalyticsData>;
    getBanners(): Promise<Array<Banner>>;
    getBestSellers(): Promise<Array<Product>>;
    getCart(userId: UserId): Promise<Cart | null>;
    getCategories(): Promise<Array<Category>>;
    getCoupons(): Promise<Array<Coupon>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getOrder(id: bigint): Promise<Order | null>;
    getProductById(id: bigint): Promise<Product | null>;
    getProductReviews(productId: bigint): Promise<Array<Review>>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getTrendingProducts(): Promise<Array<Product>>;
    getUser(userId: UserId): Promise<User | null>;
    getUserOrders(userId: UserId): Promise<Array<Order>>;
    getWishlist(userId: UserId): Promise<Array<bigint>>;
    removeFromCart(userId: UserId, productId: bigint, size: string, color: string): Promise<Cart>;
    removeFromWishlist(userId: UserId, productId: bigint): Promise<boolean>;
    searchProducts(term: string): Promise<Array<Product>>;
    updateAddress(userId: UserId, address: Address): Promise<User | null>;
    updateCartQuantity(userId: UserId, productId: bigint, size: string, color: string, quantity: bigint): Promise<Cart>;
    updateOrderStatus(id: bigint, status: string): Promise<boolean>;
    updateProduct(product: Product): Promise<boolean>;
    upsertUser(user: User): Promise<User>;
    validateCoupon(code: string): Promise<Coupon | null>;
}
