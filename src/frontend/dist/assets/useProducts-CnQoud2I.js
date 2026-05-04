import { j as jsxRuntimeExports, r as reactExports, k as useCartStore, m as motion, L as Link, g as Badge, B as Button, n as ShoppingBag, u as ue } from "./index-gcVN33Wl.js";
import { P as PriceDisplay } from "./PriceDisplay-DoRvR1ie.js";
import { S as Star, H as Heart } from "./star-B812VOvE.js";
import { u as useQuery, a as useActor, c as createActor } from "./backend-CGir20Gg.js";
function StarRating({
  rating,
  reviewCount,
  size = "sm"
}) {
  const starSize = size === "sm" ? 12 : 16;
  const textClass = size === "sm" ? "text-xs" : "text-sm";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Star,
      {
        size: starSize,
        className: star <= Math.round(rating) ? "fill-primary text-primary" : "fill-muted text-muted-foreground"
      },
      star
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `${textClass} text-muted-foreground`, children: [
      rating.toFixed(1),
      reviewCount !== void 0 && ` (${reviewCount})`
    ] })
  ] });
}
function ProductCard({ product, index = 0 }) {
  const [isWishlisted, setIsWishlisted] = reactExports.useState(false);
  const [isHovered, setIsHovered] = reactExports.useState(false);
  const addItem = useCartStore((s) => s.addItem);
  function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0] ?? "",
      price: product.price,
      originalPrice: product.originalPrice,
      size: product.sizes[0] ?? "M",
      color: product.colors[0] ?? "Black",
      quantity: 1
    });
    ue.success("Added to cart", {
      description: product.name
    });
  }
  function handleWishlist(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted((w) => !w);
    ue(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay: index * 0.06 },
      onHoverStart: () => setIsHovered(true),
      onHoverEnd: () => setIsHovered(false),
      className: "group",
      "data-ocid": `product.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: { id: product.id }, className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden bg-card aspect-[3/4]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.img,
            {
              src: product.images[0],
              alt: product.name,
              className: "w-full h-full object-cover",
              animate: { scale: isHovered ? 1.06 : 1 },
              transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
              loading: "lazy"
            }
          ),
          product.discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-2 left-2 rounded-none bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5", children: [
            "-",
            product.discount,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleWishlist,
              className: "absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-smooth hover:bg-background",
              "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
              "data-ocid": `product.wishlist_toggle.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Heart,
                {
                  size: 15,
                  className: isWishlisted ? "fill-primary text-primary" : "text-foreground"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute bottom-0 left-0 right-0",
              initial: { opacity: 0, y: 10 },
              animate: { opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 },
              transition: { duration: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleAddToCart,
                  className: "w-full rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-semibold uppercase tracking-wider py-3 h-auto transition-smooth",
                  "data-ocid": `product.add_button.${index + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 13, className: "mr-1.5" }),
                    "Add to Bag"
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 pb-1 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground uppercase tracking-widest", children: product.brand }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-foreground leading-snug line-clamp-2", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StarRating,
            {
              rating: product.rating,
              reviewCount: product.reviewCount
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PriceDisplay,
            {
              price: product.price,
              originalPrice: product.originalPrice,
              discount: product.discount,
              size: "sm"
            }
          )
        ] })
      ] })
    }
  );
}
const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Merino Wool Crew Neck Sweater",
    price: 349900,
    originalPrice: 499900,
    discount: 30,
    category: "hoodies",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy", "Charcoal"],
    stock: 45,
    brand: "ManStyle",
    fabric: "100% Merino Wool",
    isActive: true,
    salesCount: 320,
    rating: 4.6,
    reviewCount: 128,
    description: "Premium merino wool crew neck sweater. Exceptionally soft and temperature-regulating."
  },
  {
    id: "2",
    name: "Slim Fit Oxford Shirt",
    price: 249900,
    originalPrice: 299900,
    discount: 17,
    category: "shirts",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Light Blue", "Black"],
    stock: 80,
    brand: "ManStyle",
    fabric: "100% Cotton Oxford",
    isActive: true,
    salesCount: 512,
    rating: 4.8,
    reviewCount: 214,
    description: "Classic slim-fit Oxford shirt for the modern man. Versatile for office and casual settings."
  },
  {
    id: "3",
    name: "Tailored Slim Jeans",
    price: 399900,
    originalPrice: 549900,
    discount: 27,
    category: "jeans",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Indigo", "Black", "Grey Wash"],
    stock: 60,
    brand: "ManStyle",
    fabric: "98% Cotton, 2% Elastane",
    isActive: true,
    salesCount: 445,
    rating: 4.7,
    reviewCount: 189,
    description: "Precision-cut slim jeans with a hint of stretch. Modern silhouette for all-day comfort."
  },
  {
    id: "4",
    name: "Essential Graphic Tee",
    price: 129900,
    originalPrice: 149900,
    discount: 13,
    category: "tshirts",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Olive"],
    stock: 120,
    brand: "ManStyle",
    fabric: "180 GSM Pima Cotton",
    isActive: true,
    salesCount: 890,
    rating: 4.5,
    reviewCount: 356,
    description: "Premium Pima cotton tee with a signature minimal graphic. Everyday essential."
  },
  {
    id: "5",
    name: "Structured Blazer",
    price: 799900,
    originalPrice: 999900,
    discount: 20,
    category: "jackets",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["36", "38", "40", "42", "44"],
    colors: ["Black", "Navy", "Camel"],
    stock: 25,
    brand: "ManStyle",
    fabric: "Wool Blend",
    isActive: true,
    salesCount: 210,
    rating: 4.9,
    reviewCount: 97,
    description: "Sharp, structured blazer with a modern cut. Elevated dressing made effortless."
  },
  {
    id: "6",
    name: "Linen Drawstring Trousers",
    price: 279900,
    originalPrice: 349900,
    discount: 20,
    category: "trousers",
    images: ["/assets/generated/hero-fashion.dim_1200x800.jpg"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Ecru", "Slate", "Black"],
    stock: 55,
    brand: "ManStyle",
    fabric: "100% Linen",
    isActive: true,
    salesCount: 340,
    rating: 4.6,
    reviewCount: 143,
    description: "Relaxed linen trousers with elasticated drawstring waist. Summer-ready comfort."
  }
];
function useProducts(filters) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_PRODUCTS;
      return MOCK_PRODUCTS;
    },
    enabled: true,
    staleTime: 6e4
  });
}
function useProduct(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      if (!actor || isFetching)
        return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
      return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
    },
    enabled: !!id,
    staleTime: 6e4
  });
}
function useTrendingProducts() {
  return useQuery({
    queryKey: ["products", "trending"],
    queryFn: async () => [...MOCK_PRODUCTS].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4),
    staleTime: 6e4
  });
}
export {
  ProductCard as P,
  StarRating as S,
  useProducts as a,
  useProduct as b,
  useTrendingProducts as u
};
