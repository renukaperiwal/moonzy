import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { products } from "../data";
import { ProductCard } from "./ProductCard";

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get("cat");
  const [activeCategory, setActiveCategory] = useState<string | null>(categoryFilter || "All");

  useEffect(() => {
    setActiveCategory(categoryFilter || "All");
  }, [categoryFilter]);

  const handleFilterChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ cat });
    }
  };

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const categories = ["All", "Millet Puffs", "Millet Chips"];

  return (
    <div className="bg-stone-950 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">THE STASH</h1>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            Stock up for the week (or just tonight). Free shipping on orders over ₹500.
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex bg-stone-900 p-1 rounded-full border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterChange(cat)}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                  activeCategory === cat
                    ? "bg-white text-stone-950 shadow-lg"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
           layout
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.map((product) => (
            <motion.div
               layout
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.9 }}
               transition={{ duration: 0.3 }}
               key={product.id}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
        
        {filteredProducts.length === 0 && (
           <div className="text-center py-20">
              <p className="text-stone-500 text-xl">No snacks found in this category :(</p>
           </div>
        )}
      </div>
    </div>
  );
};
