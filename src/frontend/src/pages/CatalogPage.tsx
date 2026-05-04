import { ProductCard } from "@/components/ProductCard";
import { SkeletonCard } from "@/components/SkeletonCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useProducts } from "@/hooks/useProducts";
import type { Product } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";

// --- Static data ---
const CATEGORIES = [
  { label: "All Products", slug: "" },
  { label: "T-Shirts", slug: "tshirts" },
  { label: "Shirts", slug: "shirts" },
  { label: "Jeans", slug: "jeans" },
  { label: "Trousers", slug: "trousers" },
  { label: "Hoodies", slug: "hoodies" },
  { label: "Jackets", slug: "jackets" },
  { label: "Ethnic Wear", slug: "ethnic" },
  { label: "Accessories", slug: "accessories" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const TROUSER_SIZES = ["28", "30", "32", "34", "36"];

const COLORS: { name: string; hex: string }[] = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#f5f5f5" },
  { name: "Navy", hex: "#1a2a5e" },
  { name: "Gray", hex: "#888888" },
  { name: "Brown", hex: "#7c5c3e" },
  { name: "Olive", hex: "#6b6b3a" },
];

const BRANDS = [
  "StyleMen",
  "UrbanFit",
  "ClassicMen",
  "TraditionWear",
  "ManStyle",
];

const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "popularity", label: "Popularity" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "relevance", label: "Relevance" },
];

const SKELETON_KEYS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

type CollapsibleKey =
  | "category"
  | "price"
  | "size"
  | "color"
  | "brand"
  | "rating"
  | "stock";

