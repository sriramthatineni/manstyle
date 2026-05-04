import List "mo:core/List";
import Map "mo:core/Map";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import UserTypes "../types/user";
import Common "../types/common";
import AnalyticsTypes "../types/analytics";
import AnalyticsLib "../lib/analytics";

mixin (
  orders : List.List<OrderTypes.Order>,
  products : List.List<ProductTypes.Product>,
  users : Map.Map<Common.UserId, UserTypes.User>
) {
  public query func getAnalytics() : async AnalyticsTypes.AnalyticsData {
    AnalyticsLib.getAnalytics(orders, products, users);
  };
};
