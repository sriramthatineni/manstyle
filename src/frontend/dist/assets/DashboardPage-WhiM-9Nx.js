import { c as createLucideIcon, p as useQueryClient, f as useNavigate, q as useInternetIdentity, s as useAuthStore, r as reactExports, j as jsxRuntimeExports, h as Skeleton, U as User, B as Button, L as Link, t as LogOut, m as motion, g as Badge, I as Input, u as ue, n as ShoppingBag } from "./index-gcVN33Wl.js";
import { L as Label } from "./label-CfvUrkac.js";
import { a as useActor, u as useQuery, c as createActor } from "./backend-CGir20Gg.js";
import { u as useMutation } from "./useMutation-BWUvsipg.js";
import { u as useLocation } from "./useLocation-DkYTf2MQ.js";
import { P as Package } from "./package-D_Azf8SX.js";
import { H as Heart, S as Star } from "./star-B812VOvE.js";
import { M as MapPin } from "./map-pin-C6SMfvv8.js";
import { C as ChevronRight } from "./chevron-right-BHpbqiOG.js";
import { C as ChevronUp } from "./chevron-up-BfQJwDVl.js";
import { C as ChevronDown } from "./chevron-down-ho7dhTTP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
function useGetUser(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 3e4
  });
}
function useUpsertUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (user) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertUser(user);
    },
    onSuccess: (data) => {
      qc.setQueryData(["user", data.id], data);
    }
  });
}
function useGetUserOrders(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["orders", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getUserOrders(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 3e4
  });
}
function useGetWishlist(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["wishlist", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getWishlist(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 3e4
  });
}
function useRemoveFromWishlist(userId) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (productId) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.removeFromWishlist(userId, productId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wishlist", userId] });
    }
  });
}
function useGetProductsByIds(ids) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["wishlist-products", ids.map(String).join(",")],
    queryFn: async () => {
      if (!actor || ids.length === 0) return [];
      const results = await Promise.all(
        ids.map((id) => actor.getProductById(id))
      );
      return results.filter((p) => p !== null);
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function useAddAddress(userId) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (address) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.addAddress(userId, address);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    }
  });
}
function useUpdateAddress(userId) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (address) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.updateAddress(userId, address);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    }
  });
}
function useDeleteAddress(userId) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (addressId) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.deleteAddress(userId, addressId);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    }
  });
}
const STATUS_LABEL = {
  processing: "Processing",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled"
};
const STATUS_CLASS = {
  processing: "text-yellow-500 bg-yellow-500/10",
  confirmed: "text-blue-400 bg-blue-400/10",
  shipped: "text-primary bg-primary/10",
  delivered: "text-green-500 bg-green-500/10",
  cancelled: "text-destructive bg-destructive/10"
};
function formatINR(paise) {
  return `₹${(Number(paise) / 100).toLocaleString("en-IN")}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function OrderCard({ order, index }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const statusKey = order.status.toLowerCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border overflow-hidden",
      "data-ocid": `dashboard.order.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-muted/30 transition-smooth",
            onClick: () => setExpanded((e) => !e),
            "data-ocid": `dashboard.order_expand.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-sm font-bold text-foreground", children: [
                  "#",
                  String(order.id).padStart(6, "0")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  formatDate(order.createdAt),
                  " · ",
                  order.items.length,
                  " ",
                  order.items.length === 1 ? "item" : "items"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs font-semibold px-2 py-1 ${STATUS_CLASS[statusKey] ?? "text-muted-foreground bg-muted"}`,
                    children: STATUS_LABEL[statusKey] ?? order.status
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm text-foreground", children: formatINR(order.total) }),
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14, className: "text-muted-foreground" })
              ] })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            className: "border-t border-border divide-y divide-border",
            children: [
              order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-3 px-4 py-3",
                  "data-ocid": `dashboard.order_item.${index + 1}.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 16, className: "text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground font-medium truncate", children: [
                        "Product #",
                        String(item.productId)
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                        item.size,
                        " · ",
                        item.color,
                        " · Qty ",
                        String(item.quantity)
                      ] })
                    ] })
                  ]
                },
                `${String(item.productId)}-${item.size}-${item.color}`
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex gap-6 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Payment: ",
                  order.paymentMethod.toUpperCase()
                ] }),
                order.couponCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Coupon: ",
                  order.couponCode
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Subtotal: ",
                  formatINR(order.total - (order.discount ?? 0n))
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function WishlistCard({
  product,
  userId,
  index
}) {
  const remove = useRemoveFromWishlist(userId);
  function handleRemove() {
    remove.mutate(product.id, {
      onSuccess: () => ue.success("Removed from wishlist"),
      onError: () => ue.error("Failed to remove")
    });
  }
  const imageUrl = product.images[0] ?? "";
  const price = Number(product.price) / 100;
  const original = Number(product.originalPrice) / 100;
  const discountPct = Number(product.discount);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border overflow-hidden group",
      "data-ocid": `dashboard.wishlist_item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: { id: String(product.id) }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden bg-muted", children: [
          imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageUrl,
              alt: product.name,
              className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 32, className: "text-muted-foreground" }) }),
          discountPct > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-2 left-2 rounded-none bg-primary text-primary-foreground text-[10px] font-bold", children: [
            "-",
            discountPct,
            "%"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: product.brand }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-foreground line-clamp-2 leading-snug", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-foreground", children: [
              "₹",
              price.toLocaleString("en-IN")
            ] }),
            discountPct > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
              "₹",
              original.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "flex-1 rounded-none bg-foreground text-background hover:bg-primary hover:text-primary-foreground text-xs uppercase tracking-wider h-8",
                asChild: true,
                "data-ocid": `dashboard.wishlist_add_cart.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: { id: String(product.id) }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 11, className: "mr-1" }),
                  "Add to Cart"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                className: "rounded-none border-border h-8 w-8 p-0",
                onClick: handleRemove,
                disabled: remove.isPending,
                "aria-label": "Remove from wishlist",
                "data-ocid": `dashboard.wishlist_remove.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 13, className: "fill-primary text-primary" })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const EMPTY_FORM = {
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false
};
function AddressForm({
  initial,
  addressId,
  onSave,
  onCancel,
  isPending
}) {
  const [form, setForm] = reactExports.useState(initial);
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.street || !form.city || !form.state || !form.pincode) {
      ue.error("Please fill all required fields");
      return;
    }
    onSave({
      id: addressId ?? 0n,
      fullName: form.fullName,
      phone: form.phone,
      street: form.street,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      isDefault: form.isDefault
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "bg-muted/30 border border-border p-5 space-y-4",
      "data-ocid": "dashboard.address_form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold text-foreground", children: addressId ? "Edit Address" : "Add New Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fullName", className: "text-xs", children: "Full Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "fullName",
                name: "fullName",
                value: form.fullName,
                onChange: handleChange,
                placeholder: "Rahul Sharma",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", className: "text-xs", children: "Phone *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "phone",
                name: "phone",
                value: form.phone,
                onChange: handleChange,
                placeholder: "9876543210",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_phone_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 sm:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "street", className: "text-xs", children: "Street Address *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "street",
                name: "street",
                value: form.street,
                onChange: handleChange,
                placeholder: "123 MG Road, Apartment 4B",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_street_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "city", className: "text-xs", children: "City *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "city",
                name: "city",
                value: form.city,
                onChange: handleChange,
                placeholder: "Mumbai",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_city_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "state", className: "text-xs", children: "State *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "state",
                name: "state",
                value: form.state,
                onChange: handleChange,
                placeholder: "Maharashtra",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_state_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pincode", className: "text-xs", children: "Pincode *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "pincode",
                name: "pincode",
                value: form.pincode,
                onChange: handleChange,
                placeholder: "400001",
                className: "rounded-none h-9 text-sm",
                "data-ocid": "dashboard.address_pincode_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 sm:col-span-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                id: "isDefault",
                name: "isDefault",
                checked: form.isDefault,
                onChange: handleChange,
                className: "accent-primary",
                "data-ocid": "dashboard.address_default_checkbox"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "isDefault", className: "text-xs cursor-pointer", children: "Set as default address" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: isPending,
              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-6",
              "data-ocid": "dashboard.address_save_button",
              children: isPending ? "Saving…" : "Save Address"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onCancel,
              className: "rounded-none border-border text-xs uppercase tracking-widest h-9 px-4",
              "data-ocid": "dashboard.address_cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function OrderSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-36" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" })
    ] })
  ] });
}
function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginStatus, login, clear, identity } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const authStore = useAuthStore();
  const userId = isLoggedIn && identity ? identity.getPrincipal().toText() : null;
  const pathname = location.pathname;
  const activeTab = pathname.includes("/orders") ? "orders" : pathname.includes("/wishlist") ? "wishlist" : pathname.includes("/addresses") ? "addresses" : "account";
  const { data: userOrders, isLoading: ordersLoading } = useGetUserOrders(userId);
  const { data: wishlistIds, isLoading: wishlistLoading } = useGetWishlist(userId);
  const { data: wishlistProducts, isLoading: productsLoading } = useGetProductsByIds(wishlistIds ?? []);
  const { data: userData, isLoading: userLoading } = useGetUser(userId);
  const addAddressMut = useAddAddress(userId);
  const updateAddressMut = useUpdateAddress(userId);
  const deleteAddressMut = useDeleteAddress(userId);
  const [showAddForm, setShowAddForm] = reactExports.useState(false);
  const [editingAddress, setEditingAddress] = reactExports.useState(
    null
  );
  const upsertUser = useUpsertUser();
  const [nameInput, setNameInput] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (userData == null ? void 0 : userData.name) setNameInput(userData.name);
  }, [userData == null ? void 0 : userData.name]);
  reactExports.useEffect(() => {
    if (loginStatus !== "success" && loginStatus !== "logging-in" && loginStatus !== "initializing") {
      navigate({ to: "/" });
    }
  }, [loginStatus, navigate]);
  const navItems = [
    {
      key: "orders",
      label: "My Orders",
      icon: Package,
      to: "/dashboard/orders"
    },
    {
      key: "wishlist",
      label: "Wishlist",
      icon: Heart,
      to: "/dashboard/wishlist"
    },
    {
      key: "addresses",
      label: "Addresses",
      icon: MapPin,
      to: "/dashboard/addresses"
    },
    { key: "account", label: "Account", icon: Settings, to: "/dashboard" }
  ];
  if (loginStatus !== "success" && loginStatus !== "logging-in") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[70vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-48" }) });
  }
  if (!isLoggedIn) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-[70vh] px-6 text-center",
        "data-ocid": "dashboard.login_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            User,
            {
              size: 56,
              className: "text-muted-foreground mb-4",
              strokeWidth: 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-black text-foreground mb-2", children: "Sign In to Access Your Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-sm", children: "Manage your orders, wishlist, addresses and account settings." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => login(),
              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 px-8 uppercase tracking-widest text-xs font-bold h-12",
              "data-ocid": "dashboard.login_button",
              children: "Sign In with Internet Identity"
            }
          )
        ]
      }
    );
  }
  function handleSaveAddress(data) {
    if (editingAddress) {
      updateAddressMut.mutate(data, {
        onSuccess: () => {
          ue.success("Address updated");
          setEditingAddress(null);
        },
        onError: () => ue.error("Failed to update address")
      });
    } else {
      addAddressMut.mutate(data, {
        onSuccess: () => {
          ue.success("Address added");
          setShowAddForm(false);
        },
        onError: () => ue.error("Failed to add address")
      });
    }
  }
  function handleDeleteAddress(id) {
    deleteAddressMut.mutate(id, {
      onSuccess: () => ue.success("Address removed"),
      onError: () => ue.error("Failed to remove address")
    });
  }
  function handleUpdateName(e) {
    e.preventDefault();
    if (!userData || !nameInput.trim()) return;
    upsertUser.mutate(
      { ...userData, name: nameInput.trim() },
      {
        onSuccess: () => {
          authStore.setUserName(nameInput.trim());
          ue.success("Name updated");
        },
        onError: () => ue.error("Failed to update name")
      }
    );
  }
  const addresses = (userData == null ? void 0 : userData.addresses) ?? [];
  const isAddressPending = addAddressMut.isPending || updateAddressMut.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 sm:px-6 py-8",
      "data-ocid": "dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-black text-foreground", children: "My Account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: userId ? `Principal: ${userId.slice(0, 18)}…` : "" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "md:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "nav",
            {
              className: "bg-card border border-border",
              "data-ocid": "dashboard.nav",
              children: [
                navItems.map(({ key, label, icon: Icon, to }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to,
                    className: `flex items-center justify-between px-4 py-3 text-sm border-b border-border last:border-0 transition-smooth ${activeTab === key ? "text-foreground font-semibold bg-muted" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`,
                    "data-ocid": `dashboard.nav_${key}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 }),
                        label
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 })
                    ]
                  },
                  key
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      clear();
                      authStore.reset();
                      navigate({ to: "/" });
                    },
                    className: "flex items-center gap-3 w-full px-4 py-3 text-sm text-muted-foreground hover:text-destructive transition-smooth",
                    "data-ocid": "dashboard.logout_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 15 }),
                      " Sign Out"
                    ]
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 min-w-0", children: [
            activeTab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.25 },
                className: "space-y-3",
                "data-ocid": "dashboard.orders_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground mb-4", children: "My Orders" }),
                  ordersLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "dashboard.orders_loading", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSkeleton, {}, k)) }),
                  !ordersLoading && (!userOrders || userOrders.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card border border-border p-12 flex flex-col items-center text-center",
                      "data-ocid": "dashboard.orders_empty",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Package,
                          {
                            size: 48,
                            className: "text-muted-foreground mb-4",
                            strokeWidth: 1
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-1", children: "No Orders Yet" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Looks like you haven't placed any orders. Start exploring!" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            asChild: true,
                            className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest",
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
                      ]
                    }
                  ),
                  !ordersLoading && userOrders && userOrders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderCard, { order, index: i }, String(order.id)))
                ]
              },
              "orders"
            ),
            activeTab === "wishlist" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.25 },
                "data-ocid": "dashboard.wishlist_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-bold text-foreground mb-4", children: [
                    "Wishlist",
                    wishlistProducts && wishlistProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-sm font-normal text-muted-foreground", children: [
                      "(",
                      wishlistProducts.length,
                      " items)"
                    ] })
                  ] }),
                  (wishlistLoading || productsLoading) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
                      "data-ocid": "dashboard.wishlist_loading",
                      children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] w-full" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
                      ] }, k))
                    }
                  ),
                  !wishlistLoading && !productsLoading && (!wishlistProducts || wishlistProducts.length === 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card border border-border p-12 flex flex-col items-center text-center",
                      "data-ocid": "dashboard.wishlist_empty",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Heart,
                          {
                            size: 48,
                            className: "text-muted-foreground mb-4",
                            strokeWidth: 1
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-1", children: "Your Wishlist is Empty" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Save items you love to revisit them later." }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            asChild: true,
                            className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest",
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
                                children: "Browse Products"
                              }
                            )
                          }
                        )
                      ]
                    }
                  ),
                  !wishlistLoading && !productsLoading && wishlistProducts && wishlistProducts.length > 0 && userId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: wishlistProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    WishlistCard,
                    {
                      product,
                      userId,
                      index: i
                    },
                    String(product.id)
                  )) })
                ]
              },
              "wishlist"
            ),
            activeTab === "addresses" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.25 },
                className: "space-y-4",
                "data-ocid": "dashboard.addresses_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: "Saved Addresses" }),
                    !showAddForm && !editingAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        onClick: () => {
                          setShowAddForm(true);
                          setEditingAddress(null);
                        },
                        className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-4",
                        "data-ocid": "dashboard.add_address_button",
                        children: "+ Add Address"
                      }
                    )
                  ] }),
                  showAddForm && !editingAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AddressForm,
                    {
                      initial: EMPTY_FORM,
                      addressId: null,
                      onSave: handleSaveAddress,
                      onCancel: () => setShowAddForm(false),
                      isPending: isAddressPending
                    }
                  ),
                  userLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "space-y-3",
                      "data-ocid": "dashboard.addresses_loading",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" })
                      ]
                    }
                  ),
                  !userLoading && addresses.length === 0 && !showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "bg-card border border-border p-12 flex flex-col items-center text-center",
                      "data-ocid": "dashboard.addresses_empty",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          MapPin,
                          {
                            size: 48,
                            className: "text-muted-foreground mb-4",
                            strokeWidth: 1
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground mb-1", children: "No Saved Addresses" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add an address for faster checkout." })
                      ]
                    }
                  ),
                  !userLoading && addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: editingAddress && String(editingAddress.id) === String(addr.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AddressForm,
                    {
                      initial: {
                        fullName: addr.fullName,
                        phone: addr.phone,
                        street: addr.street,
                        city: addr.city,
                        state: addr.state,
                        pincode: addr.pincode,
                        isDefault: addr.isDefault
                      },
                      addressId: addr.id,
                      onSave: handleSaveAddress,
                      onCancel: () => setEditingAddress(null),
                      isPending: isAddressPending
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "bg-card border border-border p-4",
                      "data-ocid": `dashboard.address.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: addr.fullName }),
                            addr.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "rounded-none bg-primary/10 text-primary text-[10px] font-bold border border-primary/20", children: "Default" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: addr.street }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                            addr.city,
                            ", ",
                            addr.state,
                            " – ",
                            addr.pincode
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                            "📞 ",
                            addr.phone
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 shrink-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => {
                                setEditingAddress(addr);
                                setShowAddForm(false);
                              },
                              className: "text-xs text-primary hover:underline",
                              "data-ocid": `dashboard.address_edit.${i + 1}`,
                              children: "Edit"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => handleDeleteAddress(addr.id),
                              disabled: deleteAddressMut.isPending,
                              className: "text-xs text-destructive hover:underline",
                              "data-ocid": `dashboard.address_delete.${i + 1}`,
                              children: "Delete"
                            }
                          )
                        ] })
                      ] })
                    }
                  ) }, String(addr.id)))
                ]
              },
              "addresses"
            ),
            activeTab === "account" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.25 },
                className: "space-y-6",
                "data-ocid": "dashboard.account_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 28, className: "text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground truncate", children: (userData == null ? void 0 : userData.name) || authStore.userName || "ManStyle Member" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: (userData == null ? void 0 : userData.email) || "No email set" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 11, className: "fill-primary text-primary" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                            "Member since",
                            " ",
                            userData ? new Date(
                              Number(userData.createdAt) / 1e6
                            ).getFullYear() : "…"
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-px bg-border", children: [
                      {
                        label: "Orders",
                        value: (userOrders == null ? void 0 : userOrders.length) ?? "—"
                      },
                      {
                        label: "Wishlist",
                        value: (wishlistIds == null ? void 0 : wishlistIds.length) ?? "—"
                      },
                      {
                        label: "Addresses",
                        value: addresses.length
                      }
                    ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card p-3 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-black text-foreground", children: value }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
                    ] }, label)) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold text-foreground mb-4", children: "Account Settings" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "form",
                      {
                        onSubmit: handleUpdateName,
                        className: "space-y-4",
                        "data-ocid": "dashboard.account_form",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", className: "text-xs", children: "Display Name" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "displayName",
                                value: nameInput,
                                onChange: (e) => setNameInput(e.target.value),
                                placeholder: "Your name",
                                className: "rounded-none h-10 max-w-sm",
                                "data-ocid": "dashboard.account_name_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              type: "submit",
                              disabled: upsertUser.isPending || !nameInput.trim(),
                              className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-widest h-9 px-6",
                              "data-ocid": "dashboard.account_save_button",
                              children: upsertUser.isPending ? "Saving…" : "Save Changes"
                            }
                          )
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm font-bold text-foreground mb-3", children: "Sign Out" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "You'll need to sign in again with Internet Identity to access your account." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        onClick: () => {
                          clear();
                          authStore.reset();
                          navigate({ to: "/" });
                        },
                        className: "rounded-none border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground text-xs uppercase tracking-widest h-9 px-6",
                        "data-ocid": "dashboard.account_logout_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 13, className: "mr-2" }),
                          "Sign Out"
                        ]
                      }
                    )
                  ] })
                ]
              },
              "account"
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  DashboardPage as default
};
