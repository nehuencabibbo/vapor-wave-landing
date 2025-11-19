import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", hoverEffect = true }) => {
  return (
    <div className={`
      relative overflow-hidden 
      bg-vapor-dark/40 backdrop-blur-md border border-white/10 
      shadow-[0_0_15px_rgba(185,103,255,0.05)]
      transition-all duration-300 ease-out
      ${hoverEffect ? 'hover:shadow-[0_0_30px_rgba(1,205,254,0.2)] hover:border-vapor-cyan/40 hover:-translate-y-1' : ''}
      ${className}
    `}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};