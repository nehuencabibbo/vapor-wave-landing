import React from 'react';
import { VaporScene } from './components/3d/VaporScene';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { Footer } from './components/Footer';
import { Menu, Music } from 'lucide-react';
import { useProgress } from '@react-three/drei';

const LoadingScreen = () => {
  const { active, progress } = useProgress();
  
  if (!active && progress === 100) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050314] text-vapor-pink font-mono text-xl transition-opacity duration-1000 ${!active ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-vapor-cyan border-t-transparent rounded-full animate-spin"></div>
        <span className="animate-pulse">LOADING REALITY... {Math.round(progress)}%</span>
      </div>
    </div>
  );
};

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm bg-black/20 border-b border-white/5">
     <div className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
        <div className="w-3 h-3 bg-vapor-pink rounded-full animate-pulse"></div>
        VAPOR<span className="text-vapor-cyan">WAVE</span>
     </div>
     
     <div className="hidden md:flex gap-8 font-mono text-sm text-gray-300">
        <a href="#" className="hover:text-vapor-pink transition-colors">HOME</a>
        <a href="#" className="hover:text-vapor-pink transition-colors">ABOUT</a>
        <a href="#" className="hover:text-vapor-pink transition-colors">GALLERY</a>
     </div>

     <div className="flex gap-4">
        <button className="p-2 text-white hover:text-vapor-cyan transition-colors">
            <Music size={20} />
        </button>
        <button className="md:hidden p-2 text-white hover:text-vapor-cyan transition-colors">
            <Menu size={20} />
        </button>
     </div>
  </nav>
)

function App() {
  return (
    <main className="relative w-full min-h-screen bg-vapor-dark text-white selection:bg-vapor-pink selection:text-black">
      <LoadingScreen />
      
      {/* 3D Background */}
      <VaporScene />

      <Navbar />

      {/* Scrollable Content */}
      <div className="relative z-10">
        <Hero />
        <div className="relative">
            {/* Gradient fades to blend sections */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-vapor-dark/50 pointer-events-none" />
            <About />
            <Gallery />
            <Footer />
        </div>
      </div>
    </main>
  );
}

export default App;