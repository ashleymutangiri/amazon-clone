import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { StoreProvider } from './context/StoreContext';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors text-slate-900 dark:text-slate-100 font-sans flex flex-col">
        <Navbar />
        <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8">
          <Outlet />
        </main>
        <footer className="bg-slate-800 text-white p-8 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex gap-4 items-center">
               <span className="font-bold text-xl">Za-AMAZON</span>
               <span className="text-slate-400 text-sm">© 2026, Ashley Farai Inc.</span>
            </div>
            <div className="flex gap-4 text-sm text-slate-300">
              <span className="cursor-pointer hover:underline">Conditions of Use</span>
              <span className="cursor-pointer hover:underline">Privacy Notice</span>
            </div>
          </div>
        </footer>
      </div>
    </StoreProvider>
  );
}
