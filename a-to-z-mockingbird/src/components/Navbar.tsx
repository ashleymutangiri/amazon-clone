import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Menu, X, User, Sun, Moon } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar = () => {
  const { cart, wishlist, theme, toggleTheme, searchQuery, setSearchQuery } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    navigate('/');
  };

  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50">
      {/* Top Nav */}
      <div className="flex items-center justify-between p-2 md:px-4 h-16">
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            className="md:hidden p-1 hover:bg-slate-800 rounded"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/" className="flex items-center gap-1 font-bold text-xl tracking-tight shrink-0 p-1 border border-transparent hover:border-white rounded">
            <span>Za-Amazon</span>
          </Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-4">
          <form className="flex w-full overflow-hidden rounded-md bg-white text-black" onSubmit={handleSearchSubmit}>
            <input 
              type="text" 
              placeholder="Search products..." 
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="flex-1 px-4 py-2 outline-none text-sm"
            />
            <button className="bg-amber-400 hover:bg-amber-500 px-4 py-2 flex items-center justify-center transition-colors">
              <Search size={20} className="text-slate-900" />
            </button>
          </form>
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-1 md:gap-4">
          <button 
            onClick={toggleTheme} 
            className="p-2 border border-transparent hover:border-white rounded hidden md:flex"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <div className="hidden md:flex flex-col p-2 border border-transparent hover:border-white rounded cursor-pointer leading-tight">
            <span className="text-xs text-gray-300">Hello, sign in</span>
            <span className="text-sm font-bold">Account & Lists</span>
          </div>
          
          <p className="md:hidden p-2 border border-transparent hover:border-white rounded">
            <User size={24} />
          </p>

          <Link to="/wishlist" className="p-2 border border-transparent hover:border-white rounded flex items-center gap-1 relative">
            <Heart size={24} className="text-white" />
            <span className="hidden md:inline font-bold">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 md:right-auto md:-top-1 md:left-4 bg-amber-500 text-slate-900 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="p-2 border border-transparent hover:border-white rounded flex items-center relative">
            <div className="relative flex items-center">
              <ShoppingCart size={28} />
              <span className="absolute -top-1 -right-2 bg-amber-500 text-slate-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </div>
            <span className="hidden md:inline font-bold ml-3 mt-2">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden bg-slate-800 p-2 border-t border-slate-700">
        <form className="flex w-full overflow-hidden rounded-md bg-white text-black" onSubmit={handleSearchSubmit}>
          <input 
            type="text" 
            placeholder="Search..." 
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="flex-1 px-3 py-2 outline-none text-sm"
          />
          <button className="bg-amber-400 hover:bg-amber-500 px-4 py-2 flex items-center justify-center transition-colors">
            <Search size={20} className="text-slate-900" />
          </button>
        </form>
      </div>

      {/* Categories Nav */}
      <div className="bg-slate-800 px-4 py-1 text-sm flex gap-4 overflow-x-auto whitespace-nowrap hide-scrollbar border-t border-slate-700 md:border-t-0">
        <button className="flex items-center gap-1 font-bold">
          <Menu size={16} /> All
        </button>
        <span className="cursor-pointer hover:border-white border border-transparent px-1 rounded transition-colors hidden md:inline">Today's Deals</span>
        <span className="cursor-pointer hover:border-white border border-transparent px-1 rounded transition-colors">Electronics</span>
        <span className="cursor-pointer hover:border-white border border-transparent px-1 rounded transition-colors">Home</span>
        <span className="cursor-pointer hover:border-white border border-transparent px-1 rounded transition-colors">Books</span>
        <span className="cursor-pointer hover:border-white border border-transparent px-1 rounded transition-colors">Fashion</span>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 bg-slate-900 w-full h-screen z-40 p-4 flex flex-col gap-4 border-t border-slate-700 md:hidden">
          <button 
            onClick={() => { toggleTheme(); setIsMobileMenuOpen(false); }}
            className="flex items-center gap-2 p-2 w-full text-left"
          >
           {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
           Toggle Theme
          </button>
          <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 p-2">
            <Heart size={20} /> Wishlist ({wishlist.length})
          </Link>
          <div className="border-t border-slate-700 my-2 pt-2 text-slate-400 font-bold px-2">Categories</div>
          <span className="px-4 py-2 hover:bg-slate-800">Electronics</span>
          <span className="px-4 py-2 hover:bg-slate-800">Home</span>
          <span className="px-4 py-2 hover:bg-slate-800">Books</span>
          <span className="px-4 py-2 hover:bg-slate-800">Fashion</span>
        </div>
      )}
    </header>
  );
};
