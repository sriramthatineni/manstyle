import Map "mo:core/Map";
import UserTypes "../types/user";
import Common "../types/common";
import UserLib "../lib/user";

mixin (
  users : Map.Map<Common.UserId, UserTypes.User>
) {
  public query func getUser(userId : Common.UserId) : async ?UserTypes.User {
    UserLib.get(users, userId);
  };

  public shared func upsertUser(user : UserTypes.User) : async UserTypes.User {
    UserLib.upsert(users, user);
  };

  public shared func addAddress(userId : Common.UserId, address : UserTypes.Address) : async ?UserTypes.User {
    let user = UserLib.get(users, userId);
    let nextId = switch (user) {
      case null { 1 };
      case (?u) { u.addresses.size() + 1 };
    };
    UserLib.addAddress(users, userId, nextId, address);
  };

  public shared func updateAddress(userId : Common.UserId, address : UserTypes.Address) : async ?UserTypes.User {
    UserLib.updateAddress(users, userId, address);
  };

  public shared func deleteAddress(userId : Common.UserId, addressId : Nat) : async ?UserTypes.User {
    UserLib.deleteAddress(users, userId, addressId);
  };

  public query func getWishlist(userId : Common.UserId) : async [Nat] {
    UserLib.getWishlist(users, userId);
  };

  public shared func addToWishlist(userId : Common.UserId, productId : Nat) : async Bool {
    UserLib.addToWishlist(users, userId, productId);
  };

  public shared func removeFromWishlist(userId : Common.UserId, productId : Nat) : async Bool {
    UserLib.removeFromWishlist(users, userId, productId);
  };

  public query func getAllUsers() : async [UserTypes.User] {
    UserLib.getAll(users);
  };
};
