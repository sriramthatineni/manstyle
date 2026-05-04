import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Shield,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const itemCount = useCartStore((s) => s.getItemCount());
  const { isAdmin } = useAuthStore();
  const { loginStatus, login, clear } = useInternetIdentity();

  const isLoggedIn = loginStatus === "success";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/products",
        search: {
          category: undefined,
          q: searchQuery,
          sortBy: undefined,
          priceMin: undefined,
          priceMax: undefined,
          sizes: undefined,
          colors: undefined,
          brand: undefined,
          minRating: undefined,
          inStockOnly: undefined,
        },
      });
      setSearchOpen(false);
      setSearchQuery("");
    }
  }

  const navLinks = [
    {
      label: "T-Shirts",
      to: "/products" as const,
      search: {
        category: "tshirts" as string | undefined,
        q: undefined as string | undefined,
        sortBy: undefined as string | undefined,
        priceMin: undefined as number | undefined,
        priceMax: undefined as number | undefined,
        sizes: undefined as string | undefined,
        colors: undefined as string | undefined,
        brand: undefined as string | undefined,
        minRating: undefined as number | undefined,
        inStockOnly: undefined as true | undefined,
      },
    },
    {
      label: "Shirts",
      to: "/products" as const,
      search: {
        category: "shirts" as string | undefined,
        q: undefined as string | undefined,
        sortBy: undefined as string | undefined,
        priceMin: undefined as number | undefined,
        priceMax: undefined as number | undefined,
        sizes: undefined as string | undefined,
        colors: undefined as string | undefined,
        brand: undefined as string | undefined,
        minRating: undefined as number | undefined,
        inStockOnly: undefined as true | undefined,
      },
    },
    {
      label: "Jeans",
      to: "/products" as const,
      search: {
        category: "jeans" as string | undefined,
        q: undefined as string | undefined,
        sortBy: undefined as string | undefined,
        priceMin: undefined as number | undefined,
        priceMax: undefined as number | undefined,
        sizes: undefined as string | undefined,
        colors: undefined as string | undefined,
        brand: undefined as string | undefined,
        minRating: undefined as number | undefined,
        inStockOnly: undefined as true | undefined,
      },
    },
    {
      label: "Jackets",
      to: "/products" as const,
      search: {
        category: "jackets" as string | undefined,
        q: undefined as string | undefined,
        sortBy: undefined as string | undefined,
        priceMin: undefined as number | undefined,
        priceMax: undefined as number | undefined,
        sizes: undefined as string | undefined,
        colors: undefined as string | undefined,
        brand: undefined as string | undefined,
        minRating: undefined as number | undefined,
        inStockOnly: undefined as true | undefined,
      },
    },
    {
      label: "All Products",
      to: "/products" as const,
      search: {
        category: undefined as string | undefined,
        q: undefined as string | undefined,
        sortBy: undefined as string | undefined,
        priceMin: undefined as number | undefined,
        priceMax: undefined as number | undefined,
        sizes: undefined as string | undefined,
        colors: undefined as string | undefined,
        brand: undefined as string | undefined,
        minRating: undefined as number | undefined,
        inStockOnly: undefined as true | undefined,
      },
    },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-card border-b border-border transition-smooth",
        scrolled && "shadow-card",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-xl font-black tracking-tighter text-foreground shrink-0"
            data-ocid="nav.logo_link"
          >
            MAN<span className="text-primary">STYLE</span>
          </Link>

          {/* Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                search={link.search}
                className="text-xs uppercase tracking-[0.12em] font-medium text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}_link`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            {/* Search toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              className="w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
              aria-label="Search"
              data-ocid="nav.search_button"
            >
              <Search size={18} />
            </button>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
              aria-label="Toggle theme"
              data-ocid="nav.theme_toggle"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Auth button */}
            {isLoggedIn ? (
              <div className="flex items-center gap-1">
                <Link
                  to="/dashboard"
                  className="w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
                  aria-label="Dashboard"
                  data-ocid="nav.dashboard_link"
                >
                  <User size={18} />
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
                    aria-label="Admin panel"
                    data-ocid="nav.admin_link"
                  >
                    <Shield size={18} />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => clear()}
                  className="w-9 h-9 flex items-center justify-center hover:text-destructive transition-smooth"
                  aria-label="Logout"
                  data-ocid="nav.logout_button"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => login()}
                className="text-xs uppercase tracking-wider rounded-none h-8 px-3"
                data-ocid="nav.login_button"
              >
                Sign In
              </Button>
            )}

            {/* Cart */}
            <Link
              to="/cart"
              className="relative w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
              aria-label={`Cart (${itemCount} items)`}
              data-ocid="nav.cart_link"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <Badge className="absolute -top-0.5 -right-0.5 w-4 h-4 p-0 flex items-center justify-center text-[9px] font-bold bg-primary text-primary-foreground rounded-full">
                  {itemCount > 9 ? "9+" : itemCount}
                </Badge>
              )}
            </Link>

            {/* Mobile menu */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden w-9 h-9 flex items-center justify-center hover:text-primary transition-smooth"
              aria-label="Menu"
              data-ocid="nav.mobile_menu_button"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar expansion */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSearch} className="py-3">
                <Input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands, categories..."
                  className="rounded-none border-border focus-visible:ring-primary"
                  data-ocid="nav.search_input"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile nav menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border bg-card overflow-hidden"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  search={link.search}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium py-2.5 border-b border-border/50 text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {link.label}
                </Link>
              ))}
              {isLoggedIn && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm font-medium py-2.5 border-b border-border/50 text-muted-foreground hover:text-foreground transition-smooth"
                >
                  <LayoutDashboard size={15} /> My Account
                </Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
