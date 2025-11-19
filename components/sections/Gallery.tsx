import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Download, Maximize2 } from 'lucide-react';

const artworks = [
  {
    id: 1,
    title: "HELIOS_BUST",
    ext: ".OBJ",
    subtitle: "大理石の夢",
    img: "https://images.unsplash.com/photo-1574352066332-55a54e8863d9?q=80&w=800&auto=format&fit=crop", // Classical Statue
    category: "RENDER"
  },
  {
    id: 2,
    title: "NEON_NIGHTS",
    ext: ".PNG",
    subtitle: "夜の生活",
    img: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=800&auto=format&fit=crop", // Retro computer/synth
    category: "PHOTO"
  },
  {
    id: 3,
    title: "DATA_LAKE",
    ext: ".WAV",
    subtitle: "データレイク",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop", // Network/Abstract
    category: "AUDIO_VIS"
  },
  {
    id: 4,
    title: "SYSTEM_32",
    ext: ".EXE",
    subtitle: "致命的なエラー",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop", // Circuit Board
    category: "GLITCH"
  },
  {
    id: 5,
    title: "MALL_SOFT",
    ext: ".MP3",
    subtitle: "ショッピング",
    img: "https://images.unsplash.com/photo-1559163263-e31c2a5e1895?q=80&w=800&auto=format&fit=crop", // Pastel Palms
    category: "LIMINAL"
  },
  {
    id: 6,
    title: "VIRTUAL_BEACH",
    ext: ".GIF",
    subtitle: "仮想現実",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", // Abstract fluid
    category: "SCENE"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section className="relative z-10 py-32 px-4 bg-gradient-to-b from-transparent to-vapor-dark/80">
       <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-2 border-vapor-cyan/30 pb-6">
             <div>
                 <h2 className="text-5xl md:text-7xl font-black text-white font-sans italic tracking-tighter drop-shadow-[4px_4px_0px_rgba(185,103,255,0.5)]">
                    ARCHIVE
                 </h2>
                 <p className="text-vapor-cyan font-mono mt-4 tracking-[0.3em] uppercase text-sm">
                    /root/user/images/restored
                 </p>
             </div>
             <div className="mt-8 md:mt-0 text-right">
                 <div className="inline-block bg-vapor-pink/10 border border-vapor-pink text-vapor-pink px-4 py-1 font-mono text-xs animate-pulse">
                    SYNC_COMPLETE
                 </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artworks.map((art) => (
              <GlassCard key={art.id} className="group cursor-pointer hover:border-vapor-cyan/50 transition-all duration-500 hover:-translate-y-2" hoverEffect={false}>
                {/* Window Header */}
                <div className="bg-white/10 p-2 flex justify-between items-center border-b border-white/10">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
                    </div>
                    <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{art.title}{art.ext}</span>
                </div>

                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/3] bg-black">
                    <div className="absolute inset-0 bg-vapor-purple/20 mix-blend-overlay z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-300" />
                    <img 
                        src={art.img} 
                        alt={art.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:contrast-125 filter sepia-[0.3] grayscale-[0.2]"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-20 backdrop-blur-sm">
                        <h3 className="text-2xl font-mono font-bold text-white tracking-widest">{art.subtitle}</h3>
                        <div className="flex gap-4">
                            <button className="p-2 border border-vapor-cyan text-vapor-cyan hover:bg-vapor-cyan hover:text-black transition-colors rounded-none">
                                <Maximize2 size={20} />
                            </button>
                            <button className="p-2 border border-vapor-pink text-vapor-pink hover:bg-vapor-pink hover:text-black transition-colors rounded-none">
                                <Download size={20} />
                            </button>
                        </div>
                    </div>
                    
                    {/* Scanline Effect on Image */}
                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-20"></div>
                </div>

                {/* Card Footer */}
                <div className="p-4 bg-black/20">
                    <div className="flex justify-between items-end">
                        <div>
                            <h3 className="text-lg font-mono font-bold text-white leading-none mb-1">{art.title}</h3>
                            <p className="text-xs font-mono text-gray-400">{art.category}</p>
                        </div>
                        <div className="text-xs font-mono text-vapor-cyan border border-vapor-cyan/30 px-2 py-1">
                            {(Math.random() * 10 + 1).toFixed(1)} MB
                        </div>
                    </div>
                </div>
              </GlassCard>
            ))}
          </div>
       </div>
    </section>
  );
};