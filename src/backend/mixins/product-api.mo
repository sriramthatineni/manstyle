import List "mo:core/List";
import ProductTypes "../types/product";
import ProductLib "../lib/product";

mixin (
  products : List.List<ProductTypes.Product>,
  categories : List.List<ProductTypes.Category>,
  banners : List.List<ProductTypes.Banner>,
  reviews : List.List<ProductTypes.Review>
) {
  public query func getProducts() : async [ProductTypes.Product] {
    ProductLib.getAll(products);
  };

  public query func getProductById(id : Nat) : async ?ProductTypes.Product {
    ProductLib.getById(products, id);
  };

  public query func getProductsByCategory(category : Text) : async [ProductTypes.Product] {
    ProductLib.getByCategory(products, category);
  };

  public query func searchProducts(term : Text) : async [ProductTypes.Product] {
    ProductLib.search(products, term);
  };

  public query func getFeaturedProducts() : async [ProductTypes.Product] {
    ProductLib.getFeatured(products);
  };

  public query func getTrendingProducts() : async [ProductTypes.Product] {
    ProductLib.getTrending(products);
  };

  public query func getNewArrivals() : async [ProductTypes.Product] {
    ProductLib.getNewArrivals(products);
  };

  public query func getBestSellers() : async [ProductTypes.Product] {
    ProductLib.getBestSellers(products);
  };

  public shared func addProduct(product : ProductTypes.Product) : async ProductTypes.Product {
    let id = products.size() + 1;
    ProductLib.add(products, id, product);
  };

  public shared func updateProduct(product : ProductTypes.Product) : async Bool {
    ProductLib.update(products, product);
  };

  public shared func deleteProduct(id : Nat) : async Bool {
    ProductLib.remove(products, id);
  };

  public query func getCategories() : async [ProductTypes.Category] {
    ProductLib.getAllCategories(categories);
  };

  public shared func addCategory(category : ProductTypes.Category) : async ProductTypes.Category {
    let id = categories.size() + 1;
    ProductLib.addCategory(categories, id, category);
  };

  public query func getBanners() : async [ProductTypes.Banner] {
    ProductLib.getAllBanners(banners);
  };

  public shared func addBanner(banner : ProductTypes.Banner) : async ProductTypes.Banner {
    let id = banners.size() + 1;
    ProductLib.addBanner(banners, id, banner);
  };

  public shared func addReview(review : ProductTypes.Review) : async ProductTypes.Review {
    let id = reviews.size() + 1;
    let newReview = ProductLib.addReview(reviews, id, review);
    // Update product rating
    let avgRating = ProductLib.computeAvgRating(reviews, newReview.productId);
    let found = products.findIndex(func(p) { p.id == newReview.productId });
    switch (found) {
      case (?idx) {
        let p = products.at(idx);
        products.put(idx, { p with rating = avgRating });
      };
      case null {};
    };
    newReview;
  };

  public query func getProductReviews(productId : Nat) : async [ProductTypes.Review] {
    ProductLib.getProductReviews(reviews, productId);
  };
};
