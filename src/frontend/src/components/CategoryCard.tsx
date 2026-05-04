import type { Category } from "@/types";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      data-ocid={`category.item.${index + 1}`}
    >
      <Link
        to="/products"
        search={{
          category: category.slug,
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
        className="group relative block overflow-hidden aspect-square bg-card"
      >
        <img
          src={category.imageUrl}
          alt={category.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/55 transition-smooth" />
        <div className="absolute inset-0 flex items-end p-4">
          <div>
            <p className="text-xs text-primary uppercase tracking-[0.2em] font-semibold mb-0.5">
              Shop
            </p>
            <h3 className="text-background font-display font-bold text-lg leading-tight">
              {category.name}
            </h3>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
