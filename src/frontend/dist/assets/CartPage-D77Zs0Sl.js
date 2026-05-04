import { c as createLucideIcon, k as useCartStore, r as reactExports, j as jsxRuntimeExports, m as motion, n as ShoppingBag, B as Button, L as Link, A as AnimatePresence, X, g as Badge, o as Separator, I as Input } from "./index-gcVN33Wl.js";
import { P as PriceDisplay, f as formatPrice } from "./PriceDisplay-DoRvR1ie.js";
import { M as Minus } from "./minus-OEraDv09.js";
import { P as Plus } from "./plus-VbYr2HAL.js";
import { T as Trash2 } from "./trash-2-CB_HhgMi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
];
const Bookmark = createLucideIcon("bookmark", __iconNode);
const VALID_COUPONS = {
  MANSTYLE10: { label: "MANSTYLE10", discount: 0.1 },
  SAVE20: { label: "SAVE20", discount: 0.2 },
  WELCOME15: { label: "WELCOME15", discount: 0.15 }
};
const PRODUCTS_SEARCH = {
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
};
function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, addItem } = useCartStore();
  const [savedItems, setSavedItems] = reactExports.useState([]);
  const [_coupon, setCoupon] = reactExports.useState("");
  const [appliedCoupon, setAppliedCoupon] = reactExports.useState(null);
  const [couponError, setCouponError] = reactExports.useState("");
  const [couponInput, setCouponInput] = reactExports.useState("");
  const subtotal = getTotal();
  const shipping = subtotal > 99900 ? 0 : 9900;
  const discountAmount = appliedCoupon ? Math.round(subtotal * appliedCoupon.discount) : 0;
  const total = subtotal + shipping - discountAmount;
  function handleSaveForLater(item) {
    removeItem(item.productId, item.size, item.color);
    setSavedItems((prev) => {
      const exists = prev.find(
        (i) => i.productId === item.productId && i.size === item.size && i.color === item.color
      );
      return exists ? prev : [...prev, { ...item, quantity: 1 }];
    });
  }
  function handleMoveToCart(item) {
    setSavedItems(
      (prev) => prev.filter(
        (i) => !(i.productId === item.productId && i.size === item.size && i.color === item.color)
      )
    );
    addItem({ ...item, quantity: 1 });
  }
  function handleRemoveSaved(item) {
    setSavedItems(
      (prev) => prev.filter(
        (i) => !(i.productId === item.productId && i.size === item.size && i.color === item.color)
      )
    );
  }
  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Please enter a coupon code.");
      return;
    }
    const found = VALID_COUPONS[code];
    if (found) {
      setAppliedCoupon(found);
      setCoupon(code);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try MANSTYLE10 or SAVE20.");
    }
  }
  function removeCoupon() {
    setAppliedCoupon(null);
    setCoupon("");
    setCouponInput("");
    setCouponError("");
  }
  if (items.length === 0 && savedItems.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center min-h-[70vh] px-6 text-center",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 bg-muted flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ShoppingBag,
            {
              size: 40,
              className: "text-muted-foreground",
              strokeWidth: 1.5
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-black text-foreground mb-3", children: "Your Bag is Empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-xs", children: "Looks like you haven't added anything yet. Browse our premium collection." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-10 uppercase tracking-widest text-xs font-bold h-12",
              "data-ocid": "cart.continue_shopping_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", search: PRODUCTS_SEARCH, children: "Start Shopping" })
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-8", "data-ocid": "cart.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          search: PRODUCTS_SEARCH,
          className: "text-muted-foreground hover:text-foreground transition-smooth",
          "aria-label": "Back to products",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 18 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-black text-foreground", children: [
        "Your Bag",
        items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal ml-2 text-lg", children: [
          "(",
          items.length,
          ")"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "cart.items_list", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -16 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, height: 0, marginBottom: 0 },
            transition: { delay: i * 0.04, duration: 0.25 },
            className: "flex gap-4 bg-card border border-border p-4",
            "data-ocid": `cart.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-28 sm:w-24 sm:h-32 shrink-0 overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.image,
                  alt: item.name,
                  className: "w-full h-full object-cover",
                  loading: "lazy"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5", children: "ManStyle" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground leading-snug truncate", children: item.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      "Size:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: item.size }),
                      " · Colour:",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: item.color })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeItem(item.productId, item.size, item.color),
                      className: "text-muted-foreground hover:text-destructive transition-smooth p-1 shrink-0",
                      "aria-label": "Remove item",
                      "data-ocid": `cart.remove_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PriceDisplay,
                  {
                    price: item.price,
                    originalPrice: item.originalPrice,
                    size: "sm"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateQuantity(
                          item.productId,
                          item.size,
                          item.color,
                          item.quantity - 1
                        ),
                        className: "w-8 h-8 flex items-center justify-center hover:bg-muted transition-smooth",
                        "aria-label": "Decrease quantity",
                        "data-ocid": `cart.decrease_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 11 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm font-semibold", children: item.quantity }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => updateQuantity(
                          item.productId,
                          item.size,
                          item.color,
                          item.quantity + 1
                        ),
                        className: "w-8 h-8 flex items-center justify-center hover:bg-muted transition-smooth",
                        "aria-label": "Increase quantity",
                        "data-ocid": `cart.increase_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground", children: formatPrice(item.price * item.quantity) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSaveForLater(item),
                        className: "flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-smooth",
                        "aria-label": "Save for later",
                        "data-ocid": `cart.save_later_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 13 }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Save" })
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          },
          `${item.productId}-${item.size}-${item.color}`
        )) }) }),
        savedItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "cart.saved_items", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 14, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold uppercase tracking-widest text-muted-foreground", children: [
              "Saved for Later (",
              savedItems.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: savedItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, height: 0 },
              className: "flex gap-4 bg-muted/30 border border-border p-4",
              "data-ocid": `cart.saved_item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-22 shrink-0 overflow-hidden bg-muted opacity-75", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.image,
                    alt: item.name,
                    className: "w-full h-full object-cover",
                    loading: "lazy"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: item.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    item.size,
                    " / ",
                    item.color
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold mt-1", children: formatPrice(item.price) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        variant: "outline",
                        onClick: () => handleMoveToCart(item),
                        className: "rounded-none text-xs h-8 px-4 uppercase tracking-wider",
                        "data-ocid": `cart.move_to_cart_button.${i + 1}`,
                        children: "Move to Cart"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleRemoveSaved(item),
                        className: "text-xs text-muted-foreground hover:text-destructive transition-smooth flex items-center gap-1",
                        "data-ocid": `cart.remove_saved_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 }),
                          " Remove"
                        ]
                      }
                    )
                  ] })
                ] })
              ]
            },
            `saved-${item.productId}-${item.size}-${item.color}`
          )) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "lg:sticky lg:top-24 h-fit",
          "data-ocid": "cart.order_summary",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                  "Subtotal (",
                  items.length,
                  " items)"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formatPrice(subtotal) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-0 text-xs font-medium", children: "Free" }) : formatPrice(shipping) })
              ] }),
              appliedCoupon && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  "Coupon",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold", children: [
                    "(",
                    appliedCoupon.label,
                    ")"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                  "-",
                  formatPrice(discountAmount)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-lg", children: formatPrice(total) })
            ] }),
            !appliedCoupon ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Coupon code",
                    value: couponInput,
                    onChange: (e) => {
                      setCouponInput(e.target.value);
                      setCouponError("");
                    },
                    onKeyDown: (e) => e.key === "Enter" && applyCoupon(),
                    className: "rounded-none text-xs border-r-0",
                    "data-ocid": "cart.coupon_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: applyCoupon,
                    className: "rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-wider px-4 shrink-0",
                    "data-ocid": "cart.apply_coupon_button",
                    children: "Apply"
                  }
                )
              ] }),
              couponError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs text-destructive",
                  "data-ocid": "cart.coupon_error",
                  children: couponError
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-primary/10 border border-primary/30 px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary font-medium", children: [
                "✓ ",
                appliedCoupon.label,
                " applied!"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: removeCoupon,
                  className: "text-muted-foreground hover:text-destructive transition-smooth",
                  "aria-label": "Remove coupon",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                }
              )
            ] }),
            shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              "Add ",
              formatPrice(99900 - subtotal),
              " more for free shipping"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                className: "w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs h-12",
                disabled: items.length === 0,
                "data-ocid": "cart.checkout_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", children: "Proceed to Checkout" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 text-[10px] text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🔒 Secure Checkout" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "•" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Easy Returns" })
            ] })
          ] })
        }
      )
    ] })
  ] });
}
export {
  CartPage as default
};
