import React from 'react';
import { Github, Twitter, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/80 backdrop-blur-xl pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-black uppercase tracking-widest text-white mb-4">
                Aesthetics
            </h2>
            <p className="text-gray-400 font-mono text-sm max-w-md">
                Exploring the intersection of art, technology, and nostalgia. 
                This project is a tribute to the Vaporwave movement of the early 2010s.
                <br/><br/>
                Made with React & Three.js.
            </p>
        </div>
        
        <div>
            <h3 className="text-vapor-cyan font-mono uppercase mb-4 text-sm">Navigation</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-vapor-pink cursor-pointer transition-colors">Manifesto</li>
                <li className="hover:text-vapor-pink cursor-pointer transition-colors">Gallery</li>
                <li className="hover:text-vapor-pink cursor-pointer transition-colors">Music</li>
                <li className="hover:text-vapor-pink cursor-pointer transition-colors">Contact</li>
            </ul>
        </div>

        <div>
            <h3 className="text-vapor-cyan font-mono uppercase mb-4 text-sm">Connect</h3>
            <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full">
                    <Github size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#1DA1F2] transition-colors p-2 bg-white/5 rounded-full">
                    <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-[#E1306C] transition-colors p-2 bg-white/5 rounded-full">
                    <Instagram size={20} />
                </a>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
        <p className="text-xs text-gray-600 font-mono">
            © 2025 AESTHETICS INC. ALL RIGHTS RESERVED.
        </p>
        <div className="mt-4 md:mt-0 flex space-x-6 text-xs text-gray-600 font-mono">
            <span className="cursor-pointer hover:text-gray-400">PRIVACY</span>
            <span className="cursor-pointer hover:text-gray-400">TERMS</span>
        </div>
      </div>
    </footer>
  );
};