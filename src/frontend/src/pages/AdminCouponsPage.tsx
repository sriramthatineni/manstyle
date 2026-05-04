import { createActor } from "@/backend";
import { AdminLayout } from "@/components/AdminLayout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface BackendCoupon {
  id: bigint;
  code: string;
  discountPercent: bigint;
  maxUses: bigint;
  usedCount: bigint;
  isActive: boolean;
  expiresAt: bigint;
}

type CouponForm = {
  code: string;
  discountPercent: string;
  maxUses: string;
  expiresAt: string;
};

const emptyForm = (): CouponForm => ({
  code: "",
  discountPercent: "",
  maxUses: "",
  expiresAt: "",
});

function useCoupons() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendCoupon[]>({
    queryKey: ["admin", "coupons"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getCoupons() as Promise<BackendCoupon[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export default function AdminCouponsPage() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const { data: coupons = [], isLoading } = useCoupons();
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [form, setForm] = useState<CouponForm>(emptyForm());

  const addMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const coupon: BackendCoupon = {
        id: BigInt(0),
        code: form.code.toUpperCase(),
        discountPercent: BigInt(Number(form.discountPercent)),
        maxUses: BigInt(Number(form.maxUses)),
        usedCount: BigInt(0),
        isActive: true,
        expiresAt: BigInt(new Date(form.expiresAt).getTime() * 1_000_000),
      };
      return actor.createCoupon(coupon);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "coupons"] });
      toast.success("Coupon created");
      setModalOpen(false);
      setForm(emptyForm());
    },
    onError: () => toast.error("Failed to create coupon"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (_id: bigint) => {
      toast.error("Delete coupon not implemented in backend");
    },
    onSuccess: () => {
      setDeleteId(null);
    },
  });

  return (
    <AdminLayout title="Coupon Management">
      <div className="space-y-4" data-ocid="admin_coupons.section">
        {/* Toolbar */}
        <div className="flex justify-end">
          <Button
            onClick={() => setModalOpen(true)}
            className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-wider h-9"
            data-ocid="admin_coupons.add_button"
          >
            <Plus size={13} className="mr-1" /> Add Coupon
          </Button>
        </div>

        {/* Table */}
        <div className="bg-card border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Code
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Discount
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Max Uses
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Used
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                  Expires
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
                ? ["sk-r-1", "sk-r-2", "sk-r-3", "sk-r-4"].map((rowKey) => (
                    <tr key={rowKey} className="border-b border-border">
                      {[
                        "sk-c-1",
                        "sk-c-2",
                        "sk-c-3",
                        "sk-c-4",
                        "sk-c-5",
                        "sk-c-6",
                        "sk-c-7",
                      ].map((colKey) => (
                        <td key={colKey} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                : coupons.map((coupon, i) => (
                    <tr
                      key={String(coupon.id)}
                      className={`border-b border-border last:border-0 ${i % 2 === 1 ? "bg-muted/10" : ""}`}
                      data-ocid={`admin_coupons.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono font-bold text-primary tracking-wider">
                          {coupon.code}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-bold">
                        {String(coupon.discountPercent)}%
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden sm:table-cell">
                        {String(coupon.maxUses)}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden sm:table-cell">
                        {String(coupon.usedCount)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                        {new Date(
                          Number(coupon.expiresAt) / 1_000_000,
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Badge
                          className={`text-[10px] rounded-sm px-1.5 ${
                            coupon.isActive
                              ? "bg-green-500/10 text-green-500"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {coupon.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteId(coupon.id)}
                          className="w-7 h-7 flex items-center justify-center border border-border hover:border-destructive hover:text-destructive transition-smooth ml-auto"
                          aria-label="Delete coupon"
                          data-ocid={`admin_coupons.delete_button.${i + 1}`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
          {!isLoading && coupons.length === 0 && (
            <div
              className="py-16 text-center"
              data-ocid="admin_coupons.empty_state"
            >
              <p className="text-muted-foreground text-sm mb-3">
                No coupons yet.
              </p>
              <Button
                onClick={() => setModalOpen(true)}
                variant="outline"
                className="rounded-none text-xs uppercase tracking-wider"
              >
                Create First Coupon
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Add Coupon Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="rounded-none max-w-sm"
          data-ocid="admin_coupons.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display font-black">
              Create Coupon
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Coupon Code
              </Label>
              <Input
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value.toUpperCase() })
                }
                placeholder="e.g. SAVE20"
                className="rounded-none font-mono"
                data-ocid="admin_coupons.code_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Discount %
              </Label>
              <Input
                type="number"
                value={form.discountPercent}
                onChange={(e) =>
                  setForm({ ...form, discountPercent: e.target.value })
                }
                placeholder="e.g. 20"
                className="rounded-none"
                data-ocid="admin_coupons.discount_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Max Uses
              </Label>
              <Input
                type="number"
                value={form.maxUses}
                onChange={(e) => setForm({ ...form, maxUses: e.target.value })}
                placeholder="e.g. 100"
                className="rounded-none"
                data-ocid="admin_coupons.max_uses_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Expires At
              </Label>
              <Input
                type="date"
                value={form.expiresAt}
                onChange={(e) =>
                  setForm({ ...form, expiresAt: e.target.value })
                }
                className="rounded-none"
                data-ocid="admin_coupons.expires_input"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              className="rounded-none"
              data-ocid="admin_coupons.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={() => addMutation.mutate()}
              disabled={
                addMutation.isPending ||
                !form.code ||
                !form.discountPercent ||
                !form.maxUses ||
                !form.expiresAt
              }
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="admin_coupons.submit_button"
            >
              {addMutation.isPending ? "Creating..." : "Create Coupon"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteId(null);
        }}
      >
        <AlertDialogContent
          className="rounded-none"
          data-ocid="admin_coupons.delete_dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display font-black">
              Delete Coupon?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the coupon code.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="rounded-none"
              data-ocid="admin_coupons.cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteId !== null && deleteMutation.mutate(deleteId)
              }
              className="rounded-none bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin_coupons.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
