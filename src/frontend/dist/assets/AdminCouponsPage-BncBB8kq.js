import { p as useQueryClient, r as reactExports, j as jsxRuntimeExports, B as Button, h as Skeleton, g as Badge, I as Input, u as ue } from "./index-gcVN33Wl.js";
import { a as useActor, u as useQuery, c as createActor } from "./backend-CGir20Gg.js";
import { A as AdminLayout } from "./AdminLayout-Bu0MUIXr.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-Bp0mQC33.js";
import { D as Dialog, a as DialogContent, c as DialogHeader, b as DialogTitle, d as DialogFooter } from "./dialog-DQde8gGr.js";
import { L as Label } from "./label-CfvUrkac.js";
import { u as useMutation } from "./useMutation-BWUvsipg.js";
import { P as Plus } from "./plus-VbYr2HAL.js";
import { T as Trash2 } from "./trash-2-CB_HhgMi.js";
import "./useLocation-DkYTf2MQ.js";
import "./package-D_Azf8SX.js";
import "./index-bwuM7cQl.js";
import "./index-DswauiyG.js";
const emptyForm = () => ({
  code: "",
  discountPercent: "",
  maxUses: "",
  expiresAt: ""
});
function useCoupons() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin", "coupons"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getCoupons();
    },
    enabled: !!actor && !isFetching
  });
}
function AdminCouponsPage() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const { data: coupons = [], isLoading } = useCoupons();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const addMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const coupon = {
        id: BigInt(0),
        code: form.code.toUpperCase(),
        discountPercent: BigInt(Number(form.discountPercent)),
        maxUses: BigInt(Number(form.maxUses)),
        usedCount: BigInt(0),
        isActive: true,
        expiresAt: BigInt(new Date(form.expiresAt).getTime() * 1e6)
      };
      return actor.createCoupon(coupon);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "coupons"] });
      ue.success("Coupon created");
      setModalOpen(false);
      setForm(emptyForm());
    },
    onError: () => ue.error("Failed to create coupon")
  });
  const deleteMutation = useMutation({
    mutationFn: async (_id) => {
      ue.error("Delete coupon not implemented in backend");
    },
    onSuccess: () => {
      setDeleteId(null);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "Coupon Management", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "admin_coupons.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setModalOpen(true),
          className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-wider h-9",
          "data-ocid": "admin_coupons.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1" }),
            " Add Coupon"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Discount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell", children: "Max Uses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell", children: "Used" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell", children: "Expires" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? ["sk-r-1", "sk-r-2", "sk-r-3", "sk-r-4"].map((rowKey) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border", children: [
            "sk-c-1",
            "sk-c-2",
            "sk-c-3",
            "sk-c-4",
            "sk-c-5",
            "sk-c-6",
            "sk-c-7"
          ].map((colKey) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, colKey)) }, rowKey)) : coupons.map((coupon, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `border-b border-border last:border-0 ${i % 2 === 1 ? "bg-muted/10" : ""}`,
              "data-ocid": `admin_coupons.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-primary tracking-wider", children: coupon.code }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-bold", children: [
                  String(coupon.discountPercent),
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-muted-foreground hidden sm:table-cell", children: String(coupon.maxUses) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-muted-foreground hidden sm:table-cell", children: String(coupon.usedCount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: new Date(
                  Number(coupon.expiresAt) / 1e6
                ).toLocaleDateString("en-IN") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `text-[10px] rounded-sm px-1.5 ${coupon.isActive ? "bg-green-500/10 text-green-500" : "bg-muted text-muted-foreground"}`,
                    children: coupon.isActive ? "Active" : "Inactive"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDeleteId(coupon.id),
                    className: "w-7 h-7 flex items-center justify-center border border-border hover:border-destructive hover:text-destructive transition-smooth ml-auto",
                    "aria-label": "Delete coupon",
                    "data-ocid": `admin_coupons.delete_button.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                  }
                ) })
              ]
            },
            String(coupon.id)
          )) })
        ] }),
        !isLoading && coupons.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "py-16 text-center",
            "data-ocid": "admin_coupons.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-3", children: "No coupons yet." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => setModalOpen(true),
                  variant: "outline",
                  className: "rounded-none text-xs uppercase tracking-wider",
                  children: "Create First Coupon"
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "rounded-none max-w-sm",
        "data-ocid": "admin_coupons.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-black", children: "Create Coupon" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wider", children: "Coupon Code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.code,
                  onChange: (e) => setForm({ ...form, code: e.target.value.toUpperCase() }),
                  placeholder: "e.g. SAVE20",
                  className: "rounded-none font-mono",
                  "data-ocid": "admin_coupons.code_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wider", children: "Discount %" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: form.discountPercent,
                  onChange: (e) => setForm({ ...form, discountPercent: e.target.value }),
                  placeholder: "e.g. 20",
                  className: "rounded-none",
                  "data-ocid": "admin_coupons.discount_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wider", children: "Max Uses" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  value: form.maxUses,
                  onChange: (e) => setForm({ ...form, maxUses: e.target.value }),
                  placeholder: "e.g. 100",
                  className: "rounded-none",
                  "data-ocid": "admin_coupons.max_uses_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs uppercase tracking-wider", children: "Expires At" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: form.expiresAt,
                  onChange: (e) => setForm({ ...form, expiresAt: e.target.value }),
                  className: "rounded-none",
                  "data-ocid": "admin_coupons.expires_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setModalOpen(false),
                className: "rounded-none",
                "data-ocid": "admin_coupons.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => addMutation.mutate(),
                disabled: addMutation.isPending || !form.code || !form.discountPercent || !form.maxUses || !form.expiresAt,
                className: "rounded-none bg-primary text-primary-foreground hover:bg-primary/90",
                "data-ocid": "admin_coupons.submit_button",
                children: addMutation.isPending ? "Creating..." : "Create Coupon"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteId !== null,
        onOpenChange: (open) => {
          if (!open) setDeleteId(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogContent,
          {
            className: "rounded-none",
            "data-ocid": "admin_coupons.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display font-black", children: "Delete Coupon?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This will permanently remove the coupon code." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogCancel,
                  {
                    className: "rounded-none",
                    "data-ocid": "admin_coupons.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogAction,
                  {
                    onClick: () => deleteId !== null && deleteMutation.mutate(deleteId),
                    className: "rounded-none bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    "data-ocid": "admin_coupons.confirm_button",
                    children: "Delete"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  AdminCouponsPage as default
};
