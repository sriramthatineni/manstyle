import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export default function NotFoundPage() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center"
      data-ocid="not_found.page"
    >
      <div className="font-display text-8xl font-black text-primary/20 mb-4">
        404
      </div>
      <h1 className="font-display text-3xl font-black text-foreground mb-2">
        Page Not Found
      </h1>
      <p className="text-muted-foreground mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Button
          asChild
          className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 uppercase tracking-widest text-xs h-11 px-6"
        >
          <Link to="/">Back to Home</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="rounded-none uppercase tracking-wider text-xs h-11 px-6"
        >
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
            Shop Now
          </Link>
        </Button>
      </div>
    </div>
  );
}
