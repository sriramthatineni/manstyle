import List "mo:core/List";
import Map "mo:core/Map";
import ProductTypes "types/product";
import UserTypes "types/user";
import OrderTypes "types/order";
import Common "types/common";
import ProductApi "mixins/product-api";
import UserApi "mixins/user-api";
import OrderApi "mixins/order-api";
import AnalyticsApi "mixins/analytics-api";
import ProductLib "lib/product";

actor {
  // Product domain state
  let products = List.empty<ProductTypes.Product>();
  let categories = List.empty<ProductTypes.Category>();
  let banners = List.empty<ProductTypes.Banner>();
  let reviews = List.empty<ProductTypes.Review>();

  // User domain state
  let users = Map.empty<Common.UserId, UserTypes.User>();

  // Order domain state
  let carts = Map.empty<Common.UserId, OrderTypes.Cart>();
  let orders = List.empty<OrderTypes.Order>();
  let coupons = List.empty<OrderTypes.Coupon>();

  // Seed initial data on first deploy (when products list is empty)
  if (products.isEmpty()) {
    ignore ProductLib.seedIfEmpty(products, categories, banners, reviews);
  };

  include ProductApi(
    products,
    categories,
    banners,
    reviews
  );

  include UserApi(
    users
  );

  include OrderApi(
    carts,
    orders,
    coupons,
    products
  );

  include AnalyticsApi(
    orders,
    products,
    users
  );
};

