
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=2000"
          alt="Clean Boat on Water"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <div className="inline-block bg-blue-600 px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6 animate-bounce">
            Mobile Service in Ottawa & Kanata
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Preserve the <span className="text-blue-400">Value</span> of Your Investment.
          </h1>
          <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-lg">
            Professional boat detailing and maintenance tailored for the Ottawa River and Rideau Canal. We come to your dock.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#quote"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg text-center transition-all hover:scale-105 shadow-xl shadow-blue-500/20"
            >
              Get a Free Estimate
            </a>
            <a
              href="#services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg text-center transition-all"
            >
              Our Services
            </a>
          </div>
          
          <div className="mt-12 flex items-center space-x-8 opacity-80">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-blue-400">100%</span>
              <span className="text-sm uppercase tracking-wide">Marine Safe</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-blue-400">Mobile</span>
              <span className="text-sm uppercase tracking-wide">On-Site Service</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
