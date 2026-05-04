module {
  public type AnalyticsData = {
    totalOrders : Nat;
    totalRevenue : Nat;
    totalUsers : Nat;
    totalProducts : Nat;
    topProducts : [(Nat, Text, Nat)];
  };
};
