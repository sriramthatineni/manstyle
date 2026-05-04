import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useProducts, useTrendingProducts } from "@/hooks/useProducts";
import type { Category, Product } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Hero Slides ────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  {
    id: "slide-1",
    label: "New Season",
    title: "New Season\nArrivals",
    subtitle:
      "Redefine your wardrobe with precision tailoring and premium fabrics.",
    cta: "Shop Now",
    gradient:
      "from-[oklch(0.09_0_0)] via-[oklch(0.13_0.01_60)] to-[oklch(0.08_0_0)]",
  },
  {
    id: "slide-2",
    label: "Premium Collection",
    title: "Premium\nMenswear",
    subtitle: "Curated essentials for the modern man — crafted to perfection.",
    cta: "Explore Collection",
    gradient:
      "from-[oklch(0.08_0_0)] via-[oklch(0.12_0.02_200)] to-[oklch(0.07_0_0)]",
  },
  {
    id: "slide-3",
    label: "Exclusive Styles",
    title: "Timeless\nElegance",
    subtitle:
      "Where classic craftsmanship meets contemporary design sensibility.",
    cta: "Discover More",
    gradient:
      "from-[oklch(0.10_0.03_70)] via-[oklch(0.09_0_0)] to-[oklch(0.08_0_0)]",
  },
  {
    id: "slide-4",
    label: "Summer Edit",
    title: "Summer\nEdit 2026",
    subtitle:
      "Light fabrics, bold statements. Effortless style for every occasion.",
    cta: "View Edit",
    gradient:
      "from-[oklch(0.09_0_0)] via-[oklch(0.11_0.01_30)] to-[oklch(0.08_0_0)]",
  },
];

// ─── Featured Categories ─────────────────────────────────────────────────────
const FEATURED_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "T-Shirts",
    slug: "tshirts",
    imageUrl: "/assets/generated/cat-tshirts.dim_600x400.jpg",
    displayOrder: 1,
  },
  {
    id: "cat-2",
    name: "Shirts",
    slug: "shirts",
    imageUrl: "/assets/generated/cat-shirts.dim_600x400.jpg",
    displayOrder: 2,
  },
  {
    id: "cat-3",
    name: "Jeans",
    slug: "jeans",
    imageUrl: "/assets/generated/cat-jeans.dim_600x400.jpg",
    displayOrder: 3,
  },
  {
    id: "cat-4",
    name: "Jackets",
    slug: "jackets",
    imageUrl: "/assets/generated/cat-jackets.dim_600x400.jpg",
    displayOrder: 4,
  },
];

// ─── Testimonials ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    id: "t1",
    name: "Arjun Mehta",
    city: "Mumbai",
    quote:
      "Absolutely love the quality. The merino sweater is my go-to for winter. Premium feel at a great price.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Rohan Singh",
    city: "Delhi",
    quote:
      "Best online menswear store I've found. Fast delivery, perfect sizing, and the packaging is gorgeous.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Vikram Nair",
    city: "Bangalore",
    quote:
      "The slim-fit jeans are exactly what I was looking for. Tailored look, incredible comfort all day long.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Karan Verma",
    city: "Pune",
    quote:
      "ManStyle has completely replaced my go-to brands. The blazer I ordered fits like it was custom made.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Dev Sharma",
    city: "Hyderabad",
    quote:
      "Stunning craftsmanship. Ordered 4 shirts and every single one was flawless. Will keep coming back.",
    rating: 5,
  },
];

// ─── Section Heading ───────────────────────────────────────────────────────
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center space-y-3 mb-12">
      <p className="text-xs text-primary uppercase tracking-[0.3em] font-semibold">
        {label}
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
      <div className="w-12 h-px bg-primary mx-auto" />
    </div>
  );
}

