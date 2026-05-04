import { PriceDisplay } from "@/components/PriceDisplay";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart(e: React.MouseEvent) {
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
      quantity: 1,
    });
    toast.success("Added to cart", {
      description: product.name,
    });
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted((w) => !w);
    toast(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
      data-ocid={`product.item.${index + 1}`}
    >
      <Link to="/products/$id" params={{ id: product.id }} className="block">
        {/* Image container */}
        <div className="relative overflow-hidden bg-card aspect-[3/4]">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            loading="lazy"
          />

          {/* Discount badge */}
          {product.discount > 0 && (
            <Badge className="absolute top-2 left-2 rounded-none bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5">
              -{product.discount}%
            </Badge>
          )}

          {/* Wishlist button */}
          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-background/80 backdrop-blur-sm transition-smooth hover:bg-background"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            data-ocid={`product.wishlist_toggle.${index + 1}`}
          >
            <Heart
              size={15}
              className={
                isWishlisted ? "fill-primary text-primary" : "text-foreground"
              }
            />
          </button>

          {/* Quick add to cart - visible on hover */}
          <motion.div
            className="absolute bottom-0 left-0 right-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            <Button
              onClick={handleAddToCart}
              className="w-full rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs font-semibold uppercase tracking-wider py-3 h-auto transition-smooth"
              data-ocid={`product.add_button.${index + 1}`}
            >
              <ShoppingBag size={13} className="mr-1.5" />
              Add to Bag
            </Button>
          </motion.div>
        </div>

        {/* Product info */}
        <div className="pt-3 pb-1 space-y-1">
          <p className="text-[11px] text-muted-foreground uppercase tracking-widest">
            {product.brand}
          </p>
          <h3 className="text-sm font-medium text-foreground leading-snug line-clamp-2">
            {product.name}
          </h3>
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
          <PriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            discount={product.discount}
            size="sm"
          />
        </div>
      </Link>
    </motion.div>
  );
}
