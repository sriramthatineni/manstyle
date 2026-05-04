import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import Common "../types/common";
import OrderLib "../lib/order";

mixin (
  carts : Map.Map<Common.UserId, OrderTypes.Cart>,
  orders : List.List<OrderTypes.Order>,
  coupons : List.List<OrderTypes.Coupon>,
  products : List.List<ProductTypes.Product>
) {
  public query func getCart(userId : Common.UserId) : async ?OrderTypes.Cart {
    OrderLib.getCart(carts, userId);
  };

  public shared func addToCart(userId : Common.UserId, item : OrderTypes.CartItem) : async OrderTypes.Cart {
    OrderLib.addToCart(carts, userId, item);
  };

  public shared func removeFromCart(userId : Common.UserId, productId : Nat, size : Text, color : Text) : async OrderTypes.Cart {
    OrderLib.removeFromCart(carts, userId, productId, size, color);
  };

  public shared func updateCartQuantity(userId : Common.UserId, productId : Nat, size : Text, color : Text, quantity : Nat) : async OrderTypes.Cart {
    OrderLib.updateCartQuantity(carts, userId, productId, size, color, quantity);
  };

  public shared func clearCart(userId : Common.UserId) : async () {
    OrderLib.clearCart(carts, userId);
  };

  public shared func createOrder(order : OrderTypes.Order) : async OrderTypes.Order {
    // Apply coupon discount if provided
    let (finalTotal, finalDiscount) = switch (order.couponCode) {
      case null { (order.total, order.discount) };
      case (?code) {
        switch (OrderLib.validateCoupon(coupons, code)) {
          case null { (order.total, order.discount) };
          case (?coupon) {
            OrderLib.useCoupon(coupons, code);
            let discountAmt = order.total * coupon.discountPercent / 100;
            let discounted = if (order.total > discountAmt) { order.total - discountAmt } else { 0 };
            (discounted, discountAmt);
          };
        };
      };
    };
    let orderWithTotal = { order with total = finalTotal; discount = finalDiscount };
    let newOrder = OrderLib.create(orders, orders.size() + 1, orderWithTotal);
    // Reduce stock for each item
    for (item in newOrder.items.values()) {
      let found = products.findIndex(func(p) { p.id == item.productId });
      switch (found) {
        case (?idx) {
          let p = products.at(idx);
          let newStock = if (p.stock >= item.quantity) { p.stock - item.quantity } else { 0 };
          products.put(idx, { p with stock = newStock; salesCount = p.salesCount + item.quantity });
        };
        case null {};
      };
    };
    // Clear cart
    OrderLib.clearCart(carts, newOrder.userId);
    newOrder;
  };

  public query func getOrder(id : Nat) : async ?OrderTypes.Order {
    OrderLib.getById(orders, id);
  };

  public query func getUserOrders(userId : Common.UserId) : async [OrderTypes.Order] {
    OrderLib.getByUser(orders, userId);
  };

  public shared func updateOrderStatus(id : Nat, status : Text) : async Bool {
    OrderLib.updateStatus(orders, id, status);
  };

  public query func getAllOrders() : async [OrderTypes.Order] {
    OrderLib.getAll(orders);
  };

  public query func getCoupons() : async [OrderTypes.Coupon] {
    OrderLib.getCoupons(coupons);
  };

  public shared func createCoupon(coupon : OrderTypes.Coupon) : async OrderTypes.Coupon {
    OrderLib.createCoupon(coupons, coupons.size() + 1, coupon);
  };

  public query func validateCoupon(code : Text) : async ?OrderTypes.Coupon {
    OrderLib.validateCoupon(coupons, code);
  };
};