// ─── Product Grid Section ─────────────────────────────────────────────────────
function ProductGridSection({
  label,
  title,
  products,
  isLoading,
  ocidPrefix,
}: {
  label: string;
  title: string;
  products: Product[];
  isLoading: boolean;
  ocidPrefix: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-20"
      data-ocid={`${ocidPrefix}.section`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading label={label} title={title} />
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              "sk-a",
              "sk-b",
              "sk-c",
              "sk-d",
              "sk-e",
              "sk-f",
              "sk-g",
              "sk-h",
            ].map((k) => (
              <SkeletonCard key={k} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  function go(dir: 1 | -1) {
    if (timerRef.current) clearInterval(timerRef.current);
    setActive((prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
    startTimer();
  }

  const slide = HERO_SLIDES[active];

  return (
    <section
      className="relative w-full h-[90vh] min-h-[540px] overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background gradient */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Decorative accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-[20%] w-px h-full bg-primary/10" />
        <div className="absolute top-0 left-[35%] w-px h-full bg-white/5" />
        <div className="absolute top-[30%] left-0 w-full h-px bg-primary/5" />
        <motion.div
          className="absolute top-[15%] right-[10%] w-32 h-32 border border-primary/20"
          animate={{ rotate: 360 }}
          transition={{
            duration: 40,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[8%] w-20 h-20 border border-white/10"
          animate={{ rotate: -360 }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full container mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-primary text-xs uppercase tracking-[0.35em] font-semibold mb-4">
                {slide.label}
              </p>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight whitespace-pre-line mb-6">
                {slide.title}
              </h1>
              <p className="text-white/60 text-base md:text-lg mb-10 max-w-md leading-relaxed">
                {slide.subtitle}
              </p>
              <div className="flex items-center gap-4">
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
                  data-ocid="hero.primary_button"
                >
                  <Button className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-xs font-bold uppercase tracking-[0.2em] transition-smooth">
                    {slide.cta}
                  </Button>
                </Link>
                <Link
                  to="/products"
                  search={{
                    category: undefined,
                    q: undefined,
                    sortBy: "newest",
                    priceMin: undefined,
                    priceMax: undefined,
                    sizes: undefined,
                    colors: undefined,
                    brand: undefined,
                    minRating: undefined,
                    inStockOnly: undefined,
                  }}
                  data-ocid="hero.secondary_button"
                >
                  <Button
                    variant="ghost"
                    className="rounded-none text-white/70 hover:text-white border border-white/20 hover:border-white/50 px-8 py-6 text-xs font-bold uppercase tracking-[0.2em] transition-smooth"
                  >
                    New Arrivals
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary/60 text-white/60 hover:text-primary transition-smooth"
        aria-label="Previous slide"
        data-ocid="hero.prev_button"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary/60 text-white/60 hover:text-primary transition-smooth"
        aria-label="Next slide"
        data-ocid="hero.next_button"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide indicators */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2"
        data-ocid="hero.indicators"
      >
        {HERO_SLIDES.map((s, i) => (
          <button
            type="button"
            key={s.id}
            onClick={() => {
              if (timerRef.current) clearInterval(timerRef.current);
              setActive(i);
              startTimer();
            }}
            className={`transition-smooth ${
              i === active
                ? "w-8 h-1 bg-primary"
                : "w-2 h-1 bg-white/30 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2 text-white/30">
        <p className="text-[10px] uppercase tracking-[0.3em] rotate-90 translate-x-4">
          Scroll
        </p>
        <motion.div
          className="w-px h-12 bg-white/20"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "top" }}
        />
      </div>
    </section>
  );
}

// ─── Categories Section ───────────────────────────────────────────────────────
function CategoriesSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-20 bg-muted/30"
      data-ocid="categories.section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading label="Shop by Category" title="Featured Collections" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {FEATURED_CATEGORIES.map((cat, i) => (
            <div key={cat.id} className="h-64 md:h-72">
              <CategoryCard category={cat} index={i} />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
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
            data-ocid="categories.view_all_link"
          >
            <Button
              variant="outline"
              className="rounded-none border-foreground/40 hover:border-primary hover:text-primary text-xs uppercase tracking-[0.2em] font-semibold px-10 py-5 transition-smooth"
            >
              View All Categories
            </Button>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Testimonials Section ─────────────────────────────────────────────────────
function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((p) => (p + 1) % TESTIMONIALS.length),
      4500,
    );
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[active];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 bg-foreground"
      data-ocid="testimonials.section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <p className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-3">
            What They Say
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-background tracking-tight">
            Customer Stories
          </h2>
          <div className="w-12 h-px bg-primary mx-auto mt-4" />
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex justify-center gap-1">
                {Array.from({ length: t.rating }, (_, idx) => (
                  <Star
                    key={`star-${t.id}-${idx}`}
                    size={16}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-background/80 text-lg md:text-xl leading-relaxed italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="font-display font-bold text-background text-base">
                  {t.name}
                </p>
                <p className="text-background/40 text-xs uppercase tracking-widest mt-1">
                  {t.city}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div
            className="flex justify-center gap-2 mt-10"
            data-ocid="testimonials.indicators"
          >
            {TESTIMONIALS.map((item, i) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setActive(i)}
                className={`transition-smooth ${
                  i === active
                    ? "w-6 h-1 bg-primary"
                    : "w-2 h-1 bg-background/20 hover:bg-background/50"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

// ─── Newsletter Section ───────────────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    toast.success("You're subscribed!", {
      description: "Expect exclusive offers and early access drops.",
    });
    setEmail("");
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 bg-muted/20"
      data-ocid="newsletter.section"
    >
      <div className="container mx-auto px-4 md:px-8 text-center max-w-xl">
        <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center border border-primary/40">
          <Mail size={20} className="text-primary" />
        </div>
        <p className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-3">
          Stay in the Loop
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">
          Exclusive Access
        </h2>
        <p className="text-muted-foreground text-sm mb-8">
          Join our inner circle for early access to new collections, private
          sales, and style inspiration.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-4 text-primary font-medium tracking-wide"
            data-ocid="newsletter.success_state"
          >
            ✓ You&#39;re on the list. Watch your inbox.
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-0 max-w-sm mx-auto">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none border-border flex-1 text-sm"
              data-ocid="newsletter.input"
              required
            />
            <Button
              type="submit"
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-6 text-xs font-bold uppercase tracking-[0.15em] transition-smooth"
              data-ocid="newsletter.submit_button"
            >
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </motion.section>
  );
}

// ─── Discount Popup ───────────────────────────────────────────────────────────
function DiscountPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("ms_first_popup");
    if (seen) return;
    const id = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(id);
  }, []);

  function handleClose() {
    setOpen(false);
    localStorage.setItem("ms_first_popup", "1");
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) handleClose();
      }}
    >
      <DialogContent
        className="max-w-sm p-0 border-0 rounded-none overflow-hidden"
        data-ocid="discount.dialog"
      >
        <DialogTitle className="sr-only">
          Welcome Offer — 10% off your first order
        </DialogTitle>
        {/* Header band */}
        <div className="bg-foreground px-8 pt-10 pb-8 text-center relative">
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-background/50 hover:text-background transition-smooth"
            aria-label="Close"
            data-ocid="discount.close_button"
          >
            <X size={16} />
          </button>
          <p className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-2">
            Welcome Offer
          </p>
          <h3 className="font-display text-3xl font-bold text-background mb-1">
            10% OFF
          </h3>
          <p className="text-background/60 text-sm">Your first order</p>
        </div>

        {/* Body */}
        <div className="bg-card px-8 py-8 text-center">
          <p className="text-muted-foreground text-sm mb-5">
            Use this code at checkout and enjoy premium style at a better price.
          </p>
          <div className="border border-dashed border-primary/50 py-4 px-6 mb-6">
            <p className="font-display font-bold text-2xl text-primary tracking-[0.25em]">
              FIRST10
            </p>
          </div>
          <Button
            className="w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold uppercase tracking-[0.2em] py-5 transition-smooth"
            onClick={handleClose}
            data-ocid="discount.confirm_button"
          >
            Shop Now &amp; Save
          </Button>
          <button
            type="button"
            className="mt-4 text-xs text-muted-foreground hover:text-foreground transition-smooth"
            onClick={handleClose}
            data-ocid="discount.cancel_button"
          >
            No thanks, I&#39;ll pay full price
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── WhatsApp FAB ─────────────────────────────────────────────────────────────
function WhatsAppFAB() {
  const phoneNumber = "919999999999";
  const message = encodeURIComponent(
    "Hi! I found you on ManStyle and I have a question about your products.",
  );
  const href = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center shadow-lg"
      style={{ width: 52, height: 52, backgroundColor: "#25D366" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.4 }}
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
    >
      <MessageCircle size={24} fill="white" className="text-white" />
    </motion.a>
  );
}

// ─── Style Highlights Banner ──────────────────────────────────────────────────
const HIGHLIGHTS = [
  { id: "h1", icon: "✦", text: "Free Shipping over ₹999" },
  { id: "h2", icon: "✦", text: "Easy 30-Day Returns" },
  { id: "h3", icon: "✦", text: "Premium Quality Guarantee" },
  { id: "h4", icon: "✦", text: "Exclusive Members-Only Deals" },
];

function StyleHighlightsBanner() {
  return (
    <div
      className="bg-primary py-3 overflow-hidden"
      data-ocid="highlights.banner"
    >
      <div
        className="flex items-center gap-12 whitespace-nowrap"
        style={{ animation: "marquee 20s linear infinite" }}
      >
        {[...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => (
          <span
            key={i < HIGHLIGHTS.length ? `${h.id}-a` : `${h.id}-b`}
            className="text-primary-foreground text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-3 flex-shrink-0"
          >
            <span className="text-primary-foreground/60 text-[8px]">
              {h.icon}
            </span>
            {h.text}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── HomePage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { data: trendingProducts, isLoading: trendingLoading } =
    useTrendingProducts();
  const { data: allProducts, isLoading: allLoading } = useProducts();

  const newArrivals: Product[] = allProducts
    ? [...allProducts].slice(0, 8)
    : [];
  const bestSellers: Product[] = allProducts
    ? [...allProducts].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8)
    : [];
  const trending: Product[] = trendingProducts?.slice(0, 8) ?? [];

  return (
    <div className="min-h-screen" data-ocid="home.page">
      <HeroSection />
      <StyleHighlightsBanner />
      <CategoriesSection />

      <div className="bg-background">
        <ProductGridSection
          label="Trending Now"
          title="Most Wanted"
          products={trending}
          isLoading={trendingLoading}
          ocidPrefix="trending"
        />
      </div>

      <div className="bg-muted/20">
        <ProductGridSection
          label="Just In"
          title="New Arrivals"
          products={newArrivals}
          isLoading={allLoading}
          ocidPrefix="new_arrivals"
        />
      </div>

      <div className="bg-background">
        <ProductGridSection
          label="Top Picks"
          title="Best Sellers"
          products={bestSellers}
          isLoading={allLoading}
          ocidPrefix="best_sellers"
        />
      </div>

      <TestimonialsSection />
      <NewsletterSection />

      <DiscountPopup />
      <WhatsAppFAB />
    </div>
  );
}
