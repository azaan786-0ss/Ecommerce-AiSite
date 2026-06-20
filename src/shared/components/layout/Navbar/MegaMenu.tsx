import React from 'react';
import { cn } from '../../../utils/cn';

interface MegaMenuProps {
  isOpen: boolean;
  category: string | null;
}

const MENU_DATA: Record<string, { title: string; items: string[] }[]> = {
  Men: [
    { title: 'New Arrivals', items: ['Latest Drops', 'Summer Collection', 'Limited Edition', 'Best Sellers'] },
    { title: 'Clothing', items: ['T-Shirts', 'Shirts', 'Pants', 'Outerwear'] },
    { title: 'Accessories', items: ['Watches', 'Belts', 'Wallets', 'Sunglasses'] },
    { title: 'Footwear', items: ['Sneakers', 'Loafers', 'Boots', 'Sandal'] },
  ],
  Women: [
    { title: 'Trending', items: ['Summer Dresses', 'Luxury Silk', 'Athleisure', 'New Drops'] },
    { title: 'Apparel', items: ['Dresses', 'Tops', 'Skirts', 'Blazers'] },
    { title: 'Bags', items: ['Tote Bags', 'Handbags', 'Clutches', 'Backpacks'] },
    { title: 'Jewelry', items: ['Necklaces', 'Earrings', 'Bracelets', 'Rings'] },
  ],
  Kids: [
    { title: 'Categories', items: ['Boys', 'Girls', 'Baby', 'Teen'] },
    { title: 'Clothing', items: ['Casual', 'Activewear', 'Sleepwear', 'School Wear'] },
  ],
  Latest: [
    { title: 'Collections', items: ['Summer 2024', 'Quiet Luxury', 'Urban Minimalist', 'Artisan Series'] },
    { title: 'Magazine', items: ['Style Guide', 'Behind the Design', 'Sustainability', 'Interviews'] },
  ],
};

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, category }) => {
  if (!isOpen || !category || !MENU_DATA[category]) return null;

  return (
    <div 
      className={cn(
        "absolute left-0 top-full w-full bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-2xl transition-all duration-300 ease-out z-40 transform origin-top",
        isOpen ? "opacity-100 translate-y-0 scale-y-100" : "opacity-0 -translate-y-2 scale-y-95 pointer-events-none"
      )}
    >
      <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-4 gap-8">
        {MENU_DATA[category].map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {section.title}
            </h3>
            <ul className="space-y-3">
              {section.items.map((item, itemIdx) => (
                <li key={itemIdx}>
                  <a 
                    href="#" 
                    className="text-sm font-medium text-slate-600 hover:text-black transition-colors duration-200 block"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {/* Featured Section Bottom */}
      <div className="bg-slate-50/50 border-t border-slate-100 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-xs text-slate-400 font-medium tracking-tight">
            Complimentary shipping on orders over $500
          </p>
          <a href="#" className="text-xs font-bold text-black flex items-center gap-1 hover:underline">
            View All {category} Explorations
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </div>
  );
};
