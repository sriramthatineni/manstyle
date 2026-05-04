import type { Address as BackendAddress, Order, Product } from "@/backend.d";
import { PriceDisplay } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddAddress,
  useDeleteAddress,
  useGetProductsByIds,
  useGetUser,
  useGetUserOrders,
  useGetWishlist,
  useRemoveFromWishlist,
  useUpdateAddress,
  useUpsertUser,
} from "@/hooks/useDashboard";
import { useAuthStore } from "@/store/authStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  ShoppingBag,
  Star,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ---------- helpers ----------
const STATUS_LABEL: Record<string, string> = {
  processing: "Processing",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_CLASS: Record<string, string> = {
  processing: "text-yellow-500 bg-yellow-500/10",
  confirmed: "text-blue-400 bg-blue-400/10",
  shipped: "text-primary bg-primary/10",
  delivered: "text-green-500 bg-green-500/10",
  cancelled: "text-destructive bg-destructive/10",
};

function formatINR(paise: bigint): string {
  return `₹${(Number(paise) / 100).toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ---------- Order card ----------
function OrderCard({ order, index }: { order: Order; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const statusKey = order.status.toLowerCase();

  return (
    <div
      className="bg-card border border-border overflow-hidden"
      data-ocid={`dashboard.order.${index + 1}`}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-muted/30 transition-smooth"
        onClick={() => setExpanded((e) => !e)}
        data-ocid={`dashboard.order_expand.${index + 1}`}
      >
        <div className="min-w-0 space-y-1">
          <p className="font-display text-sm font-bold text-foreground">
            #{String(order.id).padStart(6, "0")}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatDate(order.createdAt)} · {order.items.length}{" "}
            {order.items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span
            className={`text-xs font-semibold px-2 py-1 ${
              STATUS_CLASS[statusKey] ?? "text-muted-foreground bg-muted"
            }`}
          >
            {STATUS_LABEL[statusKey] ?? order.status}
          </span>
          <p className="font-bold text-sm text-foreground">
            {formatINR(order.total)}
          </p>
          {expanded ? (
            <ChevronUp size={14} className="text-muted-foreground" />
          ) : (
            <ChevronDown size={14} className="text-muted-foreground" />
          )}
        </div>
      </button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-border divide-y divide-border"
        >
          {order.items.map((item, i) => (
            <div
              key={`${String(item.productId)}-${item.size}-${item.color}`}
              className="flex items-center gap-3 px-4 py-3"
              data-ocid={`dashboard.order_item.${index + 1}.${i + 1}`}
            >
              <div className="w-10 h-10 bg-muted flex items-center justify-center shrink-0">
                <Package size={16} className="text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground font-medium truncate">
                  Product #{String(item.productId)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.size} · {item.color} · Qty {String(item.quantity)}
                </p>
              </div>
            </div>
          ))}
          <div className="px-4 py-3 flex gap-6 text-xs text-muted-foreground">
            <span>Payment: {order.paymentMethod.toUpperCase()}</span>
            {order.couponCode && <span>Coupon: {order.couponCode}</span>}
            <span>
              Subtotal: {formatINR(order.total - (order.discount ?? 0n))}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ---------- Wishlist item card ----------
function WishlistCard({
  product,
  userId,
  index,
}: {
  product: Product;
  userId: string;
  index: number;
}) {
  const remove = useRemoveFromWishlist(userId);

  function handleRemove() {
    remove.mutate(product.id, {
      onSuccess: () => toast.success("Removed from wishlist"),
      onError: () => toast.error("Failed to remove"),
    });
  }

  const imageUrl = product.images[0] ?? "";
  const price = Number(product.price) / 100;
  const original = Number(product.originalPrice) / 100;
  const discountPct = Number(product.discount);

  return (
    <div
      className="bg-card border border-border overflow-hidden group"
      data-ocid={`dashboard.wishlist_item.${index + 1}`}
    >
      <Link to="/products/$id" params={{ id: String(product.id) }}>
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package size={32} className="text-muted-foreground" />
            </div>
          )}
          {discountPct > 0 && (
            <Badge className="absolute top-2 left-2 rounded-none bg-primary text-primary-foreground text-[10px] font-bold">
              -{discountPct}%
            </Badge>
          )}
        </div>
      </Link>
      <div className="p-3 space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
          {product.brand}
        </p>
        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-foreground">
            ₹{price.toLocaleString("en-IN")}
          </span>
          {discountPct > 0 && (
            <span className="text-xs text-muted-foreground line-through">
              ₹{original.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        <div className="flex gap-2 pt-1">
          <Button
            size="sm"
            className="flex-1 rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-wider h-8"
            asChild
            data-ocid={`dashboard.wishlist_add_cart.${index + 1}`}
          >
            <Link to="/products/$id" params={{ id: String(product.id) }}>
              <ShoppingBag size={11} className="mr-1" />
              Add to Cart
            </Link>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="rounded-none border-border h-8 w-8 p-0"
            onClick={handleRemove}
            disabled={remove.isPending}
            aria-label="Remove from wishlist"
            data-ocid={`dashboard.wishlist_remove.${index + 1}`}
          >
            <Heart size={13} className="fill-primary text-primary" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---------- Address form ----------
interface AddressFormData {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

const EMPTY_FORM: AddressFormData = {
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false,
};

function AddressForm({
  initial,
  addressId,
  onSave,
  onCancel,
  isPending,
}: {
  initial: AddressFormData;
  addressId: bigint | null;
  onSave: (data: BackendAddress) => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState<AddressFormData>(initial);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !form.fullName ||
      !form.phone ||
      !form.street ||
      !form.city ||
      !form.state ||
      !form.pincode
    ) {
      toast.error("Please fill all required fields");
      return;
    }
    onSave({
      id: addressId ?? 0n,
      fullName: form.fullName,
      phone: form.phone,
      street: form.street,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      isDefault: form.isDefault,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-muted/30 border border-border p-5 space-y-4"
      data-ocid="dashboard.address_form"
    >
      <h3 className="font-display text-sm font-bold text-foreground">
        {addressId ? "Edit Address" : "Add New Address"}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="fullName" className="text-xs">
            Full Name *
          </Label>
          <Input
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Rahul Sharma"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_name_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="phone" className="text-xs">
            Phone *
          </Label>
          <Input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_phone_input"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="street" className="text-xs">
            Street Address *
          </Label>
          <Input
            id="street"
            name="street"
            value={form.street}
            onChange={handleChange}
            placeholder="123 MG Road, Apartment 4B"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_street_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="city" className="text-xs">
            City *
          </Label>
          <Input
            id="city"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Mumbai"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_city_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="state" className="text-xs">
            State *
          </Label>
          <Input
            id="state"
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="Maharashtra"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_state_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="pincode" className="text-xs">
            Pincode *
          </Label>
          <Input
            id="pincode"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="400001"
            className="rounded-none h-9 text-sm"
            data-ocid="dashboard.address_pincode_input"
          />
        </div>
        <div className="flex items-center gap-2 sm:col-span-2 pt-1">
          <input
            type="checkbox"
            id="isDefault"
            name="isDefault"
            checked={form.isDefault}
            onChange={handleChange}
            className="accent-primary"
            data-ocid="dashboard.address_default_checkbox"
          />
          <Label htmlFor="isDefault" className="text-xs cursor-pointer">
            Set as default address
          </Label>
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <Button
          type="submit"
          disabled={isPending}
          className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-6"
          data-ocid="dashboard.address_save_button"
        >
          {isPending ? "Saving…" : "Save Address"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="rounded-none border-border text-xs uppercase tracking-widest h-9 px-4"
          data-ocid="dashboard.address_cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ---------- Skeleton rows ----------
function OrderSkeleton() {
  return (
    <div className="bg-card border border-border p-4 flex items-center justify-between gap-3">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-36" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================
export default function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginStatus, login, clear, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const authStore = useAuthStore();

  // Derive userId from identity principal
  const userId =
    isLoggedIn && identity ? identity.getPrincipal().toText() : null;

  // Active tab from URL
  const pathname = location.pathname;
  type TabKey = "orders" | "wishlist" | "addresses" | "account";
  const activeTab: TabKey = pathname.includes("/orders")
    ? "orders"
    : pathname.includes("/wishlist")
      ? "wishlist"
      : pathname.includes("/addresses")
        ? "addresses"
        : "account";

  // ---- Data ----
  const { data: userOrders, isLoading: ordersLoading } =
    useGetUserOrders(userId);

  const { data: wishlistIds, isLoading: wishlistLoading } =
    useGetWishlist(userId);

  const { data: wishlistProducts, isLoading: productsLoading } =
    useGetProductsByIds(wishlistIds ?? []);

  const { data: userData, isLoading: userLoading } = useGetUser(userId);

  // ---- Address mutations ----
  const addAddressMut = useAddAddress(userId);
  const updateAddressMut = useUpdateAddress(userId);
  const deleteAddressMut = useDeleteAddress(userId);

  // ---- Address form state ----
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<BackendAddress | null>(
    null,
  );

  // ---- Account form ----
  const upsertUser = useUpsertUser();
  const [nameInput, setNameInput] = useState("");
  useEffect(() => {
    if (userData?.name) setNameInput(userData.name);
  }, [userData?.name]);

  // ---- Redirect if not logged in ----
  useEffect(() => {
    if (
      loginStatus !== "success" &&
      loginStatus !== "logging-in" &&
      loginStatus !== "initializing"
    ) {
      navigate({ to: "/" });
    }
  }, [loginStatus, navigate]);

  const navItems: Array<{
    key: TabKey;
    label: string;
    icon: React.ComponentType<{ size: number }>;
    to: string;
  }> = [
    {
      key: "orders",
      label: "My Orders",
      icon: Package,
      to: "/dashboard/orders",
    },
    {
      key: "wishlist",
      label: "Wishlist",
      icon: Heart,
      to: "/dashboard/wishlist",
    },
    {
      key: "addresses",
      label: "Addresses",
      icon: MapPin,
      to: "/dashboard/addresses",
    },
    { key: "account", label: "Account", icon: Settings, to: "/dashboard" },
  ];

  // ---- Not logged in ----
  if (loginStatus !== "success" && loginStatus !== "logging-in") {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Skeleton className="h-12 w-48" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center"
        data-ocid="dashboard.login_required"
      >
        <User
          size={56}
          className="text-muted-foreground mb-4"
          strokeWidth={1}
        />
        <h2 className="font-display text-2xl font-black text-foreground mb-2">
          Sign In to Access Your Dashboard
        </h2>
        <p className="text-muted-foreground mb-6 max-w-sm">
          Manage your orders, wishlist, addresses and account settings.
        </p>
        <Button
          onClick={() => login()}
          className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 uppercase tracking-widest text-xs font-bold h-12"
          data-ocid="dashboard.login_button"
        >
          Sign In with Internet Identity
        </Button>
      </div>
    );
  }

  // ---- Helpers ----
  function handleSaveAddress(data: BackendAddress) {
    if (editingAddress) {
      updateAddressMut.mutate(data, {
        onSuccess: () => {
          toast.success("Address updated");
          setEditingAddress(null);
        },
        onError: () => toast.error("Failed to update address"),
      });
    } else {
      addAddressMut.mutate(data, {
        onSuccess: () => {
          toast.success("Address added");
          setShowAddForm(false);
        },
        onError: () => toast.error("Failed to add address"),
      });
    }
  }

  function handleDeleteAddress(id: bigint) {
    deleteAddressMut.mutate(id, {
      onSuccess: () => toast.success("Address removed"),
      onError: () => toast.error("Failed to remove address"),
    });
  }

  function handleUpdateName(e: React.FormEvent) {
    e.preventDefault();
    if (!userData || !nameInput.trim()) return;
    upsertUser.mutate(
      { ...userData, name: nameInput.trim() },
      {
        onSuccess: () => {
          authStore.setUserName(nameInput.trim());
          toast.success("Name updated");
        },
        onError: () => toast.error("Failed to update name"),
      },
    );
  }

  const addresses = userData?.addresses ?? [];
  const isAddressPending =
    addAddressMut.isPending || updateAddressMut.isPending;

  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8"
      data-ocid="dashboard.page"
    >
      {/* Page header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-black text-foreground">
          My Account
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {userId ? `Principal: ${userId.slice(0, 18)}…` : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar nav */}
        <aside className="md:col-span-1">
          <nav
            className="bg-card border border-border"
            data-ocid="dashboard.nav"
          >
            {navItems.map(({ key, label, icon: Icon, to }) => (
              <Link
                key={key}
                to={to}
                className={`flex items-center justify-between px-4 py-3 text-sm border-b border-border last:border-0 transition-smooth ${
                  activeTab === key
                    ? "text-foreground font-semibold bg-muted"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
                data-ocid={`dashboard.nav_${key}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={15} />
                  {label}
                </div>
                <ChevronRight size={13} />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                clear();
                authStore.reset();
                navigate({ to: "/" });
              }}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-muted-foreground hover:text-destructive transition-smooth"
              data-ocid="dashboard.logout_button"
            >
              <LogOut size={15} /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Content area */}
        <div className="md:col-span-3 min-w-0">
          {/* ======================== MY ORDERS ======================== */}
          {activeTab === "orders" && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
              data-ocid="dashboard.orders_section"
            >
              <h2 className="font-display text-lg font-bold text-foreground mb-4">
                My Orders
              </h2>

              {ordersLoading && (
                <div className="space-y-3" data-ocid="dashboard.orders_loading">
                  {["a", "b", "c"].map((k) => (
                    <OrderSkeleton key={k} />
                  ))}
                </div>
              )}

              {!ordersLoading && (!userOrders || userOrders.length === 0) && (
                <div
                  className="bg-card border border-border p-12 flex flex-col items-center text-center"
                  data-ocid="dashboard.orders_empty"
                >
                  <Package
                    size={48}
                    className="text-muted-foreground mb-4"
                    strokeWidth={1}
                  />
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    No Orders Yet
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5">
                    Looks like you haven't placed any orders. Start exploring!
                  </p>
                  <Button
                    asChild
                    className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest"
                  >
                    <Link
                      to="/products"
                      search={{
                        category: undefined,
                        q: undefined,
                        sortBy: undefined,
                        priceMin: undefined,
                        priceMax: undefined,
                        sizes: undefined,
                        colors: undefined,
                        brand: undefined,
                        minRating: undefined,
                        inStockOnly: undefined,
                      }}
                    >
                      Shop Now
                    </Link>
                  </Button>
                </div>
              )}

              {!ordersLoading &&
                userOrders &&
                userOrders.map((order, i) => (
                  <OrderCard key={String(order.id)} order={order} index={i} />
                ))}
            </motion.div>
          )}

          {/* ======================== WISHLIST ======================== */}
          {activeTab === "wishlist" && (
            <motion.div
              key="wishlist"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              data-ocid="dashboard.wishlist_section"
            >
              <h2 className="font-display text-lg font-bold text-foreground mb-4">
                Wishlist
                {wishlistProducts && wishlistProducts.length > 0 && (
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    ({wishlistProducts.length} items)
                  </span>
                )}
              </h2>

              {(wishlistLoading || productsLoading) && (
                <div
                  className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                  data-ocid="dashboard.wishlist_loading"
                >
                  {["a", "b", "c", "d"].map((k) => (
                    <div key={k} className="space-y-2">
                      <Skeleton className="aspect-[3/4] w-full" />
                      <Skeleton className="h-3 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  ))}
                </div>
              )}

              {!wishlistLoading &&
                !productsLoading &&
                (!wishlistProducts || wishlistProducts.length === 0) && (
                  <div
                    className="bg-card border border-border p-12 flex flex-col items-center text-center"
                    data-ocid="dashboard.wishlist_empty"
                  >
                    <Heart
                      size={48}
                      className="text-muted-foreground mb-4"
                      strokeWidth={1}
                    />
                    <h3 className="font-display text-lg font-bold text-foreground mb-1">
                      Your Wishlist is Empty
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5">
                      Save items you love to revisit them later.
                    </p>
                    <Button
                      asChild
                      className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest"
                    >
                      <Link
                        to="/products"
                        search={{
                          category: undefined,
                          q: undefined,
                          sortBy: undefined,
                          priceMin: undefined,
                          priceMax: undefined,
                          sizes: undefined,
                          colors: undefined,
                          brand: undefined,
                          minRating: undefined,
                          inStockOnly: undefined,
                        }}
                      >
                        Browse Products
                      </Link>
                    </Button>
                  </div>
                )}

              {!wishlistLoading &&
                !productsLoading &&
                wishlistProducts &&
                wishlistProducts.length > 0 &&
                userId && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {wishlistProducts.map((product, i) => (
                      <WishlistCard
                        key={String(product.id)}
                        product={product}
                        userId={userId}
                        index={i}
                      />
                    ))}
                  </div>
                )}
            </motion.div>
          )}

          {/* ======================== ADDRESSES ======================== */}
          {activeTab === "addresses" && (
            <motion.div
              key="addresses"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
              data-ocid="dashboard.addresses_section"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-foreground">
                  Saved Addresses
                </h2>
                {!showAddForm && !editingAddress && (
                  <Button
                    type="button"
                    onClick={() => {
                      setShowAddForm(true);
                      setEditingAddress(null);
                    }}
                    className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-4"
                    data-ocid="dashboard.add_address_button"
                  >
                    + Add Address
                  </Button>
                )}
              </div>

              {/* Add form */}
              {showAddForm && !editingAddress && (
                <AddressForm
                  initial={EMPTY_FORM}
                  addressId={null}
                  onSave={handleSaveAddress}
                  onCancel={() => setShowAddForm(false)}
                  isPending={isAddressPending}
                />
              )}

              {/* Loading */}
              {userLoading && (
                <div
                  className="space-y-3"
                  data-ocid="dashboard.addresses_loading"
                >
                  <Skeleton className="h-28 w-full" />
                  <Skeleton className="h-28 w-full" />
                </div>
              )}

              {/* Empty state */}
              {!userLoading && addresses.length === 0 && !showAddForm && (
                <div
                  className="bg-card border border-border p-12 flex flex-col items-center text-center"
                  data-ocid="dashboard.addresses_empty"
                >
                  <MapPin
                    size={48}
                    className="text-muted-foreground mb-4"
                    strokeWidth={1}
                  />
                  <h3 className="font-display text-lg font-bold text-foreground mb-1">
                    No Saved Addresses
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Add an address for faster checkout.
                  </p>
                </div>
              )}

              {/* Address cards */}
              {!userLoading &&
                addresses.map((addr, i) => (
                  <div key={String(addr.id)}>
                    {editingAddress &&
                    String(editingAddress.id) === String(addr.id) ? (
                      <AddressForm
                        initial={{
                          fullName: addr.fullName,
                          phone: addr.phone,
                          street: addr.street,
                          city: addr.city,
                          state: addr.state,
                          pincode: addr.pincode,
                          isDefault: addr.isDefault,
                        }}
                        addressId={addr.id}
                        onSave={handleSaveAddress}
                        onCancel={() => setEditingAddress(null)}
                        isPending={isAddressPending}
                      />
                    ) : (
                      <div
                        className="bg-card border border-border p-4"
                        data-ocid={`dashboard.address.${i + 1}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-sm text-foreground">
                                {addr.fullName}
                              </p>
                              {addr.isDefault && (
                                <Badge className="rounded-none bg-primary/10 text-primary text-[10px] font-bold border border-primary/20">
                                  Default
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {addr.street}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {addr.city}, {addr.state} – {addr.pincode}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              📞 {addr.phone}
                            </p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAddress(addr);
                                setShowAddForm(false);
                              }}
                              className="text-xs text-primary hover:underline"
                              data-ocid={`dashboard.address_edit.${i + 1}`}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAddress(addr.id)}
                              disabled={deleteAddressMut.isPending}
                              className="text-xs text-destructive hover:underline"
                              data-ocid={`dashboard.address_delete.${i + 1}`}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </motion.div>
          )}

          {/* ======================== ACCOUNT ======================== */}
          {activeTab === "account" && (
            <motion.div
              key="account"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
              data-ocid="dashboard.account_section"
            >
              {/* Profile card */}
              <div className="bg-card border border-border p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 bg-primary/20 flex items-center justify-center shrink-0">
                    <User size={28} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-foreground truncate">
                      {userData?.name ||
                        authStore.userName ||
                        "ManStyle Member"}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {userData?.email || "No email set"}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={11} className="fill-primary text-primary" />
                      <span className="text-xs text-muted-foreground">
                        Member since{" "}
                        {userData
                          ? new Date(
                              Number(userData.createdAt) / 1_000_000,
                            ).getFullYear()
                          : "…"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-px bg-border">
                  {[
                    {
                      label: "Orders",
                      value: userOrders?.length ?? "—",
                    },
                    {
                      label: "Wishlist",
                      value: wishlistIds?.length ?? "—",
                    },
                    {
                      label: "Addresses",
                      value: addresses.length,
                    },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-card p-3 text-center">
                      <p className="font-display text-xl font-black text-foreground">
                        {value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Update name form */}
              <div className="bg-card border border-border p-6">
                <h3 className="font-display text-sm font-bold text-foreground mb-4">
                  Account Settings
                </h3>
                <form
                  onSubmit={handleUpdateName}
                  className="space-y-4"
                  data-ocid="dashboard.account_form"
                >
                  <div className="space-y-1.5">
                    <Label htmlFor="displayName" className="text-xs">
                      Display Name
                    </Label>
                    <Input
                      id="displayName"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Your name"
                      className="rounded-none h-10 max-w-sm"
                      data-ocid="dashboard.account_name_input"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={upsertUser.isPending || !nameInput.trim()}
                    className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-6"
                    data-ocid="dashboard.account_save_button"
                  >
                    {upsertUser.isPending ? "Saving…" : "Save Changes"}
                  </Button>
                </form>
              </div>

              {/* Logout */}
              <div className="bg-card border border-border p-6">
                <h3 className="font-display text-sm font-bold text-foreground mb-3">
                  Sign Out
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  You'll need to sign in again with Internet Identity to access
                  your account.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    clear();
                    authStore.reset();
                    navigate({ to: "/" });
                  }}
                  className="rounded-none border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground text-xs uppercase tracking-widest h-9 px-6"
                  data-ocid="dashboard.account_logout_button"
                >
                  <LogOut size={13} className="mr-2" />
                  Sign Out
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
