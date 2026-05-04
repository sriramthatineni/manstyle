import { redirect } from "@tanstack/react-router";

export const adminBeforeLoad = () => {
  throw redirect({ to: "/admin/analytics" });
};

export default function AdminDashboardPage() {
  return null;
}
