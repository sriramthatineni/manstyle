import { j as jsxRuntimeExports, B as Button, L as Link } from "./index-gcVN33Wl.js";
function NotFoundPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center min-h-[70vh] px-6 text-center",
      "data-ocid": "not_found.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-8xl font-black text-primary/20 mb-4", children: "404" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-black text-foreground mb-2", children: "Page Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "The page you're looking for doesn't exist or has been moved." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 uppercase tracking-widest text-xs h-11 px-6",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Back to Home" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              className: "rounded-none uppercase tracking-wider text-xs h-11 px-6",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  search: {
                    category: void 0,
                    q: void 0,
                    sortBy: void 0,
                    priceMin: void 0,
                    priceMax: void 0,
                    sizes: void 0,
                    colors: void 0,
                    brand: void 0,
                    minRating: void 0,
                    inStockOnly: void 0
                  },
                  children: "Shop Now"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  NotFoundPage as default
};
