import Common "common";

module {
  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    originalPrice : Nat;
    discount : Nat;
    category : Text;
    images : [Text];
    sizes : [Text];
    colors : [Text];
    stock : Nat;
    brand : Text;
    fabric : Text;
    isActive : Bool;
    createdAt : Common.Timestamp;
    salesCount : Nat;
    rating : Float;
  };

  public type Category = {
    id : Nat;
    name : Text;
    slug : Text;
    imageUrl : Text;
    displayOrder : Nat;
  };

  public type Banner = {
    id : Nat;
    imageUrl : Text;
    title : Text;
    subtitle : Text;
    ctaText : Text;
    ctaLink : Text;
    isActive : Bool;
    displayOrder : Nat;
  };

  public type Review = {
    id : Nat;
    productId : Nat;
    userId : Common.UserId;
    userName : Text;
    rating : Nat;
    comment : Text;
    createdAt : Common.Timestamp;
  };
};
