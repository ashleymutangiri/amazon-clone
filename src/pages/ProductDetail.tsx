import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProducts } from '../data';
import { useStore } from '../context/StoreContext';
import { Star, ArrowLeft } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = mockProducts.find(p => p.id === id);
  const isLoved = product ? isInWishlist(product.id) : false;

  const recommendations = useMemo(() => {
    if (!product) return [];
    return mockProducts
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return <div className="p-8 text-center">Product not found.</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 self-start text-sky-600 dark:text-sky-400 hover:underline">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="bg-white dark:bg-slate-800 p-6 md:p-10 rounded shadow-sm flex flex-col md:flex-row gap-8 lg:gap-12">
        <div className="flex-1 max-w-md mx-auto aspect-square p-4 bg-white rounded flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-full max-w-full object-contain mix-blend-multiply drop-shadow-sm"
          />
        </div>

        <div className="flex-[2] flex flex-col items-start text-left max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-slate-800 dark:text-slate-100">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-slate-700 w-full">
            <div className="flex items-center text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300 dark:text-slate-600'} />
              ))}
            </div>
            <span className="text-sm text-sky-600 dark:text-sky-400">{product.ratingCount.toLocaleString()} ratings</span>
            <span className="text-sm bg-slate-100 dark:bg-slate-700 font-medium px-2 py-1 rounded">Category: {product.category}</span>
          </div>

          <div className="flex items-baseline gap-1 my-2">
            <span className="text-sm align-top">$</span>
            <span className="text-4xl font-semibold">{Math.floor(product.price)}</span>
            <span className="text-sm align-top">{((product.price % 1) * 100).toFixed(0).padStart(2, '0')}</span>
          </div>
          
          <p className="text-green-600 dark:text-green-500 font-medium text-sm mb-6">In Stock</p>

          <p className="text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-auto">
            <button 
              onClick={() => addToCart(product, 1)}
              className="bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-full py-3 px-10 font-bold transition-colors shadow"
            >
              Add to Cart
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className="border border-slate-300 dark:border-slate-600 rounded-full py-3 px-6 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition flex items-center gap-2"
            >
              {isLoved ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="mt-8 border-t border-gray-200 dark:border-slate-700 pt-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-slate-100">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recommendations.map(rec => (
              <ProductCard key={rec.id} product={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
