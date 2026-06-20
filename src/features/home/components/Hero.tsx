import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../../shared/utils/cn';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[95vh] overflow-hidden bg-black flex items-center justify-center cinematic-grain">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source src="/Vedio/Hero_Section.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Advanced Visual Overlay */}
      <div className="absolute inset-0 z-10">
        {/* subtle dark tint for readability */}
        <div className="absolute inset-0 bg-black/30 backdrop-grayscale-[20%]" />

        {/* gradient for cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

        {/* Soft edge vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.4)]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
          <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter text-white leading-[0.85] select-none">
            UNAPOLOGETIC <br />
            <span className="text-transparent border-text-stroke font-light italic serif text-slate-200">
              Luxury.
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-lg md:text-xl text-white/70 font-medium leading-relaxed tracking-tight">
            Performance wear for modern movement
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
            <button className="group relative px-12 py-5 bg-white text-black text-xs font-black uppercase tracking-[0.3em] rounded-full hover:bg-slate-100 transition-all duration-500 overflow-hidden shadow-2xl shadow-white/10">
              <span className="relative z-10 flex items-center gap-2">
                Get Styled <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-slate-200 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator overlay */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
      </div>
    </section>
  );
};
