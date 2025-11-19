import React from 'react';
import { ArrowDown, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden">
      {/* CRT Scanline Overlay for Hero */}
      <div className="absolute inset-0 scanlines z-0 opacity-50"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mb-4 relative z-10"
      >
        <span className="inline-block px-3 py-1 text-xs font-mono tracking-[0.3em] text-vapor-cyan border border-vapor-cyan/30 rounded-full bg-vapor-dark/50 backdrop-blur-sm shadow-[0_0_10px_rgba(1,205,254,0.3)]">
          EST. 2025 // SYSTEM READY
        </span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 font-sans font-black text-6xl md:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-vapor-cyan via-vapor-pink to-vapor-purple drop-shadow-[0_0_15px_rgba(255,113,206,0.5)]"
        style={{ textShadow: '4px 4px 0px rgba(5,3,20,0.5), -2px -2px 0px rgba(255,113,206,0.3)' }}
      >
        AESTHETICS
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 mt-6 max-w-2xl text-lg md:text-xl text-gray-300 font-mono tracking-widest"
      >
        R E T U R N &nbsp; T O &nbsp; P A R A D I S E
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="relative z-10 mt-12 flex gap-6"
      >
        <button className="group relative px-8 py-3 font-bold text-white bg-transparent border-2 border-vapor-pink overflow-hidden rounded-none skew-x-[-10deg] transition-all hover:bg-vapor-pink hover:text-vapor-dark hover:shadow-[0_0_20px_#ff71ce]">
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></span>
          <span className="inline-block skew-x-[10deg] uppercase tracking-widest">Enter System</span>
        </button>
        
        <button className="group px-8 py-3 font-bold text-white bg-white/5 border border-white/20 rounded-none skew-x-[-10deg] hover:bg-white/10 transition-all backdrop-blur-sm">
           <span className="inline-block skew-x-[10deg] flex items-center gap-2 uppercase tracking-widest">
             <Play size={16} className="fill-current" />
             Demo
           </span>
        </button>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-vapor-cyan opacity-50 z-10"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};