import React, { useState, useMemo } from 'react';
import { mockProducts, CATEGORIES } from '../data';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const Home = () => {
  const { searchQuery } = useStore();
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  // Optional category filter could be added here, currently just using search and sort

  const filteredAndSortedProducts = useMemo(() => {
    let result = mockProducts;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    switch (sortOption) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 'featured' keeps original order
        break;
    }

    return result;
  }, [searchQuery, sortOption]);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Hero Banner (only show if no search query) */}
      {!searchQuery && (
        <div className="relative w-full h-[200px] md:h-[300px] rounded-lg overflow-hidden shrink-0 mt-2 shadow-sm bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center px-8 md:px-16">
          <div className="relative z-10 text-white max-w-lg">
            <h1 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4">Spring Refresh</h1>
            <p className="text-lg md:text-xl font-medium mb-4">Discover deals on home goods, electronics, and more.</p>
            <button className="bg-white text-emerald-800 font-bold px-6 py-2 transition hover:bg-gray-100 rounded">
              Shop now
            </button>
          </div>
          {/* Subtle patterns/images in BG could go here */}
        </div>
      )}

      {searchQuery && (
        <div className="flex flex-col gap-2 border-b border-slate-200 dark:border-slate-700 pb-4 mb-2">
          <h2 className="text-xl font-bold">
            Results for: <span className="text-amber-600 dark:text-amber-400">"{searchQuery}"</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filteredAndSortedProducts.length} items found
          </p>
        </div>
      )}

      {/* Sorting bar */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-3 rounded shadow-sm relative z-20">
        <span className="text-sm font-medium">
          {searchQuery ? 'Top Results' : 'Explore Featured Products'}
        </span>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm hidden sm:inline text-slate-600 dark:text-slate-300">Sort by:</label>
          <select 
            id="sort"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="text-sm border border-slate-300 dark:border-slate-600 rounded p-1 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:text-white"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Avg. Customer Review</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2">
          {filteredAndSortedProducts.map(currentProduct => (
            <ProductCard key={currentProduct.id} product={currentProduct} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-slate-500 dark:text-slate-400">
           <p className="text-lg">No products found matching your search.</p>
           <p className="text-sm">Try checking your spelling or using more general terms.</p>
        </div>
      )}

    </div>
  );
};
