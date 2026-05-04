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
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface BackendProduct {
  id: bigint;
  name: string;
  description: string;
  price: bigint;
  originalPrice: bigint;
  discount: bigint;
  category: string;
  sizes: string[];
  colors: string[];
  stock: bigint;
  brand: string;
  fabric: string;
  isActive: boolean;
  salesCount: bigint;
  rating: number;
  images: string[];
  createdAt: bigint;
}

const CATEGORIES = [
  "tshirts",
  "shirts",
  "jeans",
  "trousers",
  "hoodies",
  "jackets",
  "ethnic",
  "accessories",
];
const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "28",
  "30",
  "32",
  "34",
  "36",
  "38",
  "40",
  "42",
  "44",
];
const COLORS = [
  "Black",
  "White",
  "Navy",
  "Charcoal",
  "Grey",
  "Beige",
  "Olive",
  "Camel",
  "Blue",
  "Brown",
  "Red",
];

type ProductFormData = {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  discount: string;
  category: string;
  sizes: string[];
  colors: string[];
  stock: string;
  brand: string;
  fabric: string;
  isActive: boolean;
};

const emptyForm = (): ProductFormData => ({
  name: "",
  description: "",
  price: "",
  originalPrice: "",
  discount: "",
  category: "tshirts",
  sizes: [],
  colors: [],
  stock: "",
  brand: "",
  fabric: "",
  isActive: true,
});

function useAdminProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendProduct[]>({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getProducts() as Promise<BackendProduct[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export default function AdminProductsPage() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);
  const { data: products = [], isLoading } = useAdminProducts();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<BackendProduct | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [form, setForm] = useState<ProductFormData>(emptyForm());

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()),
  );

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const base: BackendProduct = {
        id: editProduct?.id ?? BigInt(0),
        name: form.name,
        description: form.description,
        price: BigInt(Math.round(Number(form.price) * 100)),
        originalPrice: BigInt(Math.round(Number(form.originalPrice) * 100)),
        discount: BigInt(Number(form.discount)),
        category: form.category,
        sizes: form.sizes,
        colors: form.colors,
        stock: BigInt(Number(form.stock)),
        brand: form.brand,
        fabric: form.fabric,
        isActive: form.isActive,
        salesCount: editProduct?.salesCount ?? BigInt(0),
        rating: editProduct?.rating ?? 0,
        images: editProduct?.images ?? [],
        createdAt: editProduct?.createdAt ?? BigInt(Date.now()),
      };
      if (editProduct) {
        return actor.updateProduct(base);
      }
      return actor.addProduct(base);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success(editProduct ? "Product updated" : "Product added");
      setModalOpen(false);
    },
    onError: () => toast.error("Failed to save product"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product deleted");
      setDeleteId(null);
    },
    onError: () => toast.error("Failed to delete product"),
  });

  function openAdd() {
    setEditProduct(null);
    setForm(emptyForm());
    setModalOpen(true);
  }

  function openEdit(p: BackendProduct) {
    setEditProduct(p);
    setForm({
      name: p.name,
      description: p.description,
      price: String(Number(p.price) / 100),
      originalPrice: String(Number(p.originalPrice) / 100),
      discount: String(Number(p.discount)),
      category: p.category,
      sizes: p.sizes,
      colors: p.colors,
      stock: String(Number(p.stock)),
      brand: p.brand,
      fabric: p.fabric,
      isActive: p.isActive,
    });
    setModalOpen(true);
  }

  function toggleCheck(list: string[], item: string): string[] {
    return list.includes(item)
      ? list.filter((x) => x !== item)
      : [...list, item];
  }

  return (
    <AdminLayout title="Product Management">
      <div className="space-y-4" data-ocid="admin_products.section">
        {/* Toolbar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-none h-9 text-sm"
              data-ocid="admin_products.search_input"
            />
          </div>
          <Button
            onClick={openAdd}
            className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase tracking-wider h-9 shrink-0"
            data-ocid="admin_products.add_button"
          >
            <Plus size={13} className="mr-1" /> Add Product
          </Button>
        </div>

        {/* Table */}
        <div className="bg-card border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Product
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Category
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Price
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                  Stock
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
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-36" />
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Skeleton className="h-4 w-20" />
                      </td>
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-16 ml-auto" />
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <Skeleton className="h-4 w-10 ml-auto" />
                      </td>
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-12 mx-auto" />
                      </td>
                      <td className="px-4 py-3">
                        <Skeleton className="h-6 w-16 ml-auto" />
                      </td>
                    </tr>
                  ))
                : filtered.map((product, i) => (
                    <tr
                      key={String(product.id)}
                      className={`border-b border-border last:border-0 ${i % 2 === 1 ? "bg-muted/10" : ""}`}
                      data-ocid={`admin_products.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-foreground truncate max-w-[180px]">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {product.brand}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell capitalize text-muted-foreground">
                        {product.category}
                      </td>
                      <td className="px-4 py-3 text-right font-bold">
                        ₹{(Number(product.price) / 100).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3 text-right hidden md:table-cell text-muted-foreground">
                        {String(product.stock)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Badge
                          className={`text-[10px] rounded-sm px-1.5 ${product.isActive ? "bg-green-500/10 text-green-500" : "bg-muted text-muted-foreground"}`}
                        >
                          {product.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 justify-end">
                          <button
                            type="button"
                            onClick={() => openEdit(product)}
                            className="w-7 h-7 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-smooth"
                            aria-label="Edit"
                            data-ocid={`admin_products.edit_button.${i + 1}`}
                          >
                            <Pencil size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteId(product.id)}
                            className="w-7 h-7 flex items-center justify-center border border-border hover:border-destructive hover:text-destructive transition-smooth"
                            aria-label="Delete"
                            data-ocid={`admin_products.delete_button.${i + 1}`}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
          {!isLoading && filtered.length === 0 && (
            <div
              className="py-16 text-center"
              data-ocid="admin_products.empty_state"
            >
              <p className="text-muted-foreground text-sm">
                No products found.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Product Form Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-2xl rounded-none max-h-[90vh] overflow-y-auto"
          data-ocid="admin_products.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display font-black">
              {editProduct ? "Edit Product" : "Add Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
            <div className="space-y-1 sm:col-span-2">
              <Label className="text-xs uppercase tracking-wider">
                Product Name
              </Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-none"
                data-ocid="admin_products.name_input"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label className="text-xs uppercase tracking-wider">
                Description
              </Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="rounded-none resize-none"
                rows={3}
                data-ocid="admin_products.description_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Price (₹)
              </Label>
              <Input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="rounded-none"
                data-ocid="admin_products.price_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Original Price (₹)
              </Label>
              <Input
                type="number"
                value={form.originalPrice}
                onChange={(e) =>
                  setForm({ ...form, originalPrice: e.target.value })
                }
                className="rounded-none"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Discount %
              </Label>
              <Input
                type="number"
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })}
                className="rounded-none"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">Stock</Label>
              <Input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="rounded-none"
                data-ocid="admin_products.stock_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">Brand</Label>
              <Input
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="rounded-none"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">Fabric</Label>
              <Input
                value={form.fabric}
                onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                className="rounded-none"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs uppercase tracking-wider">
                Category
              </Label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full h-9 px-3 text-sm bg-background border border-input rounded-none focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin_products.category_select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1 flex items-center gap-3 pt-5">
              <Switch
                checked={form.isActive}
                onCheckedChange={(v) => setForm({ ...form, isActive: v })}
                data-ocid="admin_products.active_toggle"
              />
              <Label className="text-xs uppercase tracking-wider">Active</Label>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label className="text-xs uppercase tracking-wider">Sizes</Label>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <label
                    key={s}
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={form.sizes.includes(s)}
                      onChange={() =>
                        setForm({ ...form, sizes: toggleCheck(form.sizes, s) })
                      }
                      className="accent-primary"
                    />
                    <span className="text-xs font-medium">{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label className="text-xs uppercase tracking-wider">Colors</Label>
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <label
                    key={c}
                    className="flex items-center gap-1.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={form.colors.includes(c)}
                      onChange={() =>
                        setForm({
                          ...form,
                          colors: toggleCheck(form.colors, c),
                        })
                      }
                      className="accent-primary"
                    />
                    <span className="text-xs font-medium">{c}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              className="rounded-none"
              data-ocid="admin_products.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending}
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="admin_products.save_button"
            >
              {saveMutation.isPending
                ? "Saving..."
                : editProduct
                  ? "Update Product"
                  : "Add Product"}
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
          data-ocid="admin_products.delete_dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display font-black">
              Delete Product?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The product will be removed from the
              store.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="rounded-none"
              data-ocid="admin_products.cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteId !== null && deleteMutation.mutate(deleteId)
              }
              className="rounded-none bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin_products.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}
