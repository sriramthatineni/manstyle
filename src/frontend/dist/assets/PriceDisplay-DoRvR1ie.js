import { j as jsxRuntimeExports } from "./index-gcVN33Wl.js";
function formatPrice(paise) {
  return `₹${(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}
function PriceDisplay({
  price,
  originalPrice,
  discount,
  size = "md"
}) {
  const textSizes = {
    sm: {
      main: "text-sm font-semibold",
      original: "text-xs",
      badge: "text-[10px]"
    },
    md: { main: "text-base font-bold", original: "text-sm", badge: "text-xs" },
    lg: { main: "text-2xl font-bold", original: "text-base", badge: "text-sm" }
  };
  const { main, original: origSize, badge } = textSizes[size];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${main} text-foreground`, children: formatPrice(price) }),
    originalPrice && originalPrice > price && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${origSize} text-muted-foreground line-through`, children: formatPrice(originalPrice) }),
    discount && discount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: `${badge} font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-sm`,
        children: [
          "-",
          discount,
          "%"
        ]
      }
    )
  ] });
}
export {
  PriceDisplay as P,
  formatPrice as f
};
