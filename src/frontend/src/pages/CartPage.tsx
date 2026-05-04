import { PriceDisplay, formatPrice } from "@/components/PriceDisplay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bookmark,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// Valid coupon codes (frontend preview — backend validation in production)
const VALID_COUPONS: Record<string, { label: string; discount: number }> = {
  MANSTYLE10: { label: "MANSTYLE10", discount: 0.1 },
  SAVE20: { label: "SAVE20", discount: 0.2 },
  WELCOME15: { label: "WELCOME15", discount: 0.15 },
};

const PRODUCTS_SEARCH = {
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
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, addItem } =
    useCartStore();
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [_coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    label: string;
    discount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponInput, setCouponInput] = useState("");

  const subtotal = getTotal();
  const shipping = subtotal > 99900 ? 0 : 9900;
  const discountAmount = appliedCoupon
    ? Math.round(subtotal * appliedCoupon.discount)
    : 0;
  const total = subtotal + shipping - discountAmount;

  function handleSaveForLater(item: CartItem) {
    removeItem(item.productId, item.size, item.color);
    setSavedItems((prev) => {
      const exists = prev.find(
        (i) =>
          i.productId === item.productId &&
          i.size === item.size &&
          i.color === item.color,
      );
      return exists ? prev : [...prev, { ...item, quantity: 1 }];
    });
  }

  function handleMoveToCart(item: CartItem) {
    setSavedItems((prev) =>
      prev.filter(
        (i) =>
          !(
            i.productId === item.productId &&
            i.size === item.size &&
            i.color === item.color
          ),
      ),
    );
    addItem({ ...item, quantity: 1 });
  }

  function handleRemoveSaved(item: CartItem) {
    setSavedItems((prev) =>
      prev.filter(
        (i) =>
          !(
            i.productId === item.productId &&
            i.size === item.size &&
            i.color === item.color
          ),
      ),
    );
  }

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a coupon code.");
      return;
    }
    const found = VALID_COUPONS[code];
    if (found) {
      setAppliedCoupon(found);
      setCoupon(code);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try MANSTYLE10 or SAVE20.");
    }
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCoupon("");
    setCouponInput("");
    setCouponError("");
  }

  if (items.length === 0 && savedItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center"
        data-ocid="cart.empty_state"
      >
        <div className="w-24 h-24 bg-muted flex items-center justify-center mb-6">
          <ShoppingBag
            size={40}
            className="text-muted-foreground"
            strokeWidth={1.5}
          />
        </div>
        <h2 className="font-display text-2xl font-black text-foreground mb-3">
          Your Bag is Empty
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xs">
          Looks like you haven't added anything yet. Browse our premium
          collection.
        </p>
        <Button
          asChild
          className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-10 uppercase tracking-widest text-xs font-bold h-12"
          data-ocid="cart.continue_shopping_button"
        >
          <Link to="/products" search={PRODUCTS_SEARCH}>
            Start Shopping
          </Link>
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8" data-ocid="cart.page">
      <div className="flex items-center gap-3 mb-8">
        <Link
          to="/products"
          search={PRODUCTS_SEARCH}
          className="text-muted-foreground hover:text-foreground transition-smooth"
          aria-label="Back to products"
        >
          <ArrowLeft size={18} />
        </Link>
        <h1 className="font-display text-2xl font-black text-foreground">
          Your Bag
          {items.length > 0 && (
            <span className="text-muted-foreground font-normal ml-2 text-lg">
              ({items.length})
            </span>
          )}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Cart Items */}
          {items.length > 0 && (
            <div className="space-y-3" data-ocid="cart.items_list">
              <AnimatePresence initial={false}>
                {items.map((item, i) => (
                  <motion.div
                    key={`${item.productId}-${item.size}-${item.color}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className="flex gap-4 bg-card border border-border p-4"
                    data-ocid={`cart.item.${i + 1}`}
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-28 sm:w-24 sm:h-32 shrink-0 overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5">
                            ManStyle
                          </p>
                          <h3 className="text-sm font-semibold text-foreground leading-snug truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Size:{" "}
                            <span className="font-medium text-foreground">
                              {item.size}
                            </span>
                            &nbsp;·&nbsp;Colour:{" "}
                            <span className="font-medium text-foreground">
                              {item.color}
                            </span>
                          </p>
                        </div>
                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.productId, item.size, item.color)
                          }
                          className="text-muted-foreground hover:text-destructive transition-smooth p-1 shrink-0"
                          aria-label="Remove item"
                          data-ocid={`cart.remove_button.${i + 1}`}
                        >
                          <X size={14} />
                        </button>
                      </div>

                      <PriceDisplay
                        price={item.price}
                        originalPrice={item.originalPrice}
                        size="sm"
                      />

                      <div className="flex items-center justify-between mt-auto pt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-border">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity - 1,
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-smooth"
                            aria-label="Decrease quantity"
                            data-ocid={`cart.decrease_button.${i + 1}`}
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity + 1,
                              )
                            }
                            className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-smooth"
                            aria-label="Increase quantity"
                            data-ocid={`cart.increase_button.${i + 1}`}
                          >
                            <Plus size={11} />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          {/* Item Total */}
                          <span className="text-sm font-bold text-foreground">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          {/* Save for later */}
                          <button
                            type="button"
                            onClick={() => handleSaveForLater(item)}
                            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth"
                            aria-label="Save for later"
                            data-ocid={`cart.save_later_button.${i + 1}`}
                          >
                            <Bookmark size={13} />
                            <span className="hidden sm:inline">Save</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Saved Items */}
          {savedItems.length > 0 && (
            <div data-ocid="cart.saved_items">
              <div className="flex items-center gap-2 mb-3">
                <Bookmark size={14} className="text-muted-foreground" />
                <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  Saved for Later ({savedItems.length})
                </h2>
              </div>
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {savedItems.map((item, i) => (
                    <motion.div
                      key={`saved-${item.productId}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-4 bg-muted/30 border border-border p-4"
                      data-ocid={`cart.saved_item.${i + 1}`}
                    >
                      <div className="w-16 h-22 shrink-0 overflow-hidden bg-muted opacity-75">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.size} / {item.color}
                        </p>
                        <p className="text-sm font-semibold mt-1">
                          {formatPrice(item.price)}
                        </p>
                        <div className="flex gap-3 mt-3">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => handleMoveToCart(item)}
                            className="rounded-none text-xs h-8 px-4 uppercase tracking-wider"
                            data-ocid={`cart.move_to_cart_button.${i + 1}`}
                          >
                            Move to Cart
                          </Button>
                          <button
                            type="button"
                            onClick={() => handleRemoveSaved(item)}
                            className="text-xs text-muted-foreground hover:text-destructive transition-smooth flex items-center gap-1"
                            data-ocid={`cart.remove_saved_button.${i + 1}`}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary — Sticky on Desktop */}
        <div
          className="lg:sticky lg:top-24 h-fit"
          data-ocid="cart.order_summary"
        >
          <div className="bg-card border border-border p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-foreground">
              Order Summary
            </h2>

            {/* Line items */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Subtotal ({items.length} items)
                </span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <Badge className="bg-primary/10 text-primary border-0 text-xs font-medium">
                      Free
                    </Badge>
                  ) : (
                    formatPrice(shipping)
                  )}
                </span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-primary">
                  <span className="flex items-center gap-1">
                    Coupon{" "}
                    <span className="font-mono font-semibold">
                      ({appliedCoupon.label})
                    </span>
                  </span>
                  <span className="font-semibold">
                    -{formatPrice(discountAmount)}
                  </span>
                </div>
              )}
            </div>

            <Separator />

            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-primary text-lg">{formatPrice(total)}</span>
            </div>

            {/* Coupon Section */}
            {!appliedCoupon ? (
              <div className="space-y-2">
                <div className="flex gap-0">
                  <Input
                    placeholder="Coupon code"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
                    className="rounded-none text-xs border-r-0"
                    data-ocid="cart.coupon_input"
                  />
                  <Button
                    type="button"
                    onClick={applyCoupon}
                    className="rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-wider px-4 shrink-0"
                    data-ocid="cart.apply_coupon_button"
                  >
                    Apply
                  </Button>
                </div>
                {couponError && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="cart.coupon_error"
                  >
                    {couponError}
                  </p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-between bg-primary/10 border border-primary/30 px-3 py-2">
                <p className="text-xs text-primary font-medium">
                  ✓ {appliedCoupon.label} applied!
                </p>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-muted-foreground hover:text-destructive transition-smooth"
                  aria-label="Remove coupon"
                >
                  <X size={13} />
                </button>
              </div>
            )}

            {shipping > 0 && (
              <p className="text-[10px] text-muted-foreground">
                Add {formatPrice(99900 - subtotal)} more for free shipping
              </p>
            )}

            <Button
              asChild
              className="w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs h-12"
              disabled={items.length === 0}
              data-ocid="cart.checkout_button"
            >
              <Link to="/checkout">Proceed to Checkout</Link>
            </Button>

            <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
              <span>🔒 Secure Checkout</span>
              <span>•</span>
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
