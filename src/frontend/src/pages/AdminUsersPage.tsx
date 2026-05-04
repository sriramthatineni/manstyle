import { createActor } from "@/backend";
import { AdminLayout } from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Eye, Search } from "lucide-react";
import { useState } from "react";

interface BackendUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: bigint;
  addresses: Array<{ fullName: string; city: string; state: string }>;
  wishlist: bigint[];
}

function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendUser[]>({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getAllUsers() as Promise<BackendUser[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export default function AdminUsersPage() {
  const { data: users = [], isLoading } = useAllUsers();
  const [search, setSearch] = useState("");
  const [viewUser, setViewUser] = useState<BackendUser | null>(null);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <AdminLayout title="User Management">
      <div className="space-y-4" data-ocid="admin_users.section">
        {/* Search */}
        <div className="relative max-w-sm">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-none h-9 text-sm"
            data-ocid="admin_users.search_input"
          />
        </div>

        {/* Table */}
        <div className="bg-card border border-border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Name
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden sm:table-cell">
                  Email
                </th>
                <th className="text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Role
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">
                  Joined
                </th>
                <th className="text-right px-4 py-3 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? ["s1", "s2", "s3", "s4", "s5", "s6"].map((sk) => (
                    <tr key={sk} className="border-b border-border">
                      {["c1", "c2", "c3", "c4", "c5"].map((ck) => (
                        <td key={ck} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((user, i) => (
                    <tr
                      key={user.id}
                      className={`border-b border-border last:border-0 ${i % 2 === 1 ? "bg-muted/10" : ""}`}
                      data-ocid={`admin_users.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-foreground">
                          {user.name || "—"}
                        </p>
                        <p className="text-xs text-muted-foreground sm:hidden">
                          {user.email}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                        {user.email}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <Badge
                          className={`text-[10px] rounded-sm px-1.5 capitalize ${
                            user.role === "admin"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                        {new Date(
                          Number(user.createdAt) / 1_000_000,
                        ).toLocaleDateString("en-IN")}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setViewUser(user)}
                          className="rounded-none h-7 px-2 text-xs"
                          data-ocid={`admin_users.view_button.${i + 1}`}
                        >
                          <Eye size={12} className="mr-1" /> View
                        </Button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
          {!isLoading && filtered.length === 0 && (
            <div
              className="py-16 text-center"
              data-ocid="admin_users.empty_state"
            >
              <p className="text-muted-foreground text-sm">No users found.</p>
            </div>
          )}
        </div>
      </div>

      {/* User Detail Sheet */}
      <Sheet
        open={viewUser !== null}
        onOpenChange={(open) => {
          if (!open) setViewUser(null);
        }}
      >
        <SheetContent className="rounded-none" data-ocid="admin_users.sheet">
          <SheetHeader>
            <SheetTitle className="font-display font-black">
              User Details
            </SheetTitle>
          </SheetHeader>
          {viewUser && (
            <div className="mt-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Name
                </p>
                <p className="font-semibold">{viewUser.name || "Not set"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="text-sm">{viewUser.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  User ID
                </p>
                <p className="text-xs font-mono text-muted-foreground break-all">
                  {viewUser.id}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Role
                </p>
                <Badge
                  className={`text-[10px] rounded-sm px-1.5 capitalize ${
                    viewUser.role === "admin"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {viewUser.role}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Joined
                </p>
                <p className="text-sm">
                  {new Date(
                    Number(viewUser.createdAt) / 1_000_000,
                  ).toLocaleDateString("en-IN")}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Saved Addresses
                </p>
                <p className="text-sm">
                  {viewUser.addresses.length} address(es)
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Wishlist Items
                </p>
                <p className="text-sm">{viewUser.wishlist.length} item(s)</p>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </AdminLayout>
  );
}
