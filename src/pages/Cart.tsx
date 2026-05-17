import React from 'react';
import { useStore } from '../context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 p-8 rounded shadow-sm text-center">
        <h2 className="text-2xl font-bold mb-4">Your Amazon Cart is empty.</h2>
        <p className="mb-6 text-slate-600 dark:text-slate-400">Check your Saved for later items below or continue shopping.</p>
        <Link to="/" className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold py-2 px-6 rounded-lg transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-[3] bg-white dark:bg-slate-800 p-6 rounded shadow-sm">
        <div className="flex justify-between items-end border-b border-gray-200 dark:border-slate-700 pb-2 mb-4">
          <h1 className="text-2xl font-bold">Shopping Cart</h1>
          <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:inline">Price</span>
        </div>

        <div className="flex flex-col gap-6">
          {cart.map((item) => (
            <div key={item.product.id} className="flex gap-4 border-b border-gray-200 dark:border-slate-700 pb-6">
              <div className="w-32 h-32 shrink-0 p-2 bg-white rounded flex items-center justify-center">
                <img 
                  src={item.product.image} 
                  alt={item.product.title} 
                  className="max-h-full max-w-full object-contain mix-blend-multiply" 
                />
              </div>
              
              <div className="flex-[2] flex flex-col">
                <Link to={`/product/${item.product.id}`} className="text-lg font-medium text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 line-clamp-2 md:line-clamp-none">
                  {item.product.title}
                </Link>
                <p className="text-sm text-green-600 dark:text-green-500 my-1">In Stock</p>
                
                <div className="flex items-center gap-4 mt-auto pt-4 relative">
                  {/* Quantity selector (+/-) */}
                  <div className="flex items-center bg-gray-100 dark:bg-slate-700 rounded-lg overflow-hidden border border-gray-300 dark:border-slate-600">
                     <button 
                       className="px-3 py-1 text-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-600 transition"
                       onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                     >
                       −
                     </button>
                     <div className="w-10 text-center font-bold text-sm bg-white dark:bg-slate-800 py-1">
                        {item.quantity}
                     </div>
                     <button 
                        className="px-3 py-1 text-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-600 transition"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                     >
                       +
                     </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-sm text-sky-600 dark:text-sky-400 hover:underline border-l border-gray-300 dark:border-slate-600 pl-4"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="flex-1 text-right font-bold text-lg hidden sm:block shrink-0">
                ${(item.product.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-right mt-4 flex items-center justify-end gap-2 text-lg">
           <span>Subtotal ({totalItems} item{totalItems === 1 ? '' : 's'}):</span>
           <span className="font-bold whitespace-nowrap">${subtotal.toFixed(2)}</span>
        </div>

      </div>

      <div className="flex-1">
        <div className="bg-white dark:bg-slate-800 p-6 rounded shadow-sm sticky top-24">
          <div className="flex items-center gap-2 text-lg mb-4">
            <span>Subtotal ({totalItems} item{totalItems === 1 ? '' : 's'}):</span>
            <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-6">
            <input type="checkbox" id="gift" className="w-4 h-4 text-amber-500 rounded border-gray-300 focus:ring-amber-500" />
            <label htmlFor="gift" className="text-sm">This order contains a gift</label>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-full py-2 px-4 shadow-sm font-medium transition-colors mb-4"
          >
            Proceed to checkout
          </button>
          
          <div className="border border-slate-200 dark:border-slate-700 rounded p-4 text-sm flex gap-3 text-slate-600 dark:text-slate-400">
             <div className="font-bold font-serif px-2 bg-slate-100 dark:bg-slate-800 rounded">EMI</div>
             <span>Available. <span className="text-sky-600 hover:underline cursor-pointer">Learn more</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};
