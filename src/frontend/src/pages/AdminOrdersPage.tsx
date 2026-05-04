import { createActor } from "@/backend";
import { AdminLayout } from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface BackendOrder {
  id: bigint;
  userId: string;
  items: Array<{
    productId: bigint;
    size: string;
    color: string;
    quantity: bigint;
  }>;
  address: { fullName: string; city: string; state: string };
  paymentMethod: string;
  status: string;
  total: bigint;
  discount: bigint;
  couponCode?: string;
  createdAt: bigint;
  updatedAt: bigint;
}

const ORDER_STATUSES = [
  "processing",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
] as const;

const STATUS_STYLE: Record<string, string> = {
  processing: "bg-yellow-500/10 text-yellow-500",
  confirmed: "bg-primary/10 text-primary",
  shipped: "bg-blue-500/10 text-blue-500",
  delivered: "bg-green-500/10 text-green-500",
  cancelled: "bg-destructive/10 text-destructive",
};

function useAllOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendOrder[]>({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getAllOrders() as Promise<BackendOrder[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export default function AdminOrdersPage() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const { data: orders = [], isLoading } = useAllOrders();
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<bigint | null>(null);

  const filtered =
    statusFilter === "all"
      ? orders
      : orders.filter((o) => o.status.toLowerCase() === statusFilter);

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
      toast.success("Order status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  return (
    <AdminLayout title="Order Management">
      <div className="space-y-4" data-ocid="admin_orders.section">
        {/* Status Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {["all", ...ORDER_STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold border transition-smooth ${
                statusFilter === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
              }`}
              data-ocid={`admin_orders.filter_${s}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-card border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Order ID
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Customer
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                  Date
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Items
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Total
                </th>
                <th className="text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? ["s1", "s2", "s3", "s4", "s5"].map((sk) => (
                    <tr key={sk} className="border-b border-border">
                      {["c1", "c2", "c3", "c4", "c5", "c6", "c7"].map((ck) => (
                        <td key={ck} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((order, i) => (
                    <>
                      <tr
                        key={String(order.id)}
                        className={`border-b border-border cursor-pointer hover:bg-muted/20 transition-smooth ${
                          i % 2 === 1 ? "bg-muted/10" : ""
                        }`}
                        onClick={() =>
                          setExpandedId(
                            expandedId === order.id ? null : order.id,
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ")
                            setExpandedId(
                              expandedId === order.id ? null : order.id,
                            );
                        }}
                        tabIndex={0}
                        data-ocid={`admin_orders.item.${i + 1}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs font-semibold">
                          #{String(order.id)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                          {order.address.fullName}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                          {new Date(
                            Number(order.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-IN")}
                        </td>
                        <td className="px-4 py-3 text-right hidden sm:table-cell text-muted-foreground">
                          {order.items.length}
                        </td>
                        <td className="px-4 py-3 text-right font-bold">
                          ₹{(Number(order.total) / 100).toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <Badge
                            className={`text-[10px] rounded-sm px-1.5 capitalize ${
                              STATUS_STYLE[order.status.toLowerCase()] ??
                              "bg-muted text-muted-foreground"
                            }`}
                          >
                            {order.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-muted-foreground">
                            {expandedId === order.id ? (
                              <ChevronUp size={14} />
                            ) : (
                              <ChevronDown size={14} />
                            )}
                          </span>
                        </td>
                      </tr>
                      {expandedId === order.id && (
                        <tr
                          key={`expand-${String(order.id)}`}
                          className="bg-muted/5 border-b border-border"
                        >
                          <td colSpan={7} className="px-6 py-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                                  Items
                                </p>
                                {order.items.map((item) => (
                                  <p
                                    key={`${String(item.productId)}-${item.size}-${item.color}`}
                                    className="text-sm"
                                  >
                                    Product #{String(item.productId)} ·{" "}
                                    {item.size} · {item.color} ×{" "}
                                    {String(item.quantity)}
                                  </p>
                                ))}
                              </div>
                              <div>
                                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                                  Update Status
                                </p>
                                <select
                                  value={order.status.toLowerCase()}
                                  onChange={(e) =>
                                    updateStatus.mutate({
                                      id: order.id,
                                      status: e.target.value,
                                    })
                                  }
                                  className="w-full h-9 px-3 text-sm bg-background border border-input rounded-none focus:outline-none focus:ring-1 focus:ring-ring"
                                  data-ocid={`admin_orders.status_select.${i + 1}`}
                                >
                                  {ORDER_STATUSES.map((s) => (
                                    <option key={s} value={s}>
                                      {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
            </tbody>
          </table>
          {!isLoading && filtered.length === 0 && (
            <div
              className="py-16 text-center"
              data-ocid="admin_orders.empty_state"
            >
              <p className="text-muted-foreground text-sm">
                No orders found for this filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
