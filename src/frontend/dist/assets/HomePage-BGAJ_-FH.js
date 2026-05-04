import { c as createLucideIcon, j as jsxRuntimeExports, m as motion, L as Link, r as reactExports, A as AnimatePresence, B as Button, I as Input, X, u as ue } from "./index-gcVN33Wl.js";
import { u as useTrendingProducts, a as useProducts, P as ProductCard } from "./useProducts-CnQoud2I.js";
import { S as SkeletonCard } from "./SkeletonCard-CJRpsxBY.js";
import { D as Dialog, a as DialogContent, b as DialogTitle } from "./dialog-DQde8gGr.js";
import { C as ChevronRight } from "./chevron-right-BHpbqiOG.js";
import { S as Star } from "./star-B812VOvE.js";
import "./PriceDisplay-DoRvR1ie.js";
import "./backend-CGir20Gg.js";
import "./index-DswauiyG.js";
import "./index-bwuM7cQl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
function CategoryCard({ category, index = 0 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      whileInView: { opacity: 1, scale: 1 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07 },
      "data-ocid": `category.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/products",
          search: {
            category: category.slug,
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
          className: "group relative block overflow-hidden aspect-square bg-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: category.imageUrl,
                alt: category.name,
                className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/40 group-hover:bg-foreground/55 transition-smooth" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-end p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-[0.2em] font-semibold mb-0.5", children: "Shop" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-background font-display font-bold text-lg leading-tight", children: category.name })
            ] }) })
          ]
        }
      )
    }
  );
}
const HERO_SLIDES = [
  {
    id: "slide-1",
    label: "New Season",
    title: "New Season\nArrivals",
    subtitle: "Redefine your wardrobe with precision tailoring and premium fabrics.",
    cta: "Shop Now",
    gradient: "from-[oklch(0.09_0_0)] via-[oklch(0.13_0.01_60)] to-[oklch(0.08_0_0)]"
  },
  {
    id: "slide-2",
    label: "Premium Collection",
    title: "Premium\nMenswear",
    subtitle: "Curated essentials for the modern man — crafted to perfection.",
    cta: "Explore Collection",
    gradient: "from-[oklch(0.08_0_0)] via-[oklch(0.12_0.02_200)] to-[oklch(0.07_0_0)]"
  },
  {
    id: "slide-3",
    label: "Exclusive Styles",
    title: "Timeless\nElegance",
    subtitle: "Where classic craftsmanship meets contemporary design sensibility.",
    cta: "Discover More",
    gradient: "from-[oklch(0.10_0.03_70)] via-[oklch(0.09_0_0)] to-[oklch(0.08_0_0)]"
  },
  {
    id: "slide-4",
    label: "Summer Edit",
    title: "Summer\nEdit 2026",
    subtitle: "Light fabrics, bold statements. Effortless style for every occasion.",
    cta: "View Edit",
    gradient: "from-[oklch(0.09_0_0)] via-[oklch(0.11_0.01_30)] to-[oklch(0.08_0_0)]"
  }
];
const FEATURED_CATEGORIES = [
  {
    id: "cat-1",
    name: "T-Shirts",
    slug: "tshirts",
    imageUrl: "/assets/generated/cat-tshirts.dim_600x400.jpg",
    displayOrder: 1
  },
  {
    id: "cat-2",
    name: "Shirts",
    slug: "shirts",
    imageUrl: "/assets/generated/cat-shirts.dim_600x400.jpg",
    displayOrder: 2
  },
  {
    id: "cat-3",
    name: "Jeans",
    slug: "jeans",
    imageUrl: "/assets/generated/cat-jeans.dim_600x400.jpg",
    displayOrder: 3
  },
  {
    id: "cat-4",
    name: "Jackets",
    slug: "jackets",
    imageUrl: "/assets/generated/cat-jackets.dim_600x400.jpg",
    displayOrder: 4
  }
];
const TESTIMONIALS = [
  {
    id: "t1",
    name: "Arjun Mehta",
    city: "Mumbai",
    quote: "Absolutely love the quality. The merino sweater is my go-to for winter. Premium feel at a great price.",
    rating: 5
  },
  {
    id: "t2",
    name: "Rohan Singh",
    city: "Delhi",
    quote: "Best online menswear store I've found. Fast delivery, perfect sizing, and the packaging is gorgeous.",
    rating: 5
  },
  {
    id: "t3",
    name: "Vikram Nair",
    city: "Bangalore",
    quote: "The slim-fit jeans are exactly what I was looking for. Tailored look, incredible comfort all day long.",
    rating: 5
  },
  {
    id: "t4",
    name: "Karan Verma",
    city: "Pune",
    quote: "ManStyle has completely replaced my go-to brands. The blazer I ordered fits like it was custom made.",
    rating: 5
  },
  {
    id: "t5",
    name: "Dev Sharma",
    city: "Hyderabad",
    quote: "Stunning craftsmanship. Ordered 4 shirts and every single one was flawless. Will keep coming back.",
    rating: 5
  }
];
function SectionHeading({ label, title }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-3 mb-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-[0.3em] font-semibold", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-px bg-primary mx-auto" })
  ] });
}
function ProductGridSection({
  label,
  title,
  products,
  isLoading,
  ocidPrefix
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.5 },
      className: "py-16 md:py-20",
      "data-ocid": `${ocidPrefix}.section`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { label, title }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: [
          "sk-a",
          "sk-b",
          "sk-c",
          "sk-d",
          "sk-e",
          "sk-f",
          "sk-g",
          "sk-h"
        ].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: products.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product: p, index: i }, p.id)) })
      ] })
    }
  );
}
function HeroSection() {
  const [active, setActive] = reactExports.useState(0);
  const timerRef = reactExports.useRef(null);
  const startTimer = reactExports.useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5e3);
  }, []);
  reactExports.useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);
  function go(dir) {
    if (timerRef.current) clearInterval(timerRef.current);
    setActive((prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
    startTimer();
  }
  const slide = HERO_SLIDES[active];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "relative w-full h-[90vh] min-h-[540px] overflow-hidden",
      "data-ocid": "hero.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: `absolute inset-0 bg-gradient-to-br ${slide.gradient}`,
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.9, ease: "easeInOut" }
          },
          slide.id
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-[20%] w-px h-full bg-primary/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-[35%] w-px h-full bg-white/5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[30%] left-0 w-full h-px bg-primary/5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute top-[15%] right-[10%] w-32 h-32 border border-primary/20",
              animate: { rotate: 360 },
              transition: {
                duration: 40,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute bottom-[20%] left-[8%] w-20 h-20 border border-white/10",
              animate: { rotate: -360 },
              transition: {
                duration: 30,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 flex items-center h-full container mx-auto px-6 md:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -20 },
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary text-xs uppercase tracking-[0.35em] font-semibold mb-4", children: slide.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight whitespace-pre-line mb-6", children: slide.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-base md:text-lg mb-10 max-w-md leading-relaxed", children: slide.subtitle }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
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
                    "data-ocid": "hero.primary_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-xs font-bold uppercase tracking-[0.2em] transition-smooth", children: slide.cta })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products",
                    search: {
                      category: void 0,
                      q: void 0,
                      sortBy: "newest",
                      priceMin: void 0,
                      priceMax: void 0,
                      sizes: void 0,
                      colors: void 0,
                      brand: void 0,
                      minRating: void 0,
                      inStockOnly: void 0
                    },
                    "data-ocid": "hero.secondary_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "ghost",
                        className: "rounded-none text-white/70 hover:text-white border border-white/20 hover:border-white/50 px-8 py-6 text-xs font-bold uppercase tracking-[0.2em] transition-smooth",
                        children: "New Arrivals"
                      }
                    )
                  }
                )
              ] })
            ]
          },
          slide.id
        ) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => go(-1),
            className: "absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary/60 text-white/60 hover:text-primary transition-smooth",
            "aria-label": "Previous slide",
            "data-ocid": "hero.prev_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 20 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => go(1),
            className: "absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary/60 text-white/60 hover:text-primary transition-smooth",
            "aria-label": "Next slide",
            "data-ocid": "hero.next_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 20 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2",
            "data-ocid": "hero.indicators",
            children: HERO_SLIDES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (timerRef.current) clearInterval(timerRef.current);
                  setActive(i);
                  startTimer();
                },
                className: `transition-smooth ${i === active ? "w-8 h-1 bg-primary" : "w-2 h-1 bg-white/30 hover:bg-white/60"}`,
                "aria-label": `Go to slide ${i + 1}`
              },
              s.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2 text-white/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-[0.3em] rotate-90 translate-x-4", children: "Scroll" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "w-px h-12 bg-white/20",
              animate: { scaleY: [0, 1, 0] },
              transition: {
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              },
              style: { transformOrigin: "top" }
            }
          )
        ] })
      ]
    }
  );
}
function CategoriesSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.5 },
      className: "py-16 md:py-20 bg-muted/30",
      "data-ocid": "categories.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { label: "Shop by Category", title: "Featured Collections" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4", children: FEATURED_CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 md:h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryCard, { category: cat, index: i }) }, cat.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
            "data-ocid": "categories.view_all_link",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "rounded-none border-foreground/40 hover:border-primary hover:text-primary text-xs uppercase tracking-[0.2em] font-semibold px-10 py-5 transition-smooth",
                children: "View All Categories"
              }
            )
          }
        ) })
      ] })
    }
  );
}
function TestimonialsSection() {
  const [active, setActive] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(
      () => setActive((p) => (p + 1) % TESTIMONIALS.length),
      4500
    );
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[active];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.5 },
      className: "py-16 md:py-24 bg-foreground",
      "data-ocid": "testimonials.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-3", children: "What They Say" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-background tracking-tight", children: "Customer Stories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-px bg-primary mx-auto mt-4" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -16 },
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              className: "space-y-5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1", children: Array.from({ length: t.rating }, (_, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    size: 16,
                    className: "fill-primary text-primary"
                  },
                  `star-${t.id}-${idx}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-background/80 text-lg md:text-xl leading-relaxed italic", children: [
                  "“",
                  t.quote,
                  "”"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-background text-base", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-background/40 text-xs uppercase tracking-widest mt-1", children: t.city })
                ] })
              ]
            },
            t.id
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex justify-center gap-2 mt-10",
              "data-ocid": "testimonials.indicators",
              children: TESTIMONIALS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActive(i),
                  className: `transition-smooth ${i === active ? "w-6 h-1 bg-primary" : "w-2 h-1 bg-background/20 hover:bg-background/50"}`,
                  "aria-label": `Testimonial ${i + 1}`
                },
                item.id
              ))
            }
          )
        ] })
      ] })
    }
  );
}
function NewsletterSection() {
  const [email, setEmail] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    ue.success("You're subscribed!", {
      description: "Expect exclusive offers and early access drops."
    });
    setEmail("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.section,
    {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true, margin: "-60px" },
      transition: { duration: 0.5 },
      className: "py-16 md:py-24 bg-muted/20",
      "data-ocid": "newsletter.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8 text-center max-w-xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 mx-auto mb-6 flex items-center justify-center border border-primary/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 20, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-3", children: "Stay in the Loop" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4", children: "Exclusive Access" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Join our inner circle for early access to new collections, private sales, and style inspiration." }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "py-4 text-primary font-medium tracking-wide",
            "data-ocid": "newsletter.success_state",
            children: "✓ You're on the list. Watch your inbox."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex gap-0 max-w-sm mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "email",
              placeholder: "your@email.com",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              className: "rounded-none border-border flex-1 text-sm",
              "data-ocid": "newsletter.input",
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-6 text-xs font-bold uppercase tracking-[0.15em] transition-smooth",
              "data-ocid": "newsletter.submit_button",
              children: "Subscribe"
            }
          )
        ] })
      ] })
    }
  );
}
function DiscountPopup() {
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const seen = localStorage.getItem("ms_first_popup");
    if (seen) return;
    const id = setTimeout(() => setOpen(true), 3e3);
    return () => clearTimeout(id);
  }, []);
  function handleClose() {
    setOpen(false);
    localStorage.setItem("ms_first_popup", "1");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) handleClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        DialogContent,
        {
          className: "max-w-sm p-0 border-0 rounded-none overflow-hidden",
          "data-ocid": "discount.dialog",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "sr-only", children: "Welcome Offer — 10% off your first order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-foreground px-8 pt-10 pb-8 text-center relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleClose,
                  className: "absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-background/50 hover:text-background transition-smooth",
                  "aria-label": "Close",
                  "data-ocid": "discount.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-2", children: "Welcome Offer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl font-bold text-background mb-1", children: "10% OFF" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-background/60 text-sm", children: "Your first order" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card px-8 py-8 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-5", children: "Use this code at checkout and enjoy premium style at a better price." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border border-dashed border-primary/50 py-4 px-6 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-primary tracking-[0.25em]", children: "FIRST10" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold uppercase tracking-[0.2em] py-5 transition-smooth",
                  onClick: handleClose,
                  "data-ocid": "discount.confirm_button",
                  children: "Shop Now & Save"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "mt-4 text-xs text-muted-foreground hover:text-foreground transition-smooth",
                  onClick: handleClose,
                  "data-ocid": "discount.cancel_button",
                  children: "No thanks, I'll pay full price"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function WhatsAppFAB() {
  const phoneNumber = "919999999999";
  const message = encodeURIComponent(
    "Hi! I found you on ManStyle and I have a question about your products."
  );
  const href = `https://wa.me/${phoneNumber}?text=${message}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.a,
    {
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "fixed bottom-6 right-6 z-50 flex items-center justify-center shadow-lg",
      style: { width: 52, height: 52, backgroundColor: "#25D366" },
      whileHover: { scale: 1.1 },
      whileTap: { scale: 0.95 },
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 2, duration: 0.4 },
      "aria-label": "Chat on WhatsApp",
      "data-ocid": "whatsapp.button",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 24, fill: "white", className: "text-white" })
    }
  );
}
const HIGHLIGHTS = [
  { id: "h1", icon: "✦", text: "Free Shipping over ₹999" },
  { id: "h2", icon: "✦", text: "Easy 30-Day Returns" },
  { id: "h3", icon: "✦", text: "Premium Quality Guarantee" },
  { id: "h4", icon: "✦", text: "Exclusive Members-Only Deals" }
];
function StyleHighlightsBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-primary py-3 overflow-hidden",
      "data-ocid": "highlights.banner",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-12 whitespace-nowrap",
          style: { animation: "marquee 20s linear infinite" },
          children: [...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-3 flex-shrink-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/60 text-[8px]", children: h.icon }),
                h.text
              ]
            },
            i < HIGHLIGHTS.length ? `${h.id}-a` : `${h.id}-b`
          ))
        }
      )
    }
  );
}
function HomePage() {
  const { data: trendingProducts, isLoading: trendingLoading } = useTrendingProducts();
  const { data: allProducts, isLoading: allLoading } = useProducts();
  const newArrivals = allProducts ? [...allProducts].slice(0, 8) : [];
  const bestSellers = allProducts ? [...allProducts].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8) : [];
  const trending = (trendingProducts == null ? void 0 : trendingProducts.slice(0, 8)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StyleHighlightsBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CategoriesSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductGridSection,
      {
        label: "Trending Now",
        title: "Most Wanted",
        products: trending,
        isLoading: trendingLoading,
        ocidPrefix: "trending"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductGridSection,
      {
        label: "Just In",
        title: "New Arrivals",
        products: newArrivals,
        isLoading: allLoading,
        ocidPrefix: "new_arrivals"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductGridSection,
      {
        label: "Top Picks",
        title: "Best Sellers",
        products: bestSellers,
        isLoading: allLoading,
        ocidPrefix: "best_sellers"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewsletterSection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountPopup, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppFAB, {})
  ] });
}
export {
  HomePage as default
};
