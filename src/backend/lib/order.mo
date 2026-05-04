import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import OrderTypes "../types/order";
import Common "../types/common";

module {
  public func getCart(carts : Map.Map<Common.UserId, OrderTypes.Cart>, userId : Common.UserId) : ?OrderTypes.Cart {
    carts.get(userId);
  };

  public func addToCart(carts : Map.Map<Common.UserId, OrderTypes.Cart>, userId : Common.UserId, item : OrderTypes.CartItem) : OrderTypes.Cart {
    let now = Time.now();
    switch (carts.get(userId)) {
      case null {
        let newCart : OrderTypes.Cart = { userId; items = [item]; updatedAt = now };
        carts.add(userId, newCart);
        newCart;
      };
      case (?cart) {
        // Check if same productId+size+color already in cart
        let existing = cart.items.findIndex(func(i : OrderTypes.CartItem) : Bool {
          i.productId == item.productId and i.size == item.size and i.color == item.color
        });
        let newItems = switch (existing) {
          case (?idx) {
            // Increment quantity at matching index
            Array.tabulate(cart.items.size(), func(i) {
              if (i == idx) { { cart.items[i] with quantity = cart.items[i].quantity + item.quantity } }
              else { cart.items[i] }
            });
          };
          case null { cart.items.concat([item]) };
        };
        let updated = { cart with items = newItems; updatedAt = now };
        carts.add(userId, updated);
        updated;
      };
    };
  };

  public func removeFromCart(carts : Map.Map<Common.UserId, OrderTypes.Cart>, userId : Common.UserId, productId : Nat, size : Text, color : Text) : OrderTypes.Cart {
    let now = Time.now();
    switch (carts.get(userId)) {
      case null {
        let empty : OrderTypes.Cart = { userId; items = []; updatedAt = now };
        carts.add(userId, empty);
        empty;
      };
      case (?cart) {
        let newItems = cart.items.filter(func(i : OrderTypes.CartItem) : Bool {
          not (i.productId == productId and i.size == size and i.color == color)
        });
        let updated = { cart with items = newItems; updatedAt = now };
        carts.add(userId, updated);
        updated;
      };
    };
  };

  public func updateCartQuantity(carts : Map.Map<Common.UserId, OrderTypes.Cart>, userId : Common.UserId, productId : Nat, size : Text, color : Text, quantity : Nat) : OrderTypes.Cart {
    let now = Time.now();
    switch (carts.get(userId)) {
      case null {
        let empty : OrderTypes.Cart = { userId; items = []; updatedAt = now };
        carts.add(userId, empty);
        empty;
      };
      case (?cart) {
        let newItems = if (quantity == 0) {
          cart.items.filter(func(i : OrderTypes.CartItem) : Bool {
            not (i.productId == productId and i.size == size and i.color == color)
          });
        } else {
          cart.items.map<OrderTypes.CartItem, OrderTypes.CartItem>(func(item : OrderTypes.CartItem) {
            if (item.productId == productId and item.size == size and item.color == color) {
              { item with quantity }
            } else { item }
          });
        };
        let updated = { cart with items = newItems; updatedAt = now };
        carts.add(userId, updated);
        updated;
      };
    };
  };

  public func clearCart(carts : Map.Map<Common.UserId, OrderTypes.Cart>, userId : Common.UserId) {
    switch (carts.get(userId)) {
      case null {};
      case (?cart) {
        carts.add(userId, { cart with items = []; updatedAt = Time.now() });
      };
    };
  };

  public func create(orders : List.List<OrderTypes.Order>, nextId : Nat, order : OrderTypes.Order) : OrderTypes.Order {
    let now = Time.now();
    let newOrder = { order with id = nextId; createdAt = now; updatedAt = now };
    orders.add(newOrder);
    newOrder;
  };

  public func getById(orders : List.List<OrderTypes.Order>, id : Nat) : ?OrderTypes.Order {
    orders.find(func(o : OrderTypes.Order) : Bool { o.id == id });
  };

  public func getByUser(orders : List.List<OrderTypes.Order>, userId : Common.UserId) : [OrderTypes.Order] {
    orders.toArray().filter(func(o : OrderTypes.Order) : Bool { o.userId == userId });
  };

  public func updateStatus(orders : List.List<OrderTypes.Order>, id : Nat, status : Text) : Bool {
    let found = orders.findIndex(func(o : OrderTypes.Order) : Bool { o.id == id });
    switch (found) {
      case (?idx) {
        let o = orders.at(idx);
        orders.put(idx, { o with status; updatedAt = Time.now() });
        true;
      };
      case null { false };
    };
  };

  public func getAll(orders : List.List<OrderTypes.Order>) : [OrderTypes.Order] {
    orders.toArray();
  };

  public func getCoupons(coupons : List.List<OrderTypes.Coupon>) : [OrderTypes.Coupon] {
    coupons.toArray();
  };

  public func createCoupon(coupons : List.List<OrderTypes.Coupon>, nextId : Nat, coupon : OrderTypes.Coupon) : OrderTypes.Coupon {
    let newCoupon = { coupon with id = nextId };
    coupons.add(newCoupon);
    newCoupon;
  };

  public func validateCoupon(coupons : List.List<OrderTypes.Coupon>, code : Text) : ?OrderTypes.Coupon {
    let now = Time.now();
    coupons.find(func(c : OrderTypes.Coupon) : Bool {
      c.code == code and c.isActive and c.expiresAt > now and c.usedCount < c.maxUses
    });
  };

  // Mark coupon as used (increment usedCount)
  public func useCoupon(coupons : List.List<OrderTypes.Coupon>, code : Text) {
    let found = coupons.findIndex(func(c : OrderTypes.Coupon) : Bool { c.code == code });
    switch (found) {
      case (?idx) {
        let c = coupons.at(idx);
        coupons.put(idx, { c with usedCount = c.usedCount + 1 });
      };
      case null {};
    };
  };
};

