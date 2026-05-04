import { c as createLucideIcon, i as useParams, r as reactExports, k as useCartStore, j as jsxRuntimeExports, L as Link, B as Button, A as AnimatePresence, m as motion, g as Badge, l as Shield, n as ShoppingBag, u as ue, h as Skeleton, X } from "./index-gcVN33Wl.js";
import { P as PriceDisplay, f as formatPrice } from "./PriceDisplay-DoRvR1ie.js";
import { b as useProduct, a as useProducts, S as StarRating, P as ProductCard } from "./useProducts-CnQoud2I.js";
import { C as ChevronRight } from "./chevron-right-BHpbqiOG.js";
import { T as Truck } from "./truck-C7pTbqgs.js";
import { M as Minus } from "./minus-OEraDv09.js";
import { P as Plus } from "./plus-VbYr2HAL.js";
import { H as Heart } from "./star-B812VOvE.js";
import { C as ChevronDown } from "./chevron-down-ho7dhTTP.js";
import "./backend-CGir20Gg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
const MOCK_REVIEWS = [
  {
    id: "r1",
    userId: "u1",
    userName: "Arjun Sharma",
    productId: "1",
    rating: 5,
    comment: "Absolutely love this piece. The fabric quality is exceptional and fits perfectly. Will definitely buy more from ManStyle.",
    createdAt: 1714e9
  },
  {
    id: "r2",
    userId: "u2",
    userName: "Rahul Mehta",
    productId: "1",
    rating: 4,
    comment: "Great quality, premium feel. Slightly runs large, so size down. The color is exactly as shown in the photos.",
    createdAt: 17135e8
  },
  {
    id: "r3",
    userId: "u3",
    userName: "Vikram Nair",
    productId: "1",
    rating: 5,
    comment: "Best purchase I've made this season. Packaging was premium, delivery was fast. Highly recommend.",
    createdAt: 1713e9
  },
  {
    id: "r4",
    userId: "u4",
    userName: "Dev Kapoor",
    productId: "1",
    rating: 4,
    comment: "Excellent craftsmanship. The stitching is clean and the fabric breathes well. Perfect for the price.",
    createdAt: 17125e8
  },
  {
    id: "r5",
    userId: "u5",
    userName: "Siddharth Roy",
    productId: "1",
    rating: 3,
    comment: "Good quality but delivery took longer than expected. The product itself is solid.",
    createdAt: 1712e9
  }
];
const SIZE_GUIDE = [
  { size: "XS", chest: "86–91", waist: "71–76", length: "70" },
  { size: "S", chest: "91–96", waist: "76–81", length: "71" },
  { size: "M", chest: "96–101", waist: "81–86", length: "72" },
  { size: "L", chest: "101–106", waist: "86–91", length: "73" },
  { size: "XL", chest: "106–111", waist: "91–96", length: "74" },
  { size: "XXL", chest: "111–116", waist: "96–101", length: "75" }
];
const COLOR_MAP = {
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
  Slate: "#708090"
};
function CollapsibleSection({
  title,
  children,
  defaultOpen = false
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((o) => !o),
        className: "w-full flex items-center justify-between py-4 text-left",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold uppercase tracking-widest text-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              animate: { rotate: open ? 180 : 0 },
              transition: { duration: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, className: "text-muted-foreground" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-4 text-sm text-muted-foreground leading-relaxed", children })
      }
    ) })
  ] });
}
function RatingBar({
  star,
  count,
  total
}) {
  const pct = total > 0 ? Math.round(count / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 text-right text-muted-foreground", children: star }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: "h-full bg-primary rounded-full",
        initial: { width: 0 },
        whileInView: { width: `${pct}%` },
        viewport: { once: true },
        transition: { duration: 0.6, delay: (5 - star) * 0.08 }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-muted-foreground", children: count })
  ] });
}
function SizeGuideModal({ onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm p-4",
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { y: 60, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: 60, opacity: 0 },
          transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          className: "bg-card w-full max-w-md shadow-xl",
          onClick: (e) => e.stopPropagation(),
          "data-ocid": "size_guide.dialog",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-6 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold uppercase tracking-widest text-sm", children: "Size Guide" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "text-muted-foreground hover:text-foreground transition-smooth",
                  "data-ocid": "size_guide.close_button",
                  "aria-label": "Close size guide",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "All measurements in centimetres (cm)." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: ["Size", "Chest", "Waist", "Length"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "pb-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground",
                    children: h
                  },
                  h
                )) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SIZE_GUIDE.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border/50 last:border-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 font-semibold text-foreground", children: row.size }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-muted-foreground", children: row.chest }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-muted-foreground", children: row.waist }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-muted-foreground", children: row.length })
                    ]
                  },
                  row.size
                )) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function ProductDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-7xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[3/4]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 aspect-[3/4]" }, k)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["s", "m", "l", "xl", "xxl"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-10" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
      ] })
    ] })
  ] });
}
function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const { data: product, isLoading } = useProduct(id);
  const { data: allProducts } = useProducts();
  const [selectedImage, setSelectedImage] = reactExports.useState(0);
  const [selectedSize, setSelectedSize] = reactExports.useState(null);
  const [selectedColor, setSelectedColor] = reactExports.useState(null);
  const [quantity, setQuantity] = reactExports.useState(1);
  const [isWishlisted, setIsWishlisted] = reactExports.useState(false);
  const [showSizeGuide, setShowSizeGuide] = reactExports.useState(false);
  const [zoomPos, setZoomPos] = reactExports.useState(null);
  const imgRef = reactExports.useRef(null);
  const addItem = useCartStore((s) => s.addItem);
  reactExports.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] ?? null);
      setSelectedColor(product.colors[0] ?? null);
      setSelectedImage(0);
    }
  }, [product]);
  const relatedProducts = reactExports.useMemo(() => {
    if (!product || !allProducts) return [];
    return allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5);
  }, [product, allProducts]);
  const reviews = reactExports.useMemo(
    () => MOCK_REVIEWS.map((r) => ({
      ...r,
      productId: (product == null ? void 0 : product.id) ?? r.productId
    })),
    [product]
  );
  const ratingDist = reactExports.useMemo(() => {
    const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const r of reviews) {
      const star = Math.round(r.rating);
      if (star >= 1 && star <= 5) dist[star] = (dist[star] ?? 0) + 1;
    }
    return dist;
  }, [reviews]);
  const stockStatus = reactExports.useMemo(() => {
    if (!product) return null;
    if (product.stock <= 0)
      return {
        label: "Out of Stock",
        color: "text-destructive bg-destructive/10"
      };
    if (product.stock <= 5)
      return {
        label: `Low Stock — ${product.stock} left`,
        color: "text-orange-500 bg-orange-500/10"
      };
    return {
      label: "In Stock",
      color: "text-green-600 bg-green-600/10 dark:text-green-400 dark:bg-green-400/10"
    };
  }, [product]);
  function handleAddToCart() {
    if (!product) return;
    if (!selectedSize) {
      ue.error("Please select a size");
      return;
    }
    if (!selectedColor) {
      ue.error("Please select a color");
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
      quantity
    });
    ue.success("Added to cart", {
      description: `${product.name} — ${selectedSize} / ${selectedColor}`
    });
  }
  function handleMouseMove(e) {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 100;
    const y = (e.clientY - rect.top) / rect.height * 100;
    setZoomPos({ x, y });
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ProductDetailSkeleton, {});
  if (!product)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[50vh] gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Product not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          search: {
            category: void 0,
            q: void 0,
            sortBy: void 0,
            priceMin: void 0,
            priceMax: void 0,
            sizes: void 0,
            colors: void 0,
            brand: void 0,
            minRating: void 0,
            inStockOnly: void 0
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", children: "Browse Products" })
        }
      )
    ] });
  const images = product.images.length > 0 ? product.images : ["/assets/generated/hero-fashion.dim_1200x800.jpg"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-6",
          "aria-label": "Breadcrumb",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                search: {
                  category: product.category,
                  q: void 0,
                  sortBy: void 0,
                  priceMin: void 0,
                  priceMax: void 0,
                  sizes: void 0,
                  colors: void 0,
                  brand: void 0,
                  minRating: void 0,
                  inStockOnly: void 0
                },
                className: "hover:text-foreground transition-colors capitalize",
                children: product.category
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[200px]", children: product.name })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "product_detail.gallery", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: imgRef,
              className: "relative overflow-hidden bg-card aspect-[3/4] cursor-zoom-in",
              onMouseMove: handleMouseMove,
              onMouseLeave: () => setZoomPos(null),
              "data-ocid": "product_detail.main_image",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.img,
                  {
                    src: images[selectedImage] ?? images[0],
                    alt: `${product.name} view ${selectedImage + 1}`,
                    className: "w-full h-full object-cover",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.25 },
                    style: zoomPos ? {
                      transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      transform: "scale(1.6)",
                      transition: "transform 0.1s ease"
                    } : {},
                    loading: "eager"
                  },
                  selectedImage
                ) }),
                !zoomPos && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 right-3 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-2 py-1 text-[10px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { size: 11 }),
                  " Hover to zoom"
                ] }),
                product.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-3 left-3 rounded-none bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5", children: [
                  "-",
                  product.discount,
                  "%"
                ] })
              ]
            }
          ),
          images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSelectedImage(i),
              className: `flex-shrink-0 w-20 aspect-[3/4] overflow-hidden border-2 transition-smooth ${selectedImage === i ? "border-primary" : "border-transparent hover:border-border"}`,
              "data-ocid": `product_detail.thumb.${i + 1}`,
              "aria-label": `View image ${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: img,
                  alt: `${product.name} ${i + 1}`,
                  className: "w-full h-full object-cover",
                  loading: "lazy"
                }
              )
            },
            img
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 pt-2", children: [
            {
              icon: Truck,
              text: "Free Delivery",
              sub: "Orders over ₹999"
            },
            {
              icon: RotateCcw,
              text: "Easy Returns",
              sub: "Within 30 days"
            },
            { icon: Shield, text: "Secure Pay", sub: "100% protected" }
          ].map(({ icon: Icon, text, sub }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center text-center p-3 bg-muted/40 gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-foreground", children: text }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: sub })
              ]
            },
            text
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4, delay: 0.1 },
            className: "space-y-5",
            "data-ocid": "product_detail.info_panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground", children: product.brand }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl sm:text-3xl font-display font-bold text-foreground leading-tight", children: product.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StarRating,
                  {
                    rating: product.rating,
                    reviewCount: product.reviewCount,
                    size: "md"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 border-t border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PriceDisplay,
                  {
                    price: product.price,
                    originalPrice: product.originalPrice,
                    discount: product.discount,
                    size: "lg"
                  }
                ),
                product.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                  "You save ",
                  formatPrice(product.originalPrice - product.price)
                ] })
              ] }),
              stockStatus && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-sm ${stockStatus.color}`,
                  children: stockStatus.label
                }
              ),
              product.colors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest", children: "Color" }),
                  selectedColor && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: selectedColor })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap", children: product.colors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    title: color,
                    onClick: () => setSelectedColor(color),
                    className: `w-7 h-7 rounded-full border-2 transition-smooth ${selectedColor === color ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background" : "border-border hover:border-muted-foreground"}`,
                    style: { backgroundColor: COLOR_MAP[color] ?? "#888" },
                    "aria-label": color,
                    "data-ocid": `product_detail.color.${color.toLowerCase().replace(/\s+/g, "-")}`
                  },
                  color
                )) })
              ] }),
              product.sizes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest", children: "Size" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowSizeGuide(true),
                      className: "text-xs text-primary hover:underline underline-offset-2",
                      "data-ocid": "product_detail.size_guide_button",
                      children: "Size Guide"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSize(size),
                    className: `min-w-[3rem] px-3 py-2 text-xs font-semibold uppercase border transition-smooth ${selectedSize === size ? "bg-foreground text-background border-foreground" : "bg-background text-foreground border-border hover:border-foreground"}`,
                    "data-ocid": `product_detail.size.${size.toLowerCase()}`,
                    children: size
                  },
                  size
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest", children: "Quantity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => Math.max(1, q - 1)),
                      className: "w-10 h-10 flex items-center justify-center border border-border hover:bg-muted transition-smooth",
                      "aria-label": "Decrease quantity",
                      "data-ocid": "product_detail.quantity_minus",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-10 flex items-center justify-center border-t border-b border-border text-sm font-semibold",
                      "data-ocid": "product_detail.quantity_display",
                      children: quantity
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setQuantity((q) => q + 1),
                      className: "w-10 h-10 flex items-center justify-center border border-border hover:bg-muted transition-smooth",
                      "aria-label": "Increase quantity",
                      "data-ocid": "product_detail.quantity_plus",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      onClick: handleAddToCart,
                      disabled: product.stock <= 0,
                      className: "flex-1 h-12 rounded-none bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm hover:bg-primary/90 transition-smooth",
                      "data-ocid": "product_detail.add_to_cart_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 16, className: "mr-2" }),
                        "Add to Cart"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setIsWishlisted((w) => !w);
                        ue(
                          isWishlisted ? "Removed from wishlist" : "Added to wishlist"
                        );
                      },
                      className: `w-12 h-12 flex items-center justify-center border transition-smooth ${isWishlisted ? "border-primary bg-primary/10" : "border-border hover:border-primary hover:bg-muted"}`,
                      "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
                      "data-ocid": "product_detail.wishlist_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Heart,
                        {
                          size: 18,
                          className: isWishlisted ? "fill-primary text-primary" : "text-foreground"
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", onClick: handleAddToCart, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    disabled: product.stock <= 0,
                    className: "w-full h-12 rounded-none bg-foreground text-background font-semibold uppercase tracking-wider text-sm hover:bg-foreground/90 transition-smooth",
                    "data-ocid": "product_detail.buy_now_button",
                    children: "Buy Now"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleSection, { title: "Product Description", defaultOpen: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-line", children: product.description }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleSection, { title: "Fabric & Care", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
                      "Fabric:",
                      " "
                    ] }),
                    product.fabric
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "list-disc pl-4 space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Machine wash cold, gentle cycle" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Do not bleach" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Tumble dry low" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Iron on low heat if required" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Dry clean if needed" })
                  ] })
                ] }) })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "mt-16 border-t border-border pt-10",
          "data-ocid": "product_detail.reviews_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold uppercase tracking-widest mb-8", children: "Customer Reviews" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-10 mb-10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-1 space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl font-display font-bold text-foreground", children: product.rating.toFixed(1) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-1 space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating, size: "md" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      product.reviewCount,
                      " reviews"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [5, 4, 3, 2, 1].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RatingBar,
                  {
                    star,
                    count: ratingDist[star] ?? 0,
                    total: reviews.length
                  },
                  star
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2 space-y-6", children: reviews.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.35, delay: i * 0.07 },
                  className: "border-b border-border pb-6 last:border-0",
                  "data-ocid": `product_detail.review.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: review.userName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(review.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: review.rating, size: "sm" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: review.comment })
                  ]
                },
                review.id
              )) })
            ] })
          ]
        }
      ),
      relatedProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "mt-8 border-t border-border pt-10",
          "data-ocid": "product_detail.related_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold uppercase tracking-widest mb-6", children: "You May Also Like" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 overflow-x-auto pb-4 -mx-1 px-1 snap-x snap-mandatory", children: relatedProducts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-shrink-0 w-[220px] sm:w-[260px] snap-start",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p, index: i })
              },
              p.id
            )) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSizeGuide && /* @__PURE__ */ jsxRuntimeExports.jsx(SizeGuideModal, { onClose: () => setShowSizeGuide(false) }) })
  ] });
}
export {
  ProductDetailPage as default
};
