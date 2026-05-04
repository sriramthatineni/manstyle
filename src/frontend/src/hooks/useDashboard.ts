import { createActor } from "@/backend";
import type {
  Address as BackendAddress,
  Order,
  Product,
  User,
} from "@/backend.d";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ---- User ----
export function useGetUser(userId: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User | null>({
    queryKey: ["user", userId],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

export function useUpsertUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<User, Error, User>({
    mutationFn: async (user) => {
      if (!actor) throw new Error("Not connected");
      return actor.upsertUser(user);
    },
    onSuccess: (data) => {
      qc.setQueryData(["user", data.id], data);
    },
  });
}

// ---- Orders ----
export function useGetUserOrders(userId: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["orders", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getUserOrders(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

// ---- Wishlist ----
export function useGetWishlist(userId: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint[]>({
    queryKey: ["wishlist", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getWishlist(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

export function useRemoveFromWishlist(userId: string | null) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<boolean, Error, bigint>({
    mutationFn: async (productId) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.removeFromWishlist(userId, productId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["wishlist", userId] });
    },
  });
}

export function useGetProductsByIds(ids: bigint[]) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["wishlist-products", ids.map(String).join(",")],
    queryFn: async () => {
      if (!actor || ids.length === 0) return [];
      const results = await Promise.all(
        ids.map((id) => actor.getProductById(id)),
      );
      return results.filter((p): p is Product => p !== null);
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

// ---- Addresses ----
export function useAddAddress(userId: string | null) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<User | null, Error, BackendAddress>({
    mutationFn: async (address) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.addAddress(userId, address);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    },
  });
}

export function useUpdateAddress(userId: string | null) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<User | null, Error, BackendAddress>({
    mutationFn: async (address) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.updateAddress(userId, address);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    },
  });
}

export function useDeleteAddress(userId: string | null) {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation<User | null, Error, bigint>({
    mutationFn: async (addressId) => {
      if (!actor || !userId) throw new Error("Not connected");
      return actor.deleteAddress(userId, addressId);
    },
    onSuccess: (data) => {
      if (data) qc.setQueryData(["user", userId], data);
    },
  });
}
