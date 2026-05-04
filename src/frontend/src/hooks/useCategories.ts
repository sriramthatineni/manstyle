import { createActor } from "@/backend";
import type { Category } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

const MOCK_CATEGORIES: Category[] = [
  {
    id: "1",
    name: "T-Shirts",
    slug: "tshirts",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 1,
  },
  {
    id: "2",
    name: "Shirts",
    slug: "shirts",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 2,
  },
  {
    id: "3",
    name: "Jeans",
    slug: "jeans",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 3,
  },
  {
    id: "4",
    name: "Trousers",
    slug: "trousers",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 4,
  },
  {
    id: "5",
    name: "Hoodies",
    slug: "hoodies",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 5,
  },
  {
    id: "6",
    name: "Jackets",
    slug: "jackets",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 6,
  },
  {
    id: "7",
    name: "Ethnic Wear",
    slug: "ethnic",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 7,
  },
  {
    id: "8",
    name: "Accessories",
    slug: "accessories",
    imageUrl: "/assets/generated/hero-fashion.dim_1200x800.jpg",
    displayOrder: 8,
  },
];

export function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor || isFetching) return MOCK_CATEGORIES;
      // TODO: wire to actor.getCategories() when backend ready
      return MOCK_CATEGORIES;
    },
    enabled: true,
    staleTime: 300_000,
  });
}
