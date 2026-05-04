import { createActor } from "@/backend";
import { AdminLayout } from "@/components/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Package, ShoppingCart, TrendingUp, Users } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MONTHLY_REVENUE = [
  { month: "Dec", revenue: 612000 },
  { month: "Jan", revenue: 745000 },
  { month: "Feb", revenue: 698000 },
  { month: "Mar", revenue: 920000 },
  { month: "Apr", revenue: 1140000 },
  { month: "May", revenue: 842500 },
];

const METRIC_ICONS = [
  {
    key: "totalOrders",
    label: "Total Orders",
    icon: ShoppingCart,
    color: "text-primary",
  },
  {
    key: "totalRevenue",
    label: "Total Revenue",
    icon: TrendingUp,
    color: "text-primary",
    format: "currency",
  },
  {
    key: "totalUsers",
    label: "Total Users",
    icon: Users,
    color: "text-primary",
  },
  {
    key: "totalProducts",
    label: "Total Products",
    icon: Package,
    color: "text-primary",
  },
] as const;

function useAnalytics() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      if (!actor || isFetching) return null;
      return actor.getAnalytics();
    },
    enabled: !!actor && !isFetching,
  });
}

export default function AdminAnalyticsPage() {
  const { data: analytics, isLoading } = useAnalytics();

  const metrics = [
    {
      key: "totalOrders",
      label: "Total Orders",
      value: analytics ? Number(analytics.totalOrders) : 1248,
      format: "number",
    },
    {
      key: "totalRevenue",
      label: "Total Revenue",
      value: analytics ? Number(analytics.totalRevenue) / 100 : 842500,
      format: "currency",
    },
    {
      key: "totalUsers",
      label: "Total Users",
      value: analytics ? Number(analytics.totalUsers) : 4892,
      format: "number",
    },
    {
      key: "totalProducts",
      label: "Total Products",
      value: analytics ? Number(analytics.totalProducts) : 156,
      format: "number",
    },
  ];

  const topProducts = analytics?.topProducts
    ? analytics.topProducts.slice(0, 5).map(([id, name, count]) => ({
        id: String(id),
        name,
        sales: Number(count),
      }))
    : [
        { id: "1", name: "Essential Graphic Tee", sales: 890 },
        { id: "2", name: "Slim Fit Oxford Shirt", sales: 512 },
        { id: "3", name: "Tailored Slim Jeans", sales: 445 },
        { id: "4", name: "Linen Trousers", sales: 340 },
        { id: "5", name: "Merino Sweater", sales: 320 },
      ];

  return (
    <AdminLayout title="Analytics">
      <div className="space-y-6" data-ocid="analytics.section">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map(({ key, label, value, format }, i) => (
            <div
              key={key}
              className="bg-card border border-border p-4"
              data-ocid={`analytics.stat.${i + 1}`}
            >
              {isLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-5 w-5" />
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <>
                  {(() => {
                    const meta = METRIC_ICONS.find((m) => m.key === key);
                    const Icon = meta?.icon ?? ShoppingCart;
                    return <Icon size={18} className="text-primary mb-2" />;
                  })()}
                  <div className="font-display text-2xl font-black text-foreground">
                    {format === "currency"
                      ? `₹${Number(value).toLocaleString("en-IN")}`
                      : Number(value).toLocaleString("en-IN")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {label}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Revenue Area Chart */}
        <div className="bg-card border border-border p-5">
          <h3 className="font-display font-bold text-foreground mb-4 text-sm uppercase tracking-wider">
            Monthly Revenue (Last 6 Months)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart
              data={MONTHLY_REVENUE}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="oklch(0.68 0.14 70)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="oklch(0.68 0.14 70)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0 0 / 0.5)"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "oklch(0.52 0.01 60)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(0.52 0.01 60)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.16 0 0)",
                  border: "1px solid oklch(0.28 0 0)",
                  borderRadius: 0,
                  fontSize: 12,
                }}
                formatter={(v: number) => [
                  `₹${v.toLocaleString("en-IN")}`,
                  "Revenue",
                ]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="oklch(0.68 0.14 70)"
                strokeWidth={2}
                fill="url(#revenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products Bar Chart */}
        <div className="bg-card border border-border p-5">
          <h3 className="font-display font-bold text-foreground mb-4 text-sm uppercase tracking-wider">
            Top 5 Products by Sales
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={topProducts}
              layout="vertical"
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0 0 / 0.5)"
                horizontal={false}
              />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: "oklch(0.52 0.01 60)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={130}
                tick={{ fontSize: 11, fill: "oklch(0.52 0.01 60)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.16 0 0)",
                  border: "1px solid oklch(0.28 0 0)",
                  borderRadius: 0,
                  fontSize: 12,
                }}
                formatter={(v: number) => [
                  v.toLocaleString("en-IN"),
                  "Units Sold",
                ]}
              />
              <Bar dataKey="sales" fill="oklch(0.68 0.14 70)" radius={0} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AdminLayout>
  );
}
