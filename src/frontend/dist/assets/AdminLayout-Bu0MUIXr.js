import { c as createLucideIcon, q as useInternetIdentity, s as useAuthStore, j as jsxRuntimeExports, l as Shield, B as Button, L as Link } from "./index-gcVN33Wl.js";
import { u as useLocation } from "./useLocation-DkYTf2MQ.js";
import { P as Package } from "./package-D_Azf8SX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const NAV_ITEMS = [
  {
    key: "analytics",
    label: "Analytics",
    icon: ChartColumn,
    to: "/admin/analytics"
  },
  { key: "products", label: "Products", icon: Package, to: "/admin/products" },
  { key: "orders", label: "Orders", icon: ShoppingCart, to: "/admin/orders" },
  { key: "users", label: "Users", icon: Users, to: "/admin/users" },
  { key: "coupons", label: "Coupons", icon: Tag, to: "/admin/coupons" }
];
function AdminLayout({ children, title }) {
  const location = useLocation();
  const { loginStatus, login } = useInternetIdentity();
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const isLoggedIn = loginStatus === "success";
  if (!isLoggedIn || !isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[70vh] px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Shield,
        {
          size: 56,
          className: "text-muted-foreground mb-4",
          strokeWidth: 1
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-black text-foreground mb-2", children: "Admin Access Required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: isLoggedIn ? "You don't have admin privileges." : "Sign in to access the admin dashboard." }),
      !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => login(),
          className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 uppercase tracking-widest text-xs font-bold h-12",
          "data-ocid": "admin.login_button",
          children: "Sign In"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-8", "data-ocid": "admin.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18, className: "text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-black text-foreground", children: "Admin Panel" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-5 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "md:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "bg-card border border-border sticky top-24", children: NAV_ITEMS.map(({ key, label, icon: Icon, to }) => {
        const isActive = location.pathname === to || to === "/admin/analytics" && location.pathname === "/admin";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to,
            className: `flex items-center gap-3 px-4 py-3 text-sm border-b border-border last:border-0 transition-smooth ${isActive ? "text-foreground font-semibold bg-muted border-l-2 border-l-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`,
            "data-ocid": `admin.nav_${key}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: isActive ? "text-primary" : "" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline md:inline", children: label })
            ]
          },
          key
        );
      }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "md:col-span-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: title }) }),
        children
      ] })
    ] })
  ] });
}
export {
  AdminLayout as A,
  ShoppingCart as S,
  Users as U
};
