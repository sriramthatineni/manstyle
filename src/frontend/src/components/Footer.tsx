import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-card border-t border-border mt-auto">
      {/* Newsletter band */}
      <div className="bg-foreground text-background py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold">
              Join the Inner Circle
            </h3>
            <p className="text-sm text-background/70 mt-1">
              Exclusive drops, styling tips, and 10% off your first order.
            </p>
          </div>
          <form
            className="flex w-full max-w-sm gap-0"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="Your email address"
              className="rounded-none bg-background/10 border-background/20 text-background placeholder:text-background/40 focus-visible:ring-primary flex-1"
              data-ocid="newsletter.input"
            />
            <Button
              type="submit"
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wider text-xs px-6"
              data-ocid="newsletter.submit_button"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Link
            to="/"
            className="font-display text-2xl font-black tracking-tighter text-foreground"
          >
            MAN<span className="text-primary">STYLE</span>
          </Link>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            Premium men's fashion, curated for the modern gentleman.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="w-8 h-8 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-smooth"
            >
              <Instagram size={14} />
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="w-8 h-8 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-smooth"
            >
              <Twitter size={14} />
            </a>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="w-8 h-8 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-smooth"
            >
              <Facebook size={14} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-foreground mb-4">
            Shop
          </h4>
          <ul className="space-y-2">
            {(
              [
                { label: "T-Shirts", slug: "tshirts" },
                { label: "Shirts", slug: "shirts" },
                { label: "Jeans", slug: "jeans" },
                { label: "Trousers", slug: "trousers" },
                { label: "Hoodies", slug: "hoodies" },
                { label: "Jackets", slug: "jackets" },
              ] as const
            ).map(({ label, slug }) => (
              <li key={label}>
                <Link
                  to="/products"
                  search={{
                    category: slug,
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
                  className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-foreground mb-4">
            Help
          </h4>
          <ul className="space-y-2">
            {[
              "Size Guide",
              "Shipping & Returns",
              "Track Order",
              "FAQ",
              "Contact Us",
            ].map((item) => (
              <li key={item}>
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-foreground mb-4">
            Company
          </h4>
          <ul className="space-y-2">
            {[
              "About ManStyle",
              "Careers",
              "Press",
              "Privacy Policy",
              "Terms of Service",
            ].map((item) => (
              <li key={item}>
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Separator />
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          © {year} ManStyle. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground">
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
