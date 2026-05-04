interface PriceDisplayProps {
  price: number; // paise
  originalPrice?: number; // paise
  discount?: number;
  size?: "sm" | "md" | "lg";
}

function formatPrice(paise: number): string {
  return `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function PriceDisplay({
  price,
  originalPrice,
  discount,
  size = "md",
}: PriceDisplayProps) {
  const textSizes = {
    sm: {
      main: "text-sm font-semibold",
      original: "text-xs",
      badge: "text-[10px]",
    },
    md: { main: "text-base font-bold", original: "text-sm", badge: "text-xs" },
    lg: { main: "text-2xl font-bold", original: "text-base", badge: "text-sm" },
  };
  const { main, original: origSize, badge } = textSizes[size];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`${main} text-foreground`}>{formatPrice(price)}</span>
      {originalPrice && originalPrice > price && (
        <span className={`${origSize} text-muted-foreground line-through`}>
          {formatPrice(originalPrice)}
        </span>
      )}
      {discount && discount > 0 && (
        <span
          className={`${badge} font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-sm`}
        >
          -{discount}%
        </span>
      )}
    </div>
  );
}

export { formatPrice };
