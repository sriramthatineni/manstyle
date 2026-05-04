import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";

// Lazy load pages
const HomePage = lazy(() => import("@/pages/HomePage"));
const CatalogPage = lazy(() => import("@/pages/CatalogPage"));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage"));
const CartPage = lazy(() => import("@/pages/CartPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const OrderConfirmationPage = lazy(
  () => import("@/pages/OrderConfirmationPage"),
);
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const AdminAnalyticsPage = lazy(() => import("@/pages/AdminAnalyticsPage"));
const AdminProductsPage = lazy(() => import("@/pages/AdminProductsPage"));
const AdminOrdersPage = lazy(() => import("@/pages/AdminOrdersPage"));
const AdminUsersPage = lazy(() => import("@/pages/AdminUsersPage"));
const AdminCouponsPage = lazy(() => import("@/pages/AdminCouponsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="space-y-4 w-full max-w-sm">
        <Skeleton className="h-8 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// Routes
const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => withSuspense(HomePage),
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: () => withSuspense(CatalogPage),
  validateSearch: (search: Record<string, unknown>) => ({
    category: search.category as string | undefined,
    q: search.q as string | undefined,
    sortBy: search.sortBy as string | undefined,
    priceMin: search.priceMin ? Number(search.priceMin) : undefined,
    priceMax: search.priceMax ? Number(search.priceMax) : undefined,
    sizes: search.sizes as string | undefined,
    colors: search.colors as string | undefined,
    brand: search.brand as string | undefined,
    minRating: search.minRating ? Number(search.minRating) : undefined,
    inStockOnly: search.inStockOnly === "true" ? true : undefined,
  }),
});

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$id",
  component: () => withSuspense(ProductDetailPage),
});

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: () => withSuspense(CartPage),
});

const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => withSuspense(CheckoutPage),
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/order-confirmation/$id",
  component: () => withSuspense(OrderConfirmationPage),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => withSuspense(DashboardPage),
});

const dashboardOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard/orders",
  component: () => withSuspense(DashboardPage),
});

const dashboardWishlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard/wishlist",
  component: () => withSuspense(DashboardPage),
});

const dashboardAddressesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard/addresses",
  component: () => withSuspense(DashboardPage),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  beforeLoad: () => {
    throw redirect({ to: "/admin/analytics" });
  },
  component: () => null,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/products",
  component: () => withSuspense(AdminProductsPage),
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/orders",
  component: () => withSuspense(AdminOrdersPage),
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/users",
  component: () => withSuspense(AdminUsersPage),
});

const adminAnalyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/analytics",
  component: () => withSuspense(AdminAnalyticsPage),
});

const adminCouponsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/coupons",
  component: () => withSuspense(AdminCouponsPage),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: () => withSuspense(NotFoundPage),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  productDetailRoute,
  cartRoute,
  checkoutRoute,
  orderConfirmationRoute,
  dashboardRoute,
  dashboardOrdersRoute,
  dashboardWishlistRoute,
  dashboardAddressesRoute,
  adminRoute,
  adminProductsRoute,
  adminOrdersRoute,
  adminUsersRoute,
  adminAnalyticsRoute,
  adminCouponsRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="manstyle-theme"
    >
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
