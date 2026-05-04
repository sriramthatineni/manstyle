import { c as createLucideIcon, i as useParams, j as jsxRuntimeExports, m as motion, o as Separator, B as Button, L as Link } from "./index-gcVN33Wl.js";
import { P as Package } from "./package-D_Azf8SX.js";
import { T as Truck } from "./truck-C7pTbqgs.js";
import { M as MapPin } from "./map-pin-C6SMfvv8.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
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
function estimatedDelivery() {
  const d = /* @__PURE__ */ new Date();
  const low = new Date(d);
  const high = new Date(d);
  low.setDate(d.getDate() + 5);
  high.setDate(d.getDate() + 7);
  const fmt = (date) => date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  return `${fmt(low)} – ${fmt(high)}`;
}
const ORDER_STEPS = [
  { icon: CircleCheck, label: "Confirmed", done: true },
  { icon: Package, label: "Processing", done: false },
  { icon: Truck, label: "Shipped", done: false },
  { icon: House, label: "Delivered", done: false }
];
const FALLBACK_ITEMS = [
  {
    name: "Slim Fit Oxford Shirt",
    size: "M",
    color: "White",
    qty: 1,
    price: 249900
  },
  {
    name: "Tailored Slim Jeans",
    size: "32",
    color: "Indigo",
    qty: 1,
    price: 399900
  }
];
function OrderConfirmationPage() {
  const { id } = useParams({ from: "/order-confirmation/$id" });
  const confirmedItems = FALLBACK_ITEMS;
  const confirmedTotal = confirmedItems.reduce((s, i) => s + i.price * i.qty, 0) + 9900;
  const delivery = estimatedDelivery();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-[80vh] flex items-start justify-center px-4 py-12",
      "data-ocid": "order_confirmation.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
          className: "w-full max-w-lg",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 0, rotate: -30 },
                  animate: { scale: 1, rotate: 0 },
                  transition: {
                    delay: 0.2,
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  },
                  className: "inline-flex items-center justify-center w-20 h-20 bg-primary/10 border-2 border-primary/30 rounded-full mb-6",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 42, className: "text-primary" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.35 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-black text-foreground mb-2", children: "Order Confirmed!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto", children: "Thank you for shopping with ManStyle. Your order has been placed and is being processed." })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.45 },
                className: "bg-card border border-border p-5 mb-5",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-1", children: "Order ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm font-bold text-foreground", children: id })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-1 flex items-center justify-end gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 10 }),
                      " Estimated Delivery"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: delivery })
                  ] })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.55 },
                className: "bg-card border border-border p-5 mb-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-4", children: "Order Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: ORDER_STEPS.map(({ icon: Icon, label, done }, i, arr) => {
                    var _a;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-9 h-9 flex items-center justify-center border-2 transition-smooth ${done ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-[9px] uppercase tracking-wide text-center max-w-12 ${done ? "text-primary font-bold" : "text-muted-foreground"}`,
                            children: label
                          }
                        )
                      ] }),
                      i < arr.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-8 h-px mx-1 mb-5 ${done && ((_a = arr[i + 1]) == null ? void 0 : _a.done) ? "bg-primary" : "bg-border"}`
                        }
                      )
                    ] }, label);
                  }) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.65 },
                className: "bg-card border border-border p-5 mb-5",
                "data-ocid": "order_confirmation.items_list",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-3", children: "Items Ordered" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: confirmedItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between gap-3",
                      "data-ocid": `order_confirmation.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-14 bg-muted shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold truncate", children: item.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                              item.size,
                              " · ",
                              item.color,
                              " × ",
                              item.qty
                            ] })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold shrink-0", children: [
                          "₹",
                          (item.price / 100).toLocaleString("en-IN")
                        ] })
                      ]
                    },
                    item.name
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm font-bold", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Paid" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                      "₹",
                      (confirmedTotal / 100).toLocaleString("en-IN")
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.72 },
                className: "flex items-start gap-3 bg-muted/30 border border-border p-4 mb-6 text-xs text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "shrink-0 mt-0.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "You'll receive an order update once your items are dispatched. Expected delivery in",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "5–7 business days" }),
                    "."
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.78 },
                className: "flex flex-col sm:flex-row gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      className: "flex-1 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-xs h-12",
                      "data-ocid": "order_confirmation.track_order_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard/orders", children: "Track Order" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      variant: "outline",
                      className: "flex-1 rounded-none text-xs uppercase tracking-wider h-12",
                      "data-ocid": "order_confirmation.continue_shopping_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", search: PRODUCTS_SEARCH, children: "Continue Shopping" })
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}
export {
  OrderConfirmationPage as default
};
