import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Monitor, Disc, Globe, Cpu } from 'lucide-react';

const features = [
  {
    icon: <Monitor className="w-8 h-8 text-vapor-cyan" />,
    title: "Digital Decay",
    desc: "Embrace the glitches of a forgotten future. The imperfections of analog technology translated into digital dreams."
  },
  {
    icon: <Disc className="w-8 h-8 text-vapor-pink" />,
    title: "Mallsoft Audio",
    desc: "Echoing saxophones and slowed-down elevator music. An auditory hallucination of 80s consumerism."
  },
  {
    icon: <Globe className="w-8 h-8 text-vapor-purple" />,
    title: "Global Village",
    desc: "A borderless world connected by early internet utopianism and neon-soaked virtual landscapes."
  },
  {
    icon: <Cpu className="w-8 h-8 text-green-400" />,
    title: "Retro Hardware",
    desc: "Worship of obsolete technology. Cathode ray tubes, floppy disks, and the brutalism of beige plastic."
  }
];

export const About: React.FC = () => {
  return (
    <section className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
          <span className="text-vapor-pink">Philosophy</span> of the <span className="text-vapor-cyan">Grid</span>
        </h2>
        <div className="h-1 w-32 mx-auto bg-gradient-to-r from-vapor-cyan via-vapor-purple to-vapor-pink" />
        <p className="mt-8 text-gray-300 max-w-2xl mx-auto font-mono leading-relaxed">
          Vaporwave is not just an art style; it is a satire of corporate capitalism and a nostalgic longing for a past that never existed. It is the ghost in the machine.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <GlassCard key={i} className="p-6 flex flex-col items-center text-center group">
            <div className="mb-4 p-4 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-300 border border-white/10">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-sans uppercase tracking-wide">{f.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed font-mono">
              {f.desc}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};