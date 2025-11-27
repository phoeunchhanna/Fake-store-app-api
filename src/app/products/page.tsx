"use client";

import { useEffect, useState } from "react";
import ProductGrid from "../components/products_grid";
import { useCart } from "../context/cart_context";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  rating?: { rate: number; count: number };
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        const cats = Array.from(new Set(data.map((p: Product) => p.category))) as string[];
        setCategories(cats);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleAddCart = (product: Product) => {
    addToCart(product);
  };

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="site-main">
      <div className="container">
        {/* Page Header */}
        <div className="products-page-header">
          <h1 className="products-page-title">All Products</h1>
          <p className="products-page-subtitle">
            Discover our complete collection of premium products
          </p>
        </div>

        {/* Category Filter */}
        <div className="category-bar">
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1).replace(/'/g, "'")}
              </option>
            ))}
          </select>
          <span className="product-count">
            {selectedCategory ? (
              <>
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} in {selectedCategory}
              </>
            ) : (
              <>
                Showing all {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              </>
            )}
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-state">
            <p>Error: {error}</p>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <>
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} handleAddCart={handleAddCart} />
            ) : (
              <div className="no-products">
                <p>No products found in this category.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

