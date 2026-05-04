import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import ProductTypes "../types/product";

module {
  func compareBySalesDesc(a : ProductTypes.Product, b : ProductTypes.Product) : { #less; #equal; #greater } {
    if (a.salesCount > b.salesCount) { #less }
    else if (a.salesCount < b.salesCount) { #greater }
    else { #equal };
  };

  func compareByCreatedDesc(a : ProductTypes.Product, b : ProductTypes.Product) : { #less; #equal; #greater } {
    if (a.createdAt > b.createdAt) { #less }
    else if (a.createdAt < b.createdAt) { #greater }
    else { #equal };
  };

  public func getAll(products : List.List<ProductTypes.Product>) : [ProductTypes.Product] {
    products.toArray().filter(func(p) { p.isActive });
  };

  public func getById(products : List.List<ProductTypes.Product>, id : Nat) : ?ProductTypes.Product {
    products.find(func(p) { p.id == id and p.isActive });
  };

  public func getByCategory(products : List.List<ProductTypes.Product>, category : Text) : [ProductTypes.Product] {
    let lower = category.toLower();
    products.toArray().filter(func(p) { p.isActive and p.category.toLower() == lower });
  };

  public func search(products : List.List<ProductTypes.Product>, term : Text) : [ProductTypes.Product] {
    let lower = term.toLower();
    products.toArray().filter(func(p) {
      p.isActive and (
        p.name.toLower().contains(#text lower) or
        p.description.toLower().contains(#text lower) or
        p.category.toLower().contains(#text lower)
      )
    });
  };

  public func getFeatured(products : List.List<ProductTypes.Product>) : [ProductTypes.Product] {
    let active = products.toArray().filter(func(p) { p.isActive });
    let sorted = active.sort(compareBySalesDesc);
    sorted.sliceToArray(0, 12);
  };

  public func getTrending(products : List.List<ProductTypes.Product>) : [ProductTypes.Product] {
    let active = products.toArray().filter(func(p) { p.isActive });
    let sorted = active.sort(compareBySalesDesc);
    sorted.sliceToArray(0, 8);
  };

  public func getNewArrivals(products : List.List<ProductTypes.Product>) : [ProductTypes.Product] {
    let active = products.toArray().filter(func(p) { p.isActive });
    let sorted = active.sort(compareByCreatedDesc);
    sorted.sliceToArray(0, 8);
  };

  public func getBestSellers(products : List.List<ProductTypes.Product>) : [ProductTypes.Product] {
    let active = products.toArray().filter(func(p) { p.isActive });
    let sorted = active.sort(compareBySalesDesc);
    sorted.sliceToArray(0, 8);
  };

  public func add(products : List.List<ProductTypes.Product>, nextId : Nat, product : ProductTypes.Product) : ProductTypes.Product {
    let newProduct = { product with id = nextId; createdAt = Time.now() };
    products.add(newProduct);
    newProduct;
  };

  public func update(products : List.List<ProductTypes.Product>, product : ProductTypes.Product) : Bool {
    let found = products.findIndex(func(p) { p.id == product.id });
    switch (found) {
      case (?idx) {
        products.put(idx, product);
        true;
      };
      case null { false };
    };
  };

  // Soft delete
  public func remove(products : List.List<ProductTypes.Product>, id : Nat) : Bool {
    let found = products.findIndex(func(p) { p.id == id });
    switch (found) {
      case (?idx) {
        let p = products.at(idx);
        products.put(idx, { p with isActive = false });
        true;
      };
      case null { false };
    };
  };

  public func getAllCategories(categories : List.List<ProductTypes.Category>) : [ProductTypes.Category] {
    categories.toArray();
  };

  public func addCategory(categories : List.List<ProductTypes.Category>, nextId : Nat, category : ProductTypes.Category) : ProductTypes.Category {
    let newCat = { category with id = nextId };
    categories.add(newCat);
    newCat;
  };

  public func getAllBanners(banners : List.List<ProductTypes.Banner>) : [ProductTypes.Banner] {
    banners.toArray().filter(func(b) { b.isActive });
  };

  public func addBanner(banners : List.List<ProductTypes.Banner>, nextId : Nat, banner : ProductTypes.Banner) : ProductTypes.Banner {
    let newBanner = { banner with id = nextId };
    banners.add(newBanner);
    newBanner;
  };

  public func addReview(reviews : List.List<ProductTypes.Review>, nextId : Nat, review : ProductTypes.Review) : ProductTypes.Review {
    let newReview = { review with id = nextId; createdAt = Time.now() };
    reviews.add(newReview);
    newReview;
  };

  public func getProductReviews(reviews : List.List<ProductTypes.Review>, productId : Nat) : [ProductTypes.Review] {
    reviews.toArray().filter(func(r) { r.productId == productId });
  };

  // Computes average rating for a product from reviews list
  public func computeAvgRating(reviews : List.List<ProductTypes.Review>, productId : Nat) : Float {
    let productReviews = reviews.toArray().filter(func(r) { r.productId == productId });
    let count = productReviews.size();
    if (count == 0) { return 0.0 };
    let total = productReviews.foldLeft(0, func(acc, r) { acc + r.rating });
    total.toFloat() / count.toFloat();
  };

  // Seed initial data if products list is empty
  public func seedIfEmpty(
    products : List.List<ProductTypes.Product>,
    categories : List.List<ProductTypes.Category>,
    banners : List.List<ProductTypes.Banner>,
    reviews : List.List<ProductTypes.Review>
  ) : (Nat, Nat, Nat, Nat) {
    if (not products.isEmpty()) {
      return (products.size() + 1, categories.size() + 1, banners.size() + 1, reviews.size() + 1);
    };

    let now = Time.now();

    // Seed categories
    let seedCategories : [ProductTypes.Category] = [
      { id = 1; name = "T-Shirts"; slug = "t-shirts"; imageUrl = "/images/categories/tshirts.jpg"; displayOrder = 1 },
      { id = 2; name = "Shirts"; slug = "shirts"; imageUrl = "/images/categories/shirts.jpg"; displayOrder = 2 },
      { id = 3; name = "Jeans"; slug = "jeans"; imageUrl = "/images/categories/jeans.jpg"; displayOrder = 3 },
      { id = 4; name = "Trousers"; slug = "trousers"; imageUrl = "/images/categories/trousers.jpg"; displayOrder = 4 },
      { id = 5; name = "Hoodies"; slug = "hoodies"; imageUrl = "/images/categories/hoodies.jpg"; displayOrder = 5 },
      { id = 6; name = "Jackets"; slug = "jackets"; imageUrl = "/images/categories/jackets.jpg"; displayOrder = 6 },
      { id = 7; name = "Ethnic Wear"; slug = "ethnic-wear"; imageUrl = "/images/categories/ethnic.jpg"; displayOrder = 7 },
      { id = 8; name = "Accessories"; slug = "accessories"; imageUrl = "/images/categories/accessories.jpg"; displayOrder = 8 }
    ];
    for (cat in seedCategories.values()) { categories.add(cat) };

    // Seed banners
    let seedBanners : [ProductTypes.Banner] = [
      { id = 1; imageUrl = "/images/banners/banner1.jpg"; title = "New Season Arrivals"; subtitle = "Discover the latest men's fashion trends"; ctaText = "Shop Now"; ctaLink = "/products"; isActive = true; displayOrder = 1 },
      { id = 2; imageUrl = "/images/banners/banner2.jpg"; title = "Up to 40% Off"; subtitle = "Limited time sale on premium brands"; ctaText = "View Offers"; ctaLink = "/products?sort=discount"; isActive = true; displayOrder = 2 },
      { id = 3; imageUrl = "/images/banners/banner3.jpg"; title = "Ethnic Wear Collection"; subtitle = "Celebrate every occasion in style"; ctaText = "Explore"; ctaLink = "/products?category=ethnic-wear"; isActive = true; displayOrder = 3 }
    ];
    for (b in seedBanners.values()) { banners.add(b) };

    // Seed products (20+)
    let seedProducts : [ProductTypes.Product] = [
      // T-Shirts
      { id = 1; name = "Classic White Crew Neck"; description = "Essential everyday white t-shirt with soft cotton fabric"; price = 4999; originalPrice = 6999; discount = 28; category = "T-Shirts"; images = ["/images/products/tshirt-white.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["White","Black"]; stock = 45; brand = "StyleMen"; fabric = "100% Premium Cotton"; isActive = true; createdAt = now; salesCount = 320; rating = 4.5 },
      { id = 2; name = "Urban Graphic Tee"; description = "Street-style graphic print on premium cotton blend"; price = 5499; originalPrice = 7499; discount = 26; category = "T-Shirts"; images = ["/images/products/tshirt-graphic.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Black","Navy","Gray"]; stock = 30; brand = "UrbanFit"; fabric = "Cotton-Polyester Blend"; isActive = true; createdAt = now; salesCount = 280; rating = 4.3 },
      { id = 3; name = "Slim Fit Polo"; description = "Premium polo shirt with ribbed collar for a refined look"; price = 6499; originalPrice = 8999; discount = 27; category = "T-Shirts"; images = ["/images/products/polo-navy.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["Navy","White","Black"]; stock = 25; brand = "ClassicMen"; fabric = "Pique Cotton"; isActive = true; createdAt = now; salesCount = 195; rating = 4.6 },
      // Shirts
      { id = 4; name = "Oxford Button-Down Shirt"; description = "Classic Oxford weave shirt perfect for office and casual wear"; price = 8999; originalPrice = 11999; discount = 25; category = "Shirts"; images = ["/images/products/shirt-oxford.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["White","Light Blue","Gray"]; stock = 20; brand = "ClassicMen"; fabric = "100% Oxford Cotton"; isActive = true; createdAt = now; salesCount = 250; rating = 4.7 },
      { id = 5; name = "Linen Summer Shirt"; description = "Breathable linen shirt ideal for warm weather"; price = 7999; originalPrice = 9999; discount = 20; category = "Shirts"; images = ["/images/products/shirt-linen.jpg"]; sizes = ["S","M","L","XL"]; colors = ["White","Olive","Brown"]; stock = 18; brand = "StyleMen"; fabric = "100% Linen"; isActive = true; createdAt = now; salesCount = 175; rating = 4.4 },
      { id = 6; name = "Slim Fit Formal Shirt"; description = "Crisp formal shirt for business meetings and special occasions"; price = 9499; originalPrice = 12999; discount = 26; category = "Shirts"; images = ["/images/products/shirt-formal.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["White","Black","Navy"]; stock = 15; brand = "ClassicMen"; fabric = "Cotton-Stretch Blend"; isActive = true; createdAt = now; salesCount = 210; rating = 4.8 },
      // Jeans
      { id = 7; name = "Slim Fit Dark Wash Jeans"; description = "Modern slim fit jeans with dark wash finish"; price = 12999; originalPrice = 17999; discount = 27; category = "Jeans"; images = ["/images/products/jeans-dark.jpg"]; sizes = ["28","30","32","34","36"]; colors = ["Dark Blue","Black"]; stock = 22; brand = "UrbanFit"; fabric = "98% Cotton 2% Elastane"; isActive = true; createdAt = now; salesCount = 340; rating = 4.6 },
      { id = 8; name = "Regular Fit Classic Jeans"; description = "Timeless regular fit jeans for everyday comfort"; price = 10999; originalPrice = 13999; discount = 21; category = "Jeans"; images = ["/images/products/jeans-classic.jpg"]; sizes = ["28","30","32","34","36","38"]; colors = ["Mid Blue","Gray"]; stock = 28; brand = "ClassicMen"; fabric = "100% Denim Cotton"; isActive = true; createdAt = now; salesCount = 295; rating = 4.5 },
      // Trousers
      { id = 9; name = "Slim Chino Trousers"; description = "Versatile chino trousers for smart-casual looks"; price = 8999; originalPrice = 11499; discount = 21; category = "Trousers"; images = ["/images/products/chino.jpg"]; sizes = ["28","30","32","34","36"]; colors = ["Khaki","Olive","Navy","Black"]; stock = 20; brand = "StyleMen"; fabric = "Cotton-Elastane"; isActive = true; createdAt = now; salesCount = 180; rating = 4.4 },
      { id = 10; name = "Formal Dress Trousers"; description = "Elegant dress trousers for formal occasions"; price = 10499; originalPrice = 13999; discount = 25; category = "Trousers"; images = ["/images/products/formal-trouser.jpg"]; sizes = ["28","30","32","34","36"]; colors = ["Black","Charcoal","Navy"]; stock = 15; brand = "ClassicMen"; fabric = "Wool-Polyester Blend"; isActive = true; createdAt = now; salesCount = 145; rating = 4.6 },
      // Hoodies
      { id = 11; name = "Essential Pullover Hoodie"; description = "Cozy pullover hoodie with kangaroo pocket"; price = 8499; originalPrice = 10999; discount = 22; category = "Hoodies"; images = ["/images/products/hoodie-pullover.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["Black","Gray","Navy"]; stock = 35; brand = "UrbanFit"; fabric = "80% Cotton 20% Polyester"; isActive = true; createdAt = now; salesCount = 265; rating = 4.7 },
      { id = 12; name = "Zip-Up Fleece Hoodie"; description = "Full-zip hoodie with soft fleece lining for extra warmth"; price = 9999; originalPrice = 13999; discount = 28; category = "Hoodies"; images = ["/images/products/hoodie-zip.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Black","Olive","Burgundy"]; stock = 20; brand = "StyleMen"; fabric = "Fleece Cotton Blend"; isActive = true; createdAt = now; salesCount = 220; rating = 4.5 },
      // Jackets
      { id = 13; name = "Slim Fit Bomber Jacket"; description = "Classic bomber jacket with ribbed cuffs and hem"; price = 14999; originalPrice = 19999; discount = 25; category = "Jackets"; images = ["/images/products/jacket-bomber.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["Black","Olive","Navy"]; stock = 12; brand = "UrbanFit"; fabric = "Polyester Twill"; isActive = true; createdAt = now; salesCount = 160; rating = 4.8 },
      { id = 14; name = "Classic Denim Jacket"; description = "Timeless denim jacket for casual outfits"; price = 12999; originalPrice = 16999; discount = 23; category = "Jackets"; images = ["/images/products/jacket-denim.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Dark Blue","Light Blue","Black"]; stock = 15; brand = "ClassicMen"; fabric = "100% Denim Cotton"; isActive = true; createdAt = now; salesCount = 130; rating = 4.5 },
      { id = 15; name = "Leather Biker Jacket"; description = "Premium faux-leather biker jacket for a bold look"; price = 17999; originalPrice = 24999; discount = 28; category = "Jackets"; images = ["/images/products/jacket-leather.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Black","Brown"]; stock = 8; brand = "UrbanFit"; fabric = "Faux Leather"; isActive = true; createdAt = now; salesCount = 95; rating = 4.7 },
      // Ethnic Wear
      { id = 16; name = "Classic Kurta Set"; description = "Elegant cotton kurta with matching pyjama for festive occasions"; price = 11999; originalPrice = 15999; discount = 25; category = "Ethnic Wear"; images = ["/images/products/kurta-set.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["White","Beige","Sky Blue"]; stock = 18; brand = "TraditionWear"; fabric = "Premium Cotton"; isActive = true; createdAt = now; salesCount = 200; rating = 4.8 },
      { id = 17; name = "Embroidered Sherwani"; description = "Luxurious sherwani with intricate embroidery for weddings"; price = 24999; originalPrice = 34999; discount = 28; category = "Ethnic Wear"; images = ["/images/products/sherwani.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Ivory","Gold","Maroon"]; stock = 5; brand = "TraditionWear"; fabric = "Silk Blend"; isActive = true; createdAt = now; salesCount = 55; rating = 4.9 },
      { id = 18; name = "Nehru Jacket"; description = "Classic Nehru collar jacket for a sophisticated ethnic look"; price = 8999; originalPrice = 11999; discount = 25; category = "Ethnic Wear"; images = ["/images/products/nehru-jacket.jpg"]; sizes = ["S","M","L","XL","XXL"]; colors = ["Black","Navy","Maroon"]; stock = 20; brand = "TraditionWear"; fabric = "Blended Fabric"; isActive = true; createdAt = now; salesCount = 120; rating = 4.6 },
      // Accessories
      { id = 19; name = "Leather Belt"; description = "Genuine leather belt with classic buckle"; price = 3999; originalPrice = 5499; discount = 27; category = "Accessories"; images = ["/images/products/belt-leather.jpg"]; sizes = ["S","M","L","XL"]; colors = ["Black","Brown"]; stock = 50; brand = "ClassicMen"; fabric = "Genuine Leather"; isActive = true; createdAt = now; salesCount = 380; rating = 4.4 },
      { id = 20; name = "Woven Canvas Tote"; description = "Durable canvas tote bag for everyday use"; price = 4999; originalPrice = 6999; discount = 28; category = "Accessories"; images = ["/images/products/tote-bag.jpg"]; sizes = ["One Size"]; colors = ["Black","Olive","Gray"]; stock = 30; brand = "UrbanFit"; fabric = "Canvas"; isActive = true; createdAt = now; salesCount = 145; rating = 4.3 },
      { id = 21; name = "Classic Knit Beanie"; description = "Warm knit beanie for cold weather styling"; price = 2999; originalPrice = 3999; discount = 25; category = "Accessories"; images = ["/images/products/beanie.jpg"]; sizes = ["One Size"]; colors = ["Black","Gray","Navy","Olive"]; stock = 40; brand = "StyleMen"; fabric = "Acrylic Knit"; isActive = true; createdAt = now; salesCount = 160; rating = 4.2 }
    ];
    for (p in seedProducts.values()) { products.add(p) };

    // Seed reviews
    let seedReviews : [ProductTypes.Review] = [
      { id = 1; productId = 1; userId = "user-seed-1"; userName = "Rahul M."; rating = 5; comment = "Excellent quality! Fits perfectly."; createdAt = now },
      { id = 2; productId = 4; userId = "user-seed-2"; userName = "Aditya S."; rating = 5; comment = "Love the Oxford weave. Very premium feel."; createdAt = now },
      { id = 3; productId = 7; userId = "user-seed-3"; userName = "Kiran P."; rating = 4; comment = "Great fit and very comfortable."; createdAt = now },
      { id = 4; productId = 11; userId = "user-seed-4"; userName = "Vikram N."; rating = 5; comment = "Super cozy hoodie. Highly recommended!"; createdAt = now },
      { id = 5; productId = 16; userId = "user-seed-5"; userName = "Arjun T."; rating = 5; comment = "Beautiful kurta set. Perfect for festivals."; createdAt = now }
    ];
    for (r in seedReviews.values()) { reviews.add(r) };

    (22, 9, 4, 6);
  };
};
