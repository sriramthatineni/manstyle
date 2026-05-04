import { createActor } from "@/backend";
import type { Product, ProductFilters } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// --- Mock data until backend is fully scaffolded ---
const MOCK_PRODUCTS: Product[] = [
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
    description:
      "Premium merino wool crew neck sweater. Exceptionally soft and temperature-regulating.",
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
    description:
      "Classic slim-fit Oxford shirt for the modern man. Versatile for office and casual settings.",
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
    description:
      "Precision-cut slim jeans with a hint of stretch. Modern silhouette for all-day comfort.",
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
    description:
      "Premium Pima cotton tee with a signature minimal graphic. Everyday essential.",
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
    description:
      "Sharp, structured blazer with a modern cut. Elevated dressing made effortless.",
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
    description:
      "Relaxed linen trousers with elasticated drawstring waist. Summer-ready comfort.",
  },
];

export function useProducts(filters?: ProductFilters) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", filters],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_PRODUCTS;
      // TODO: wire to actor.getProducts(filters) when backend ready
      return MOCK_PRODUCTS;
    },
    enabled: true,
    staleTime: 60_000,
  });
}

export function useProduct(id: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      if (!actor || isFetching)
        return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
      return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
    },
    enabled: !!id,
    staleTime: 60_000,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_PRODUCTS.slice(0, 4);
      return MOCK_PRODUCTS.slice(0, 4);
    },
    enabled: true,
    staleTime: 60_000,
  });
}

export function useTrendingProducts() {
  return useQuery<Product[]>({
    queryKey: ["products", "trending"],
    queryFn: async () =>
      [...MOCK_PRODUCTS]
        .sort((a, b) => b.salesCount - a.salesCount)
        .slice(0, 4),
    staleTime: 60_000,
  });
}
