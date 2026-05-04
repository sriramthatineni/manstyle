import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useParams } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle2,
  Home,
  MapPin,
  Package,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";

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

function estimatedDelivery(): string {
  const d = new Date();
  const low = new Date(d);
  const high = new Date(d);
  low.setDate(d.getDate() + 5);
  high.setDate(d.getDate() + 7);
  const fmt = (date: Date) =>
    date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  return `${fmt(low)} – ${fmt(high)}`;
}

const ORDER_STEPS = [
  { icon: CheckCircle2, label: "Confirmed", done: true },
  { icon: Package, label: "Processing", done: false },
  { icon: Truck, label: "Shipped", done: false },
  { icon: Home, label: "Delivered", done: false },
] as const;

interface ConfirmationItem {
  name: string;
  size: string;
  color: string;
  qty: number;
  price: number;
}

const FALLBACK_ITEMS: ConfirmationItem[] = [
  {
    name: "Slim Fit Oxford Shirt",
    size: "M",
    color: "White",
    qty: 1,
    price: 249900,
  },
  {
    name: "Tailored Slim Jeans",
    size: "32",
    color: "Indigo",
    qty: 1,
    price: 399900,
  },
];

export default function OrderConfirmationPage() {
  const { id } = useParams({ from: "/order-confirmation/$id" });
  const confirmedItems: ConfirmationItem[] = FALLBACK_ITEMS;
  const confirmedTotal: number =
    confirmedItems.reduce((s, i) => s + i.price * i.qty, 0) + 9900;
  const delivery = estimatedDelivery();

  return (
    <div
      className="min-h-[80vh] flex items-start justify-center px-4 py-12"
      data-ocid="order_confirmation.page"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-lg"
      >
        {/* Success Mark */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 border-2 border-primary/30 rounded-full mb-6"
          >
            <CheckCircle2 size={42} className="text-primary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <h1 className="font-display text-3xl sm:text-4xl font-black text-foreground mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              Thank you for shopping with ManStyle. Your order has been placed
              and is being processed.
            </p>
          </motion.div>
        </div>

        {/* Order Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-card border border-border p-5 mb-5"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Order ID
              </p>
              <p className="font-mono text-sm font-bold text-foreground">
                {id}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 flex items-center justify-end gap-1">
                <Calendar size={10} /> Estimated Delivery
              </p>
              <p className="text-sm font-semibold text-primary">{delivery}</p>
            </div>
          </div>
        </motion.div>

        {/* Order Status Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-card border border-border p-5 mb-5"
        >
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
            Order Status
          </p>
          <div className="flex items-center justify-between">
            {ORDER_STEPS.map(({ icon: Icon, label, done }, i, arr) => (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-9 h-9 flex items-center justify-center border-2 transition-smooth ${
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <Icon size={15} />
                  </div>
                  <span
                    className={`text-[9px] uppercase tracking-wide text-center max-w-12 ${
                      done ? "text-primary font-bold" : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < arr.length - 1 && (
                  <div
                    className={`w-8 h-px mx-1 mb-5 ${
                      done && arr[i + 1]?.done ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Ordered Items */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="bg-card border border-border p-5 mb-5"
          data-ocid="order_confirmation.items_list"
        >
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
            Items Ordered
          </p>
          <div className="space-y-3">
            {confirmedItems.map((item, i) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3"
                data-ocid={`order_confirmation.item.${i + 1}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-14 bg-muted shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.size} · {item.color} × {item.qty}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold shrink-0">
                  ₹{(item.price / 100).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="flex justify-between text-sm font-bold">
            <span>Total Paid</span>
            <span className="text-primary">
              ₹{(confirmedTotal / 100).toLocaleString("en-IN")}
            </span>
          </div>
        </motion.div>

        {/* Delivery Note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72 }}
          className="flex items-start gap-3 bg-muted/30 border border-border p-4 mb-6 text-xs text-muted-foreground"
        >
          <MapPin size={14} className="shrink-0 mt-0.5 text-primary" />
          <span>
            You'll receive an order update once your items are dispatched.
            Expected delivery in{" "}
            <span className="font-semibold text-foreground">
              5–7 business days
            </span>
            .
          </span>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.78 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button
            asChild
            className="flex-1 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs h-12"
            data-ocid="order_confirmation.track_order_button"
          >
            <Link to="/dashboard/orders">Track Order</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 rounded-none text-xs uppercase tracking-wider h-12"
            data-ocid="order_confirmation.continue_shopping_button"
          >
            <Link to="/products" search={PRODUCTS_SEARCH}>
              Continue Shopping
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
