import { PriceDisplay, formatPrice } from "@/components/PriceDisplay";
import { ProductCard } from "@/components/ProductCard";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProduct, useProducts } from "@/hooks/useProducts";
import { useCartStore } from "@/store/cartStore";
import type { Review } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Shield,
  ShoppingBag,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

// ── Mock reviews ──────────────────────────────────────────────────────────────
const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    userId: "u1",
    userName: "Arjun Sharma",
    productId: "1",
    rating: 5,
    comment:
      "Absolutely love this piece. The fabric quality is exceptional and fits perfectly. Will definitely buy more from ManStyle.",
    createdAt: 1714000000000,
  },
  {
    id: "r2",
    userId: "u2",
    userName: "Rahul Mehta",
    productId: "1",
    rating: 4,
    comment:
      "Great quality, premium feel. Slightly runs large, so size down. The color is exactly as shown in the photos.",
    createdAt: 1713500000000,
  },
  {
    id: "r3",
    userId: "u3",
    userName: "Vikram Nair",
    productId: "1",
    rating: 5,
    comment:
      "Best purchase I've made this season. Packaging was premium, delivery was fast. Highly recommend.",
    createdAt: 1713000000000,
  },
  {
    id: "r4",
    userId: "u4",
    userName: "Dev Kapoor",
    productId: "1",
    rating: 4,
    comment:
      "Excellent craftsmanship. The stitching is clean and the fabric breathes well. Perfect for the price.",
    createdAt: 1712500000000,
  },
  {
    id: "r5",
    userId: "u5",
    userName: "Siddharth Roy",
    productId: "1",
    rating: 3,
    comment:
      "Good quality but delivery took longer than expected. The product itself is solid.",
    createdAt: 1712000000000,
  },
];

const SIZE_GUIDE = [
  { size: "XS", chest: "86–91", waist: "71–76", length: "70" },
  { size: "S", chest: "91–96", waist: "76–81", length: "71" },
  { size: "M", chest: "96–101", waist: "81–86", length: "72" },
  { size: "L", chest: "101–106", waist: "86–91", length: "73" },
  { size: "XL", chest: "106–111", waist: "91–96", length: "74" },
  { size: "XXL", chest: "111–116", waist: "96–101", length: "75" },
];

const COLOR_MAP: Record<string, string> = {
  Black: "#1a1a1a",
  White: "#f5f5f5",
  Navy: "#1b2a4a",
  Charcoal: "#36454f",
  "Light Blue": "#add8e6",
  Indigo: "#4b0082",
  Grey: "#808080",
  "Grey Wash": "#9e9e9e",
  Olive: "#6b7045",
  Camel: "#c19a6b",
  Ecru: "#f0e6c8",
  Slate: "#708090",
};

// ── Collapsible section ────────────────────────────────────────────────────────────
function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-border">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="text-sm font-semibold uppercase tracking-widest text-foreground">
          {title}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} className="text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm text-muted-foreground leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Rating bar ───────────────────────────────────────────────────────────────────
function RatingBar({
  star,
  count,
  total,
}: {
  star: number;
  count: number;
  total: number;
}) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-4 text-right text-muted-foreground">{star}</span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: (5 - star) * 0.08 }}
        />
      </div>
      <span className="w-5 text-muted-foreground">{count}</span>
    </div>
  );
}

