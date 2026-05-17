import React from 'react';
import { Product } from '../data';
import { useStore } from '../context/StoreContext';
import { Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const isLoved = isInWishlist(product.id);

  return (
    <div className="bg-white dark:bg-slate-800 rounded z-10 hover:shadow-xl transition-shadow flex flex-col relative overflow-hidden group">
      <button 
        onClick={() => toggleWishlist(product)}
        className="absolute top-2 right-2 p-2 bg-white/70 dark:bg-slate-900/50 rounded-full hover:bg-white dark:hover:bg-slate-700 transition z-20 backdrop-blur-sm"
        aria-label="Toggle Wishlist"
      >
        <Heart 
          size={20} 
          className={`transition-colors ${isLoved ? 'fill-red-500 text-red-500' : 'text-slate-500 dark:text-slate-300'}`} 
        />
      </button>

      <div className="p-4 flex-1 flex flex-col items-center">
        <div className="w-full h-48 mb-4 relative flex items-center justify-center p-2 bg-white rounded">
           <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-full max-w-full object-contain mix-blend-multiply drop-shadow-sm group-hover:scale-105 transition-transform duration-300" 
            loading="lazy"
          />
        </div>
        
        <div className="w-full text-left flex-1 flex flex-col">
          <Link to={`/product/${product.id}`} className="hover:text-amber-600 dark:hover:text-amber-400">
            <h2 className="text-sm md:text-base font-medium line-clamp-2 md:leading-snug mb-1 text-slate-800 dark:text-slate-200" title={product.title}>
              {product.title}
            </h2>
          </Link>
          
          <div className="flex items-center gap-1 mb-1 mt-auto">
            <div className="flex text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  size={14} 
                  className={i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300 dark:text-slate-600'} 
                />
              ))}
            </div>
            <span className="text-xs text-sky-600 dark:text-sky-400 hover:underline cursor-pointer ml-1">
              {product.ratingCount.toLocaleString()}
            </span>
          </div>

          <div className="flex items-baseline gap-1 my-1">
            <span className="text-xs align-top">$</span>
            <span className="text-2xl font-semibold">{Math.floor(product.price)}</span>
            <span className="text-xs align-top">
              {((product.price % 1) * 100).toFixed(0).padStart(2, '0')}
            </span>
          </div>

          <button 
            onClick={() => addToCart(product, 1)}
            className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-full py-2 px-4 text-sm font-medium transition-colors mt-3 active:scale-[0.98]"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};
