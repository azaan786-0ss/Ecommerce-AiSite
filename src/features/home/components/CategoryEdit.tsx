import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { cn } from '../../../shared/utils/cn';

interface CategoryCardProps {
  title: string;
  image: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  index: number;
  isParallax?: boolean;
  priority?: boolean;
}

const springConfig = { stiffness: 300, damping: 30 };

const CategoryCard: React.FC<CategoryCardProps> = ({ title, image, className, size = 'md', index, isParallax, priority }) => {
  const cardRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, isParallax ? -50 : 0]);
  const yParallaxSmooth = useSpring(yParallax, springConfig);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.1,
        ease: [0.21, 0.45, 0.32, 0.9]
      }}
      style={{ y: isParallax ? yParallaxSmooth : 0 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-slate-100 cursor-pointer aspect-[4/5] md:aspect-auto",
        className
      )}
      role="link"
      aria-label={`Explore ${title} collection`}
    >
      {/* Background Image with Performance Optimization */}
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", ...springConfig }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src={image} 
          alt={title}
          loading={priority ? "eager" : "lazy"}
          className="w-full h-full object-cover"
        />
      </motion.div>
      
      {/* Subtle Bottom-to-Top Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-100" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 flex flex-col items-start gap-3 md:gap-4 z-20">
        <div className="flex items-center gap-3">
          <h3 className={cn(
            "font-black tracking-tighter text-white uppercase leading-none",
            size === 'lg' ? "text-3xl md:text-5xl" : "text-xl md:text-3xl"
          )}>
            {title}
          </h3>
          <motion.div
            whileHover={{ x: 5 }}
            transition={{ type: "spring", ...springConfig }}
          >
            <ArrowRight className="w-5 h-5 text-white/70 stroke-[1.5px]" />
          </motion.div>
        </div>

        {/* Quick Reveal CTA */}
        <div className="overflow-hidden h-6 hidden md:block">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileHover={{ y: -10, opacity: 1 }}
            transition={{ type: "spring", ...springConfig }}
            className="flex items-center gap-2 pointer-events-none"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/90">
              Explore Collection
            </span>
            <div className="w-8 h-[1px] bg-white/40" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export const CategoryEdit: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-32 px-6 md:px-12 bg-[#FDFDFD] overflow-hidden">
      <div className="max-w-[1440px] mx-auto space-y-12 md:space-y-20">
        
        {/* Intro Strip */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl px-2 md:px-0"
        >
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <span className="w-8 h-[1px] bg-black" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
              Exclusive Selection
            </span>
          </div>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-slate-900 leading-[0.9] mb-6 md:mb-8">
            Curated Edits <br />
            <span className="text-slate-400 font-light italic serif">for the Season.</span>
          </h2>
          <p className="text-base md:text-lg text-slate-500 font-medium leading-relaxed tracking-tight max-w-md">
            Explore our architectural silhouettes and refined textures, 
            designed for longevity and the modern wardrobe.
          </p>
        </motion.div>

        {/* Mosaic Grid - Optimized for Mobile (Stack) & Tablet (Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8">
          
          <CategoryCard 
            index={0}
            size="lg"
            priority={true}
            isParallax={true}
            title="Evening Wear"
            image="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1200"
            className="md:col-span-8 md:row-span-2 md:min-h-[600px]"
          />

          <CategoryCard 
            index={1}
            title="Minimalism"
            image="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
            className="md:col-span-4 md:row-span-1 md:min-h-[400px]"
          />

          <CategoryCard 
            index={2}
            title="Essentials"
            image="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800"
            className="md:col-span-4 md:row-span-1 md:min-h-[400px]"
          />

          <CategoryCard 
            index={3}
            title="Accessories"
            image="https://images.unsplash.com/photo-1618333234901-b358a5d21111?auto=format&fit=crop&q=80&w=800"
            className="md:col-span-6 md:row-span-1 md:min-h-[450px]"
          />

          <CategoryCard 
            index={4}
            title="The Lookbook"
            image="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800"
            className="md:col-span-6 md:row-span-1 md:min-h-[450px]"
          />

        </div>
      </div>
    </section>
  );
};
