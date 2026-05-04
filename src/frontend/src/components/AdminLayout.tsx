import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart3,
  LayoutDashboard,
  Package,
  Shield,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";

const NAV_ITEMS = [
  {
    key: "analytics",
    label: "Analytics",
    icon: BarChart3,
    to: "/admin/analytics",
  },
  { key: "products", label: "Products", icon: Package, to: "/admin/products" },
  { key: "orders", label: "Orders", icon: ShoppingCart, to: "/admin/orders" },
  { key: "users", label: "Users", icon: Users, to: "/admin/users" },
  { key: "coupons", label: "Coupons", icon: Tag, to: "/admin/coupons" },
] as const;

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
}

export function AdminLayout({ children, title }: AdminLayoutProps) {
  const location = useLocation();
  const { loginStatus, login } = useInternetIdentity();
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const isLoggedIn = loginStatus === "success";

  if (!isLoggedIn || !isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <Shield
          size={56}
          className="text-muted-foreground mb-4"
          strokeWidth={1}
        />
        <h2 className="font-display text-2xl font-black text-foreground mb-2">
          Admin Access Required
        </h2>
        <p className="text-muted-foreground mb-6">
          {isLoggedIn
            ? "You don't have admin privileges."
            : "Sign in to access the admin dashboard."}
        </p>
        {!isLoggedIn && (
          <Button
            onClick={() => login()}
            className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 uppercase tracking-widest text-xs font-bold h-12"
            data-ocid="admin.login_button"
          >
            Sign In
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-ocid="admin.page">
      <div className="flex items-center gap-2 mb-6">
        <Shield size={18} className="text-primary" />
        <h1 className="font-display text-2xl font-black text-foreground">
          Admin Panel
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Sidebar */}
        <aside className="md:col-span-1">
          <nav className="bg-card border border-border sticky top-24">
            {NAV_ITEMS.map(({ key, label, icon: Icon, to }) => {
              const isActive =
                location.pathname === to ||
                (to === "/admin/analytics" && location.pathname === "/admin");
              return (
                <Link
                  key={key}
                  to={to}
                  className={`flex items-center gap-3 px-4 py-3 text-sm border-b border-border last:border-0 transition-smooth ${
                    isActive
                      ? "text-foreground font-semibold bg-muted border-l-2 border-l-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  data-ocid={`admin.nav_${key}`}
                >
                  <Icon size={15} className={isActive ? "text-primary" : ""} />
                  <span className="hidden sm:inline md:inline">{label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="md:col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-foreground">
              {title}
            </h2>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
