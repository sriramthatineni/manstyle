import Common "common";
import UserTypes "user";

module {
  public type CartItem = {
    productId : Nat;
    size : Text;
    color : Text;
    quantity : Nat;
  };

  public type Cart = {
    userId : Common.UserId;
    items : [CartItem];
    updatedAt : Common.Timestamp;
  };

  public type Order = {
    id : Nat;
    userId : Common.UserId;
    items : [CartItem];
    address : UserTypes.Address;
    paymentMethod : Text;
    status : Text;
    total : Nat;
    couponCode : ?Text;
    discount : Nat;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type Coupon = {
    id : Nat;
    code : Text;
    discountPercent : Nat;
    maxUses : Nat;
    usedCount : Nat;
    expiresAt : Common.Timestamp;
    isActive : Bool;
  };
};
