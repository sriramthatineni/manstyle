import Map "mo:core/Map";
import Time "mo:core/Time";
import UserTypes "../types/user";
import Common "../types/common";

module {
  public func get(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId) : ?UserTypes.User {
    users.get(userId);
  };

  public func getOrCreate(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId) : UserTypes.User {
    switch (users.get(userId)) {
      case (?u) { u };
      case null {
        let newUser : UserTypes.User = {
          id = userId;
          name = "";
          email = "";
          role = "customer";
          addresses = [];
          wishlist = [];
          createdAt = Time.now();
        };
        users.add(userId, newUser);
        newUser;
      };
    };
  };

  public func upsert(users : Map.Map<Common.UserId, UserTypes.User>, user : UserTypes.User) : UserTypes.User {
    users.add(user.id, user);
    user;
  };

  public func addAddress(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId, nextId : Nat, address : UserTypes.Address) : ?UserTypes.User {
    let u = getOrCreate(users, userId);
    let newAddr = { address with id = nextId };
    // If default, clear other defaults
    let updatedAddrs = if (newAddr.isDefault) {
      u.addresses.map(func(a : UserTypes.Address) : UserTypes.Address { { a with isDefault = false } })
        .concat([newAddr]);
    } else {
      u.addresses.concat([newAddr]);
    };
    let updated = { u with addresses = updatedAddrs };
    users.add(userId, updated);
    ?updated;
  };

  public func updateAddress(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId, address : UserTypes.Address) : ?UserTypes.User {
    switch (users.get(userId)) {
      case null { null };
      case (?u) {
        let updatedAddrs = if (address.isDefault) {
          u.addresses.map(func(a : UserTypes.Address) : UserTypes.Address {
            if (a.id == address.id) { address }
            else { { a with isDefault = false } }
          });
        } else {
          u.addresses.map(func(a : UserTypes.Address) : UserTypes.Address {
            if (a.id == address.id) { address } else { a }
          });
        };
        let updated = { u with addresses = updatedAddrs };
        users.add(userId, updated);
        ?updated;
      };
    };
  };

  public func deleteAddress(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId, addressId : Nat) : ?UserTypes.User {
    switch (users.get(userId)) {
      case null { null };
      case (?u) {
        let updatedAddrs = u.addresses.filter(func(a) { a.id != addressId });
        let updated = { u with addresses = updatedAddrs };
        users.add(userId, updated);
        ?updated;
      };
    };
  };

  public func getWishlist(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId) : [Nat] {
    switch (users.get(userId)) {
      case null { [] };
      case (?u) { u.wishlist };
    };
  };

  public func addToWishlist(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId, productId : Nat) : Bool {
    let u = getOrCreate(users, userId);
    // Deduplicate
    if (u.wishlist.find(func(id) { id == productId }) != null) {
      return false; // already in wishlist
    };
    let updated = { u with wishlist = u.wishlist.concat([productId]) };
    users.add(userId, updated);
    true;
  };

  public func removeFromWishlist(users : Map.Map<Common.UserId, UserTypes.User>, userId : Common.UserId, productId : Nat) : Bool {
    switch (users.get(userId)) {
      case null { false };
      case (?u) {
        let updated = { u with wishlist = u.wishlist.filter(func(id) { id != productId }) };
        users.add(userId, updated);
        true;
      };
    };
  };

  public func getAll(users : Map.Map<Common.UserId, UserTypes.User>) : [UserTypes.User] {
    users.values().toArray();
  };
};