// ── Size guide modal ───────────────────────────────────────────────────────────────
function SizeGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="bg-card w-full max-w-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
        data-ocid="size_guide.dialog"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="font-semibold uppercase tracking-widest text-sm">
            Size Guide
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid="size_guide.close_button"
            aria-label="Close size guide"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-xs text-muted-foreground mb-4">
            All measurements in centimetres (cm).
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["Size", "Chest", "Waist", "Length"].map((h) => (
                  <th
                    key={h}
                    className="pb-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((row) => (
                <tr
                  key={row.size}
                  className="border-b border-border/50 last:border-0"
                >
                  <td className="py-2.5 font-semibold text-foreground">
                    {row.size}
                  </td>
                  <td className="py-2.5 text-muted-foreground">{row.chest}</td>
                  <td className="py-2.5 text-muted-foreground">{row.waist}</td>
                  <td className="py-2.5 text-muted-foreground">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Skeleton ───────────────────────────────────────────────────────────────────
function ProductDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex gap-2 mb-6">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-3">
          <Skeleton className="w-full aspect-[3/4]" />
          <div className="flex gap-2">
            {["a", "b", "c", "d"].map((k) => (
              <Skeleton key={k} className="w-20 aspect-[3/4]" />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-10 w-40" />
          <div className="flex gap-2">
            {["s", "m", "l", "xl", "xxl"].map((k) => (
              <Skeleton key={k} className="w-12 h-10" />
            ))}
          </div>
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const { data: product, isLoading } = useProduct(id);
  const { data: allProducts } = useProducts();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number } | null>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? null);
      setSelectedColor(product.colors[0] ?? null);
      setSelectedImage(0);
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product || !allProducts) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 5);
  }, [product, allProducts]);

  const reviews = useMemo(
    () =>
      MOCK_REVIEWS.map((r) => ({
        ...r,
        productId: product?.id ?? r.productId,
      })),
    [product],
  );

  const ratingDist = useMemo(() => {
    const dist: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const r of reviews) {
      const star = Math.round(r.rating);
      if (star >= 1 && star <= 5) dist[star] = (dist[star] ?? 0) + 1;
    }
    return dist;
  }, [reviews]);

  const stockStatus = useMemo(() => {
    if (!product) return null;
    if (product.stock <= 0)
      return {
        label: "Out of Stock",
        color: "text-destructive bg-destructive/10",
      };
    if (product.stock <= 5)
      return {
        label: `Low Stock — ${product.stock} left`,
        color: "text-orange-500 bg-orange-500/10",
      };
    return {
      label: "In Stock",
      color:
        "text-green-600 bg-green-600/10 dark:text-green-400 dark:bg-green-400/10",
    };
  }, [product]);

  function handleAddToCart() {
    if (!product) return;
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (!selectedColor) {
      toast.error("Please select a color");
      return;
    }
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0] ?? "",
      price: product.price,
      originalPrice: product.originalPrice,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    toast.success("Added to cart", {
      description: `${product.name} — ${selectedSize} / ${selectedColor}`,
    });
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  }

  if (isLoading) return <ProductDetailSkeleton />;
  if (!product)
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <p className="text-muted-foreground">Product not found.</p>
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
          <Button variant="outline">Browse Products</Button>
        </Link>
      </div>
    );

  const images =
    product.images.length > 0
      ? product.images
      : ["/assets/generated/hero-fashion.dim_1200x800.jpg"];

  return (
    <>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link
            to="/products"
            search={{
              category: product.category,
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
            className="hover:text-foreground transition-colors capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-foreground truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Image Gallery */}
          <div className="space-y-3" data-ocid="product_detail.gallery">
            <div
              ref={imgRef}
              className="relative overflow-hidden bg-card aspect-[3/4] cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomPos(null)}
              data-ocid="product_detail.main_image"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={images[selectedImage] ?? images[0]}
                  alt={`${product.name} view ${selectedImage + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={
                    zoomPos
                      ? {
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                          transform: "scale(1.6)",
                          transition: "transform 0.1s ease",
                        }
                      : {}
                  }
                  loading="eager"
                />
              </AnimatePresence>

              {!zoomPos && (
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-1 text-[10px] text-muted-foreground">
                  <ZoomIn size={11} /> Hover to zoom
                </div>
              )}

              {product.discount > 0 && (
                <Badge className="absolute top-3 left-3 rounded-none bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5">
                  -{product.discount}%
                </Badge>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-20 aspect-[3/4] overflow-hidden border-2 transition-smooth ${
                      selectedImage === i
                        ? "border-primary"
                        : "border-transparent hover:border-border"
                    }`}
                    data-ocid={`product_detail.thumb.${i + 1}`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[
                {
                  icon: Truck,
                  text: "Free Delivery",
                  sub: "Orders over ₹999",
                },
                {
                  icon: RotateCcw,
                  text: "Easy Returns",
                  sub: "Within 30 days",
                },
                { icon: Shield, text: "Secure Pay", sub: "100% protected" },
              ].map(({ icon: Icon, text, sub }) => (
                <div
                  key={text}
                  className="flex flex-col items-center text-center p-3 bg-muted/40 gap-1"
                >
                  <Icon size={16} className="text-primary" />
                  <span className="text-[11px] font-semibold text-foreground">
                    {text}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-5"
            data-ocid="product_detail.info_panel"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {product.brand}
              </p>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground leading-tight">
                {product.name}
              </h1>
              <StarRating
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="md"
              />
            </div>

            {/* Price */}
            <div className="py-3 border-t border-b border-border">
              <PriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                size="lg"
              />
              {product.discount > 0 && (
                <p className="text-xs text-muted-foreground mt-1">
                  You save {formatPrice(product.originalPrice - product.price)}
                </p>
              )}
            </div>

            {/* Stock */}
            {stockStatus && (
              <span
                className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-sm ${stockStatus.color}`}
              >
                {stockStatus.label}
              </span>
            )}

            {/* Color selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-widest">
                    Color
                  </p>
                  {selectedColor && (
                    <span className="text-xs text-muted-foreground">
                      {selectedColor}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      title={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-smooth ${
                        selectedColor === color
                          ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                          : "border-border hover:border-muted-foreground"
                      }`}
                      style={{ backgroundColor: COLOR_MAP[color] ?? "#888" }}
                      aria-label={color}
                      data-ocid={`product_detail.color.${color.toLowerCase().replace(/\s+/g, "-")}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-widest">
                    Size
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(true)}
                    className="text-xs text-primary hover:underline underline-offset-2"
                    data-ocid="product_detail.size_guide_button"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] px-3 py-2 text-xs font-semibold uppercase border transition-smooth ${
                        selectedSize === size
                          ? "bg-foreground text-background border-foreground"
                          : "bg-background text-foreground border-border hover:border-foreground"
                      }`}
                      data-ocid={`product_detail.size.${size.toLowerCase()}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest">
                Quantity
              </p>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-border hover:bg-muted transition-smooth"
                  aria-label="Decrease quantity"
                  data-ocid="product_detail.quantity_minus"
                >
                  <Minus size={14} />
                </button>
                <div
                  className="w-14 h-10 flex items-center justify-center border-t border-b border-border text-sm font-semibold"
                  data-ocid="product_detail.quantity_display"
                >
                  {quantity}
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center border border-border hover:bg-muted transition-smooth"
                  aria-label="Increase quantity"
                  data-ocid="product_detail.quantity_plus"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="flex-1 h-12 rounded-none bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm hover:bg-primary/90 transition-smooth"
                  data-ocid="product_detail.add_to_cart_button"
                >
                  <ShoppingBag size={16} className="mr-2" />
                  Add to Cart
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    setIsWishlisted((w) => !w);
                    toast(
                      isWishlisted
                        ? "Removed from wishlist"
                        : "Added to wishlist",
                    );
                  }}
                  className={`w-12 h-12 flex items-center justify-center border transition-smooth ${
                    isWishlisted
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary hover:bg-muted"
                  }`}
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  data-ocid="product_detail.wishlist_button"
                >
                  <Heart
                    size={18}
                    className={
                      isWishlisted
                        ? "fill-primary text-primary"
                        : "text-foreground"
                    }
                  />
                </button>
              </div>
              <Link to="/cart" onClick={handleAddToCart}>
                <Button
                  type="button"
                  disabled={product.stock <= 0}
                  className="w-full h-12 rounded-none bg-foreground text-background font-semibold uppercase tracking-wider text-sm hover:bg-foreground/90 transition-smooth"
                  data-ocid="product_detail.buy_now_button"
                >
                  Buy Now
                </Button>
              </Link>
            </div>

            {/* Collapsible sections */}
            <div className="space-y-0 border-t border-border">
              <CollapsibleSection title="Product Description" defaultOpen>
                <p className="whitespace-pre-line">{product.description}</p>
              </CollapsibleSection>

              <CollapsibleSection title="Fabric & Care">
                <div className="space-y-2">
                  <p>
                    <span className="font-medium text-foreground">
                      Fabric:{" "}
                    </span>
                    {product.fabric}
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Machine wash cold, gentle cycle</li>
                    <li>Do not bleach</li>
                    <li>Tumble dry low</li>
                    <li>Iron on low heat if required</li>
                    <li>Dry clean if needed</li>
                  </ul>
                </div>
              </CollapsibleSection>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <section
          className="mt-16 border-t border-border pt-10"
          data-ocid="product_detail.reviews_section"
        >
          <h2 className="text-xl font-display font-bold uppercase tracking-widest mb-8">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Aggregate stats */}
            <div className="md:col-span-1 space-y-4">
              <div className="flex items-end gap-3">
                <span className="text-5xl font-display font-bold text-foreground">
                  {product.rating.toFixed(1)}
                </span>
                <div className="pb-1 space-y-1">
                  <StarRating rating={product.rating} size="md" />
                  <p className="text-xs text-muted-foreground">
                    {product.reviewCount} reviews
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((star) => (
                  <RatingBar
                    key={star}
                    star={star}
                    count={ratingDist[star] ?? 0}
                    total={reviews.length}
                  />
                ))}
              </div>
            </div>

            {/* Review list */}
            <div className="md:col-span-2 space-y-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="border-b border-border pb-6 last:border-0"
                  data-ocid={`product_detail.review.${i + 1}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.userName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {review.comment}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section
            className="mt-8 border-t border-border pt-10"
            data-ocid="product_detail.related_section"
          >
            <h2 className="text-xl font-display font-bold uppercase tracking-widest mb-6">
              You May Also Like
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-1 px-1 snap-x snap-mandatory">
              {relatedProducts.map((p, i) => (
                <div
                  key={p.id}
                  className="flex-shrink-0 w-[220px] sm:w-[260px] snap-start"
                >
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <SizeGuideModal onClose={() => setShowSizeGuide(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
