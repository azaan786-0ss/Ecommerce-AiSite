import React, { useState, useEffect } from 'react';
import { ChevronDown, Zap, Search, ShoppingBag, Menu, X } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { MegaMenu } from './MegaMenu';

const NAV_ITEMS = ['Men', 'Women', 'Kids', 'Latest'];

export const Navbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out",
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 py-3" 
          : "bg-transparent py-6"
      )}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left Section: Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-black flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-12">
            <Zap className="text-white w-5 h-5 fill-current" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900">
            ZEUS <span className="text-slate-400 font-light">UI</span>
          </span>
        </div>

        {/* Center Section: Nav Links */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <div 
              key={item}
              className="relative py-2 group cursor-pointer"
              onMouseEnter={() => setActiveMenu(item)}
            >
              <div className="flex items-center gap-1.5">
                <span className={cn(
                  "text-sm font-semibold tracking-tight transition-colors duration-300",
                  activeMenu === item ? "text-black" : "text-slate-500 hover:text-black"
                )}>
                  {item}
                </span>
                <ChevronDown className={cn(
                  "w-3.5 h-3.5 transition-transform duration-300 text-slate-400",
                  activeMenu === item ? "rotate-180 text-black" : "group-hover:text-black"
                )} />
              </div>
              <div className={cn(
                "absolute bottom-0 left-0 w-full h-0.5 bg-black transition-all duration-300 origin-left scale-x-0 group-hover:scale-x-100",
                activeMenu === item && "scale-x-100"
              )} />
            </div>
          ))}
        </div>

        {/* Right Section: CTA & Icons */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5 text-slate-400">
            <Search className="w-5 h-5 cursor-pointer hover:text-black transition-colors" />
            <div className="relative cursor-pointer hover:text-black transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-black text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                0
              </span>
            </div>
          </div>
          
          <button className="hidden sm:block px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-black/10">
            Book Now
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mega Menu Integration */}
      <MegaMenu 
        isOpen={activeMenu !== null} 
        category={activeMenu} 
      />

      {/* Mobile Navigation Drawer (Simplified) */}
      <div className={cn(
        "lg:hidden fixed inset-0 top-[70px] bg-white z-40 transition-transform duration-500 ease-in-out px-6 py-10",
        mobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <ul className="space-y-8">
          {NAV_ITEMS.map((item) => (
            <li key={item} className="text-2xl font-bold tracking-tight text-slate-900 flex items-center justify-between border-b border-slate-100 pb-4">
              {item}
              <ChevronDown className="-rotate-90 text-slate-300" />
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <button className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest rounded-xl">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
};
