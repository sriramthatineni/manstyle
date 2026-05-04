import Common "common";

module {
  public type Address = {
    id : Nat;
    fullName : Text;
    phone : Text;
    street : Text;
    city : Text;
    state : Text;
    pincode : Text;
    isDefault : Bool;
  };

  public type User = {
    id : Common.UserId;
    name : Text;
    email : Text;
    role : Text;
    addresses : [Address];
    wishlist : [Nat];
    createdAt : Common.Timestamp;
  };
};
