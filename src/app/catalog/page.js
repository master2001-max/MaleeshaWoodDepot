"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { products } from "@/data/products";

export default function CatalogPage() {
  const [selectedWoodType, setSelectedWoodType] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [sortBy, setSortBy] = useState("low-high");

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (
          selectedWoodType !== "All" &&
          !product.name.toLowerCase().includes(selectedWoodType.toLowerCase())
        )
          return false;
        if (selectedSize !== "All" && product.size !== selectedSize)
          return false;
        if (product.price < priceRange[0] || product.price > priceRange[1])
          return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "low-high") return a.price - b.price;
        if (sortBy === "high-low") return b.price - a.price;
        return 0;
      });
  }, [selectedWoodType, selectedSize, priceRange, sortBy]);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-primary/20 to-primary/5 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black text-foreground-light dark:text-foreground-dark">
            Our Catalog
          </h1>
          <p className="mt-3 text-lg text-muted-light dark:text-muted-dark">
            Browse our complete collection of premium wood products
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-80 space-y-6">
            <div className="bg-card-light dark:bg-card-dark rounded-xl p-6 shadow-lg sticky top-20">
              <h2 className="text-2xl font-bold text-foreground-light dark:text-foreground-dark mb-6">
                Filters
              </h2>

              {/* Wood Type */}
              <div className="space-y-3 mb-6">
                <label className="block text-sm font-semibold text-foreground-light dark:text-foreground-dark">
                  Wood Type
                </label>
                <select
                  value={selectedWoodType}
                  onChange={(e) => setSelectedWoodType(e.target.value)}
                  className="w-full h-12 rounded-lg border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option>All</option>
                  <option>Teak</option>
                  <option>Mahogany</option>
                  <option>Pine</option>
                  <option>Oak</option>
                  <option>Cedar</option>
                  <option>Maple</option>
                </select>
              </div>

              {/* Size Filter */}
              <div className="space-y-3 mb-6">
                <label className="block text-sm font-semibold text-foreground-light dark:text-foreground-dark">
                  Size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full h-12 rounded-lg border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option>All</option>
                  <option>2x4</option>
                  <option>4x4</option>
                  <option>2x6</option>
                  <option>4x6</option>
                  <option>2x8</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-foreground-light dark:text-foreground-dark">
                  Price Range (Rs.)
                </label>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="1500"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full h-2 bg-subtle-light dark:bg-subtle-dark rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-sm font-medium text-muted-light dark:text-muted-dark">
                    <span>Rs. {priceRange[0]}</span>
                    <span>Rs. {priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSelectedWoodType("All");
                  setSelectedSize("All");
                  setPriceRange([0, 1500]);
                  setSortBy("low-high");
                }}
                className="mt-6 w-full py-3 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-semibold transition-all"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <p className="text-lg font-semibold text-foreground-light dark:text-foreground-dark">
                Showing {filteredProducts.length} products
              </p>
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-muted-light dark:text-muted-dark">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-10 rounded-lg border-2 border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="low-high">Price: Low → High</option>
                  <option value="high-low">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Product Cards (Clickable Whole Card) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/product/${product.slug}`}
                  className="group bg-card-light dark:bg-card-dark rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden bg-subtle-light dark:bg-subtle-dark">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
                      Rs. {product.price}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-foreground-light dark:text-foreground-dark mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-light dark:text-muted-dark mb-4">
                      Size: {product.size}, Length: {product.length}
                    </p>
                    <button className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all transform active:scale-95">
                      Add to Cart
                    </button>
                  </div>
                </Link>
              ))}
            </div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-foreground-light dark:text-foreground-dark mb-2">
                  No products found
                </h3>
                <p className="text-muted-light dark:text-muted-dark">
                  Try adjusting your filters to see more results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
