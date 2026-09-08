import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-[#05080f] py-8 text-slate-400 text-xs mt-auto">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Copyright */}
        <div className="flex items-center space-x-3 text-center md:text-left">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-extrabold text-xs">
            P
          </div>
          <div>
            <p className="text-slate-300 font-medium font-display">PopeyeVerse Studio Pro © 2026</p>
            <p className="text-[11px] text-slate-500">Autonomous Neural Video Synthesis & Generative Motion</p>
          </div>
        </div>

        {/* Engine Spec Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-mono">
            Optical Flow 2.5D
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-mono">
            Spatial Audio FX
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-cyan-400 font-mono">
            60 FPS Ready
          </span>
        </div>

        {/* Legal & Notice */}
        <div className="text-center md:text-right text-[11px] text-slate-500">
          <p>Commercial-Safe Open Diffusion Pipelines</p>
          <p className="text-[10px] text-slate-600 mt-0.5">Upload images you own rights to operate with.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;