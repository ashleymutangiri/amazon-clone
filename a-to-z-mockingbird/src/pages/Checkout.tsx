import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export const Checkout = () => {
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zip: '',
    deliveryMethod: 'standard'
  });

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryCost = formData.deliveryMethod === 'express' ? 14.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryCost + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Complete order
      setStep(3);
      clearCart();
    }
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Emtpy</h2>
        <button onClick={() => navigate('/')} className="bg-amber-400 hover:bg-amber-500 font-bold py-2 px-6 rounded text-slate-900">Return to Shop</button>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="bg-white dark:bg-slate-800 p-8 rounded shadow-sm text-center max-w-2xl mx-auto my-10 border-t-8 border-green-500">
         <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
         <h1 className="text-3xl font-bold mb-2">Order placed, thank you!</h1>
         <p className="text-slate-600 dark:text-slate-400 mb-6">Confirmation will be sent to your email.</p>
         
         <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded text-left mb-6">
           <h3 className="font-bold border-b border-gray-200 dark:border-slate-600 pb-2 mb-2">Shipping to:</h3>
           <p>{formData.name}</p>
           <p>{formData.address}</p>
           <p>{formData.city}, {formData.zip}</p>
           <p className="mt-2 text-sm">Delivery: <span className="font-semibold">{formData.deliveryMethod === 'express' ? 'Express (1-2 days)' : 'Standard (3-5 days)'}</span></p>
         </div>

         <button onClick={() => navigate('/')} className="bg-amber-400 hover:bg-amber-500 font-bold py-2 px-8 rounded text-slate-900 transition-colors">
            Continue Shopping
         </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-start">
      <div className="flex-[2] w-full">
         <h1 className="text-3xl font-bold mb-6">Checkout</h1>
         
         <form id="checkout-form" onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 shadow-sm rounded flex flex-col gap-6">
            {/* Step 1: Shipping Address */}
            <div className={`transition-opacity ${step !== 1 && 'opacity-50 pointer-events-none'}`}>
              <h2 className="text-xl font-bold border-b border-gray-200 dark:border-slate-700 pb-2 mb-4">1. Shipping address</h2>
              {step === 1 ? (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1">Full name</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-gray-300 dark:border-slate-600 rounded p-2 bg-transparent focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">Address</label>
                    <input required type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="Street address or P.O. Box" className="w-full border border-gray-300 dark:border-slate-600 rounded p-2 bg-transparent focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-sm font-bold mb-1">City</label>
                      <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full border border-gray-300 dark:border-slate-600 rounded p-2 bg-transparent focus:ring-2 focus:ring-amber-500 outline-none" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-bold mb-1">ZIP Code</label>
                      <input required type="text" name="zip" value={formData.zip} onChange={handleInputChange} className="w-full border border-gray-300 dark:border-slate-600 rounded p-2 bg-transparent focus:ring-2 focus:ring-amber-500 outline-none" />
                    </div>
                  </div>
                  <button type="submit" className="self-start bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-2 rounded-lg mt-2">
                    Use this address
                  </button>
                </div>
              ) : (
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-bold">{formData.name}</p>
                    <p>{formData.address}</p>
                    <p>{formData.city}, {formData.zip}</p>
                  </div>
                  <button type="button" onClick={() => setStep(1)} className="text-sky-600 dark:text-sky-400 hover:underline">Change</button>
                </div>
              )}
            </div>

            {/* Step 2: Shipping Options */}
            <div className={`transition-opacity ${step !== 2 && 'opacity-50 pointer-events-none'}`}>
               <h2 className="text-xl font-bold border-b border-gray-200 dark:border-slate-700 pb-2 mb-4">2. Choose a delivery option</h2>
               {step === 2 && (
                 <div className="flex flex-col gap-3">
                   <label className="flex items-start gap-3 p-3 border border-gray-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer">
                      <input 
                        type="radio" 
                        name="deliveryMethod" 
                        value="standard" 
                        checked={formData.deliveryMethod === 'standard'} 
                        onChange={handleInputChange} 
                        className="mt-1 w-4 h-4 text-amber-500" 
                      />
                      <div>
                        <span className="font-bold text-green-600 dark:text-green-500">Free</span>
                        <p className="text-sm font-bold">Standard Delivery</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Transit time 3-5 days</p>
                      </div>
                   </label>
                   
                   <label className="flex items-start gap-3 p-3 border border-gray-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer">
                      <input 
                        type="radio" 
                        name="deliveryMethod" 
                        value="express" 
                        checked={formData.deliveryMethod === 'express'} 
                        onChange={handleInputChange} 
                        className="mt-1 w-4 h-4 text-amber-500" 
                      />
                      <div>
                        <span className="font-bold text-amber-600 dark:text-amber-500">$14.99</span>
                        <p className="text-sm font-bold">Express Delivery</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Guaranteed in 1-2 days</p>
                      </div>
                   </label>
                 </div>
               )}
            </div>
         </form>
      </div>

      {/* Order Summary Sidebar */}
      <div className="flex-1 w-full bg-white dark:bg-slate-800 p-6 rounded shadow-sm border border-gray-200 dark:border-slate-700 sticky top-24">
         <button 
           type="submit" 
           form="checkout-form"
           className={`w-full font-bold rounded-lg py-3 px-4 shadow-sm transition-colors mb-4 ${step === 2 ? 'bg-amber-400 hover:bg-amber-500 text-slate-900' : 'bg-gray-200 text-gray-500 dark:bg-slate-700 cursor-not-allowed'}`}
           disabled={step !== 2}
         >
            Place your order
         </button>
         
         <p className="text-xs text-center text-slate-600 dark:text-slate-400 border-b border-gray-200 dark:border-slate-700 pb-4 mb-4">
           By placing your order, you agree to A-to-Z Mockingbird's privacy notice and conditions of use.
         </p>

         <h3 className="font-bold text-lg mb-2">Order Summary</h3>
         
         <div className="flex flex-col gap-2 text-sm">
           <div className="flex justify-between">
             <span>Items ({cart.reduce((a,b)=>a+b.quantity,0)}):</span>
             <span>${subtotal.toFixed(2)}</span>
           </div>
           <div className="flex justify-between">
             <span>Shipping & handling:</span>
             <span>${deliveryCost.toFixed(2)}</span>
           </div>
           <div className="flex justify-between">
             <span>Total before tax:</span>
             <span>${(subtotal + deliveryCost).toFixed(2)}</span>
           </div>
           <div className="flex justify-between">
             <span>Estimated tax to be collected:</span>
             <span>${tax.toFixed(2)}</span>
           </div>
         </div>
         
         <div className="flex justify-between items-center text-xl font-bold mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 text-amber-700 dark:text-amber-500">
           <span>Order total:</span>
           <span>${total.toFixed(2)}</span>
         </div>
      </div>
    </div>
  );
};
