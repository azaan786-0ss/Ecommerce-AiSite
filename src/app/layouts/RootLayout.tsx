import React from 'react';
import { Navbar } from '../../shared/components/layout/Navbar/Navbar';

interface RootLayoutProps {
  children: React.ReactNode;
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar />
      <main className="pt-24 min-h-screen">
        {children}
      </main>
      
      {/* Subtle Luxury Footer Placeholder */}
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-12 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-black tracking-tighter">ZEUS UI</h3>
            <p className="max-w-xs text-sm text-slate-400 font-medium leading-relaxed">
              Crafting experiences that transcend time. Designed for those who value the essence of luxury.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-black w-fit pb-1">Shop</h4>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">Men</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Women</a></li>
                <li><a href="#" className="hover:text-black transition-colors">New arrivals</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-black w-fit pb-1">Support</h4>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li><a href="#" className="hover:text-black transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto px-12 mt-20 pt-8 border-t border-slate-50 flex justify-between items-center">
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">© 2024 Zeus UI. All rights reserved.</p>
          <div className="flex gap-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
             {/* Payment Icons Placeholder */}
             <div className="w-8 h-5 bg-slate-200 rounded" />
             <div className="w-8 h-5 bg-slate-200 rounded" />
             <div className="w-8 h-5 bg-slate-200 rounded" />
          </div>
        </div>
      </footer>
    </div>
  );
};
