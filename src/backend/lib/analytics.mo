import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import UserTypes "../types/user";
import Common "../types/common";
import AnalyticsTypes "../types/analytics";

module {
  public func getAnalytics(
    orders : List.List<OrderTypes.Order>,
    products : List.List<ProductTypes.Product>,
    users : Map.Map<Common.UserId, UserTypes.User>
  ) : AnalyticsTypes.AnalyticsData {
    let totalOrders = orders.size();
    let totalRevenue = orders.foldLeft(0 : Nat, func(acc : Nat, o : OrderTypes.Order) : Nat { acc + o.total });
    let totalUsers = users.size();
    let totalProducts = products.toArray().filter(func(p) { p.isActive }).size();

    // Top 5 products by salesCount
    let active = products.toArray().filter(func(p) { p.isActive });
    let sorted = active.sort(func(a, b) {
      if (a.salesCount > b.salesCount) { #less }
      else if (a.salesCount < b.salesCount) { #greater }
      else { #equal }
    });
    let top5 = sorted.sliceToArray(0, 5);
    let topProducts = top5.map(func(p) { (p.id, p.name, p.salesCount) });

    { totalOrders; totalRevenue; totalUsers; totalProducts; topProducts };
  };
};
