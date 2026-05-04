import { p as useQueryClient, r as reactExports, j as jsxRuntimeExports, h as Skeleton, g as Badge, u as ue } from "./index-gcVN33Wl.js";
import { a as useActor, u as useQuery, c as createActor } from "./backend-CGir20Gg.js";
import { A as AdminLayout } from "./AdminLayout-Bu0MUIXr.js";
import { u as useMutation } from "./useMutation-BWUvsipg.js";
import { C as ChevronUp } from "./chevron-up-BfQJwDVl.js";
import { C as ChevronDown } from "./chevron-down-ho7dhTTP.js";
import "./useLocation-DkYTf2MQ.js";
import "./package-D_Azf8SX.js";
const ORDER_STATUSES = [
  "processing",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled"
];
const STATUS_STYLE = {
  processing: "bg-yellow-500/10 text-yellow-500",
  confirmed: "bg-primary/10 text-primary",
  shipped: "bg-blue-500/10 text-blue-500",
  delivered: "bg-green-500/10 text-green-500",
  cancelled: "bg-destructive/10 text-destructive"
};
function useAllOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching
  });
}
function AdminOrdersPage() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const { data: orders = [], isLoading } = useAllOrders();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [expandedId, setExpandedId] = reactExports.useState(null);
  const filtered = statusFilter === "all" ? orders : orders.filter((o) => o.status.toLowerCase() === statusFilter);
  const updateStatus = useMutation({
    mutationFn: async ({ id, status }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
      ue.success("Order status updated");
    },
    onError: () => ue.error("Failed to update status")
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Order Management", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "admin_orders.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap", children: ["all", ...ORDER_STATUSES].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setStatusFilter(s),
        className: `px-3 py-1.5 text-xs uppercase tracking-wider font-semibold border transition-smooth ${statusFilter === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"}`,
        "data-ocid": `admin_orders.filter_${s}`,
        children: s
      },
      s
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border overflow-x-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Order ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell", children: "Customer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell", children: "Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? ["s1", "s2", "s3", "s4", "s5"].map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: ["c1", "c2", "c3", "c4", "c5", "c6", "c7"].map((ck) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, ck)) }, sk)) : filtered.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `border-b border-border cursor-pointer hover:bg-muted/20 transition-smooth ${i % 2 === 1 ? "bg-muted/10" : ""}`,
              onClick: () => setExpandedId(
                expandedId === order.id ? null : order.id
              ),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ")
                  setExpandedId(
                    expandedId === order.id ? null : order.id
                  );
              },
              tabIndex: 0,
              "data-ocid": `admin_orders.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs font-semibold", children: [
                  "#",
                  String(order.id)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: order.address.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: new Date(
                  Number(order.createdAt) / 1e6
                ).toLocaleDateString("en-IN") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden sm:table-cell text-muted-foreground", children: order.items.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-bold", children: [
                  "₹",
                  (Number(order.total) / 100).toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `text-[10px] rounded-sm px-1.5 capitalize ${STATUS_STYLE[order.status.toLowerCase()] ?? "bg-muted text-muted-foreground"}`,
                    children: order.status
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: expandedId === order.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 }) }) })
              ]
            },
            String(order.id)
          ),
          expandedId === order.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "tr",
            {
              className: "bg-muted/5 border-b border-border",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-1", children: "Items" }),
                  order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-sm",
                      children: [
                        "Product #",
                        String(item.productId),
                        " ·",
                        " ",
                        item.size,
                        " · ",
                        item.color,
                        " ×",
                        " ",
                        String(item.quantity)
                      ]
                    },
                    `${String(item.productId)}-${item.size}-${item.color}`
                  ))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground mb-1", children: "Update Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: order.status.toLowerCase(),
                      onChange: (e) => updateStatus.mutate({
                        id: order.id,
                        status: e.target.value
                      }),
                      className: "w-full h-9 px-3 text-sm bg-background border border-input rounded-none focus:outline-none focus:ring-1 focus:ring-ring",
                      "data-ocid": `admin_orders.status_select.${i + 1}`,
                      children: ORDER_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s.charAt(0).toUpperCase() + s.slice(1) }, s))
                    }
                  )
                ] })
              ] }) })
            },
            `expand-${String(order.id)}`
          )
        ] })) })
      ] }),
      !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-16 text-center",
          "data-ocid": "admin_orders.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No orders found for this filter." })
        }
      )
    ] })
  ] }) });
}
export {
  AdminOrdersPage as default
};