function FilterSection({
  title,
  sectionKey,
  open,
  onToggle,
  children,
}: {
  title: string;
  sectionKey: CollapsibleKey;
  open: boolean;
  onToggle: (k: CollapsibleKey) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        className="flex items-center justify-between w-full py-3 text-xs uppercase tracking-[0.15em] font-bold text-foreground hover:text-primary transition-colors"
        onClick={() => onToggle(sectionKey)}
        data-ocid={`filter.${sectionKey}_toggle`}
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CatalogPage() {
  const search = useSearch({ from: "/products" });
  const navigate = useNavigate();

  // Local state for filters that are NOT in URL (local UI state)
  // URL is the source of truth for all filters
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [openSections, setOpenSections] = useState<
    Record<CollapsibleKey, boolean>
  >({
    category: true,
    price: true,
    size: true,
    color: true,
    brand: false,
    rating: false,
    stock: false,
  });

  // Derived URL state
  const activeSizes = useMemo(
    () => (search.sizes ? search.sizes.split(",").filter(Boolean) : []),
    [search.sizes],
  );
  const activeColors = useMemo(
    () => (search.colors ? search.colors.split(",").filter(Boolean) : []),
    [search.colors],
  );
  const activeBrands = useMemo(
    () => (search.brand ? search.brand.split(",").filter(Boolean) : []),
    [search.brand],
  );
  const priceMin = search.priceMin ?? 0;
  const priceMax = search.priceMax ?? 10000;
  const minRating = search.minRating ?? 0;
  const inStockOnly = search.inStockOnly ?? false;
  const sortBy = search.sortBy ?? "popularity";
  const activeCategory = search.category ?? "";
  const searchQuery = search.q ?? "";

  // Navigation helper
  const updateSearch = useCallback(
    (updates: {
      category?: string | undefined;
      q?: string | undefined;
      sortBy?: string | undefined;
      priceMin?: number | undefined;
      priceMax?: number | undefined;
      sizes?: string | undefined;
      colors?: string | undefined;
      brand?: string | undefined;
      minRating?: number | undefined;
      inStockOnly?: boolean | undefined;
    }) => {
      navigate({
        to: "/products",
        search: (prev) =>
          ({
            ...prev,
            ...updates,
          }) as {
            category: string | undefined;
            q: string | undefined;
            sortBy: string | undefined;
            priceMin: number | undefined;
            priceMax: number | undefined;
            sizes: string | undefined;
            colors: string | undefined;
            brand: string | undefined;
            minRating: number | undefined;
            inStockOnly: boolean | undefined;
          },
      });
    },
    [navigate],
  );

  const toggleSection = useCallback((k: CollapsibleKey) => {
    setOpenSections((s) => ({ ...s, [k]: !s[k] }));
  }, []);

  const setCategory = useCallback(
    (slug: string) => updateSearch({ category: slug || undefined }),
    [updateSearch],
  );
  const setQuery = useCallback(
    (q: string) => updateSearch({ q: q || undefined }),
    [updateSearch],
  );
  function setSortBy(v: string) {
    updateSearch({ sortBy: v === "popularity" ? undefined : v });
  }
  const setPriceMin = useCallback(
    (v: number) => updateSearch({ priceMin: v > 0 ? v : undefined }),
    [updateSearch],
  );
  const setPriceMax = useCallback(
    (v: number) => updateSearch({ priceMax: v < 10000 ? v : undefined }),
    [updateSearch],
  );
  const toggleSize = useCallback(
    (size: string) => {
      const next = activeSizes.includes(size)
        ? activeSizes.filter((s) => s !== size)
        : [...activeSizes, size];
      updateSearch({ sizes: next.length ? next.join(",") : undefined });
    },
    [activeSizes, updateSearch],
  );
  const toggleColor = useCallback(
    (color: string) => {
      const next = activeColors.includes(color)
        ? activeColors.filter((c) => c !== color)
        : [...activeColors, color];
      updateSearch({ colors: next.length ? next.join(",") : undefined });
    },
    [activeColors, updateSearch],
  );
  const toggleBrand = useCallback(
    (brand: string) => {
      const next = activeBrands.includes(brand)
        ? activeBrands.filter((b) => b !== brand)
        : [...activeBrands, brand];
      updateSearch({ brand: next.length ? next.join(",") : undefined });
    },
    [activeBrands, updateSearch],
  );
  const setMinRating = useCallback(
    (r: number) => updateSearch({ minRating: r > 0 ? r : undefined }),
    [updateSearch],
  );
  const setInStock = useCallback(
    (v: boolean) => updateSearch({ inStockOnly: v ? true : undefined }),
    [updateSearch],
  );
  const clearAllFilters = useCallback(() => {
    navigate({
      to: "/products",
      search: {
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
      },
    });
  }, [navigate]);

  // Fetch and filter
  const { data: products, isLoading } = useProducts();

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    let result = products.filter((p) => p.isActive);

    if (activeCategory)
      result = result.filter((p) => p.category === activeCategory);
    if (searchQuery)
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    // Price filter: product prices in paise, priceMin/priceMax in rupees
    if (priceMin > 0) result = result.filter((p) => p.price / 100 >= priceMin);
    if (priceMax < 10000)
      result = result.filter((p) => p.price / 100 <= priceMax);

    if (activeSizes.length > 0)
      result = result.filter((p) =>
        activeSizes.some((s) => p.sizes.includes(s)),
      );
    if (activeColors.length > 0)
      result = result.filter((p) =>
        activeColors.some((c) => p.colors.includes(c)),
      );
    if (activeBrands.length > 0)
      result = result.filter((p) => activeBrands.includes(p.brand));
    if (minRating > 0) result = result.filter((p) => p.rating >= minRating);
    if (inStockOnly) result = result.filter((p) => p.stock > 0);

    switch (sortBy) {
      case "price_asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price_desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "newest":
        return [...result].sort((a, b) => b.salesCount - a.salesCount);
      default:
        return [...result].sort((a, b) => b.salesCount - a.salesCount);
    }
  }, [
    products,
    activeCategory,
    searchQuery,
    priceMin,
    priceMax,
    activeSizes,
    activeColors,
    activeBrands,
    minRating,
    inStockOnly,
    sortBy,
  ]);

  const totalCount = products?.filter((p) => p.isActive).length ?? 0;

  // Active filter badges
  // biome-ignore lint/correctness/useExhaustiveDependencies: filter fns are stable
  const activeFilterBadges = useMemo(() => {
    const badges: { label: string; onRemove: () => void }[] = [];
    if (activeCategory) {
      const cat = CATEGORIES.find((c) => c.slug === activeCategory);
      badges.push({
        label: cat?.label ?? activeCategory,
        onRemove: () => setCategory(""),
      });
    }
    if (searchQuery)
      badges.push({ label: `"${searchQuery}"`, onRemove: () => setQuery("") });
    if (priceMin > 0 || priceMax < 10000)
      badges.push({
        label: `\u20b9${priceMin}\u2013\u20b9${priceMax === 10000 ? "10k+" : priceMax}`,
        onRemove: () => {
          setPriceMin(0);
          setPriceMax(10000);
        },
      });
    for (const s of activeSizes)
      badges.push({ label: s, onRemove: () => toggleSize(s) });
    for (const c of activeColors)
      badges.push({ label: c, onRemove: () => toggleColor(c) });
    for (const b of activeBrands)
      badges.push({ label: b, onRemove: () => toggleBrand(b) });
    if (minRating > 0)
      badges.push({
        label: `${minRating}\u2605+`,
        onRemove: () => setMinRating(0),
      });
    if (inStockOnly)
      badges.push({ label: "In Stock", onRemove: () => setInStock(false) });
    return badges;
  }, [
    activeCategory,
    searchQuery,
    priceMin,
    priceMax,
    activeSizes,
    activeColors,
    activeBrands,
    minRating,
    inStockOnly,
  ]);

  const pageTitle = activeCategory
    ? (CATEGORIES.find((c) => c.slug === activeCategory)?.label ?? "Products")
    : "All Products";

  // biome-ignore lint/correctness/useExhaustiveDependencies: filter fns are stable useCallbacks

  const FilterPanel = useCallback(
    () => (
      <div className="space-y-0 divide-y divide-border">
        {/* Category */}
        <FilterSection
          title="Category"
          sectionKey="category"
          open={openSections.category}
          onToggle={toggleSection}
        >
          <div className="space-y-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug || "all"}
                type="button"
                onClick={() => setCategory(cat.slug)}
                className={`w-full text-left text-sm px-1 py-1 transition-colors rounded-sm ${
                  activeCategory === cat.slug
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`filter.category_${cat.slug || "all"}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Price Range */}
        <FilterSection
          title="Price Range"
          sectionKey="price"
          open={openSections.price}
          onToggle={toggleSection}
        >
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Label className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1 block">
                Min ₹
              </Label>
              <Input
                type="number"
                min={0}
                max={9999}
                value={priceMin}
                onChange={(e) => setPriceMin(Number(e.target.value))}
                className="h-8 rounded-none text-xs"
                placeholder="0"
                data-ocid="filter.price_min_input"
              />
            </div>
            <span className="text-muted-foreground mt-5">–</span>
            <div className="flex-1">
              <Label className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1 block">
                Max ₹
              </Label>
              <Input
                type="number"
                min={1}
                max={99999}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="h-8 rounded-none text-xs"
                placeholder="10000"
                data-ocid="filter.price_max_input"
              />
            </div>
          </div>
        </FilterSection>

        {/* Sizes */}
        <FilterSection
          title="Size"
          sectionKey="size"
          open={openSections.size}
          onToggle={toggleSection}
        >
          <div className="flex flex-wrap gap-1.5">
            {[...SIZES, ...TROUSER_SIZES].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`min-w-[36px] px-2 py-1 text-xs border transition-smooth ${
                  activeSizes.includes(size)
                    ? "border-primary bg-primary text-primary-foreground font-bold"
                    : "border-border hover:border-foreground text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`filter.size_${size.toLowerCase()}`}
              >
                {size}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Colors */}
        <FilterSection
          title="Color"
          sectionKey="color"
          open={openSections.color}
          onToggle={toggleSection}
        >
          <div className="flex flex-wrap gap-2">
            {COLORS.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleColor(color.name)}
                title={color.name}
                className="flex flex-col items-center gap-1 group"
                data-ocid={`filter.color_${color.name.toLowerCase()}`}
              >
                <span
                  className={`w-7 h-7 rounded-full border-2 transition-smooth ${
                    activeColors.includes(color.name)
                      ? "border-primary scale-110"
                      : "border-border group-hover:border-foreground"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Brand */}
        <FilterSection
          title="Brand"
          sectionKey="brand"
          open={openSections.brand}
          onToggle={toggleSection}
        >
          <div className="space-y-2">
            {BRANDS.map((brand) => (
              <div key={brand} className="flex items-center gap-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={activeBrands.includes(brand)}
                  onCheckedChange={() => toggleBrand(brand)}
                  data-ocid={`filter.brand_${brand.toLowerCase().replace(" ", "_")}`}
                />
                <Label
                  htmlFor={`brand-${brand}`}
                  className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                >
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </FilterSection>

        {/* Min Rating */}
        <FilterSection
          title="Min Rating"
          sectionKey="rating"
          open={openSections.rating}
          onToggle={toggleSection}
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setMinRating(minRating === star ? 0 : star)}
                className="transition-smooth"
                aria-label={`${star} stars and above`}
                data-ocid={`filter.rating_${star}`}
              >
                <Star
                  size={20}
                  className={`transition-colors ${
                    star <= minRating
                      ? "fill-primary text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                />
              </button>
            ))}
            {minRating > 0 && (
              <span className="text-xs text-muted-foreground self-center ml-1">
                {minRating}★+
              </span>
            )}
          </div>
        </FilterSection>

        {/* In Stock */}
        <FilterSection
          title="Availability"
          sectionKey="stock"
          open={openSections.stock}
          onToggle={toggleSection}
        >
          <div className="flex items-center gap-2">
            <Checkbox
              id="instock-only"
              checked={inStockOnly}
              onCheckedChange={(v) => setInStock(!!v)}
              data-ocid="filter.instock_checkbox"
            />
            <Label
              htmlFor="instock-only"
              className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              In Stock Only
            </Label>
          </div>
        </FilterSection>

        {activeFilterBadges.length > 0 && (
          <div className="pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              className="w-full rounded-none text-xs uppercase tracking-widest"
              data-ocid="filter.clear_all_button"
            >
              <X size={12} className="mr-1" /> Clear All
            </Button>
          </div>
        )}
      </div>
    ),
    [
      openSections,
      activeCategory,
      priceMin,
      priceMax,
      activeSizes,
      activeColors,
      activeBrands,
      minRating,
      inStockOnly,
      activeFilterBadges.length,
      toggleSection,
      clearAllFilters,
      setCategory,
      setPriceMin,
      setPriceMax,
      toggleSize,
      toggleColor,
      toggleBrand,
      setMinRating,
      setInStock,
    ],
  );

  return (
    <div className="bg-background min-h-screen" data-ocid="catalog.page">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6"
        >
          <h1 className="font-display text-2xl md:text-3xl font-black text-foreground tracking-tight">
            {pageTitle}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isLoading
              ? "Loading..."
              : `Showing ${filteredProducts.length} of ${totalCount} products`}
          </p>
        </motion.div>

        {/* Top bar: search + sort + mobile filter */}
        <div className="flex items-center gap-3 mb-5">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="pl-8 h-9 rounded-none text-sm"
              data-ocid="catalog.search_input"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger
                className="w-[170px] rounded-none h-9 text-xs"
                data-ocid="catalog.sort_select"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem
                    key={opt.value}
                    value={opt.value}
                    className="text-xs"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Mobile filter trigger */}
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="md:hidden rounded-none relative"
                  data-ocid="catalog.mobile_filter_button"
                >
                  <SlidersHorizontal size={14} className="mr-1" /> Filters
                  {activeFilterBadges.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 flex items-center justify-center text-[9px] bg-primary text-primary-foreground">
                      {activeFilterBadges.length}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-80 overflow-y-auto"
                data-ocid="catalog.filters_drawer"
              >
                <SheetHeader>
                  <SheetTitle className="font-display text-left text-base uppercase tracking-widest">
                    Filters
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-4">
                  <FilterPanel />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Active filter badges */}
        {activeFilterBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2 mb-5"
            data-ocid="catalog.active_filters"
          >
            {activeFilterBadges.map((badge, i) => (
              <Badge
                key={`${badge.label}-${i}`}
                variant="secondary"
                className="rounded-none px-3 py-1 text-xs gap-1.5 cursor-pointer hover:bg-muted transition-colors"
                onClick={badge.onRemove}
                data-ocid={`catalog.filter_badge.${i + 1}`}
              >
                {badge.label}
                <X size={10} />
              </Badge>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors ml-1"
              data-ocid="catalog.clear_all_link"
            >
              Clear all
            </button>
          </motion.div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside
            className="hidden md:block w-[240px] shrink-0 self-start sticky top-24"
            data-ocid="catalog.filters_panel"
          >
            <div className="text-xs uppercase tracking-[0.2em] font-black text-foreground mb-4">
              Filter
            </div>
            <FilterPanel />
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {SKELETON_KEYS.map((k) => (
                  <SkeletonCard key={k} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <EmptyState onClear={clearAllFilters} />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-24 text-center"
      data-ocid="catalog.empty_state"
    >
      {/* CSS illustration */}
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 rounded-full bg-muted" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Search
            size={36}
            className="text-muted-foreground"
            strokeWidth={1.5}
          />
        </div>
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center">
          <X size={14} className="text-primary" />
        </div>
      </div>
      <h3 className="font-display text-xl font-black text-foreground mb-2">
        No products found
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs">
        We couldn't find anything matching your current filters. Try broadening
        your search.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-6 rounded-none text-xs uppercase tracking-widest"
        onClick={onClear}
        data-ocid="catalog.empty_clear_button"
      >
        Clear Filters
      </Button>
    </motion.div>
  );
}
