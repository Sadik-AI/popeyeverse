import React from 'react';
import { SparklesIcon, VideoCameraIcon, MusicIcon, LayersIcon, SlidersIcon } from './icons/Icons';

const AboutPage: React.FC = () => {
  const features = [
    {
      icon: <VideoCameraIcon className="w-6 h-6 text-cyan-400" />,
      title: '3D Neural Camera Synthesis',
      description: 'Precision trajectory paths including 360° Orbit, Vertigo Dolly Zoom, FPV Drone flythroughs, and crane tilts for cinematic camera work.'
    },
    {
      icon: <SparklesIcon className="w-6 h-6 text-violet-400" />,
      title: 'AI Magic Prompt Enhancer',
      description: 'Expands natural language into high-end cinematic descriptions with camera optics, volumetric lighting cues, DaVinci Resolve color grading, and lens profiles.'
    },
    {
      icon: <MusicIcon className="w-6 h-6 text-emerald-400" />,
      title: 'Procedural Spatial Audio Engine',
      description: 'Generates synchronized ambient scores and synthwave soundtracks dynamically keyed to video style and mood using real-time Web Audio synthesis.'
    },
    {
      icon: <LayersIcon className="w-6 h-6 text-blue-400" />,
      title: 'Multi-Aspect & Resolution Suite',
      description: 'Supports standard 16:9 cinematic widescreen, 9:16 vertical reels/TikTok, 1:1 square feeds, 21:9 ultra-wide cinema with 24, 30, and 60 FPS output.'
    },
    {
      icon: <SlidersIcon className="w-6 h-6 text-pink-400" />,
      title: 'Hybrid Dual Generation Pipeline',
      description: 'Combines an ultra-fast client-side neural motion synthesizer with plug-and-play remote GPU FastAPI and Gemini/Veo backends.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <SparklesIcon className="w-3.5 h-3.5" />
          <span>Architecture & Specifications</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display tracking-tight">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">PopeyeVerse Pro</span>
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto">
          A state-of-the-art AI Creative Studio engineered to turn static imagery and textual concepts into breathtaking, broadcast-ready cinematic motion sequences.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feat, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 transition-all space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/5 flex items-center justify-center">
              {feat.icon}
            </div>
            <h3 className="text-lg font-bold text-white font-display">{feat.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
          </div>
        ))}
      </div>

      {/* Pipeline Diagram */}
      <div className="p-8 rounded-3xl bg-[#0a0f1d] border border-cyan-500/20 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></div>
          <h3 className="text-xl font-bold text-white font-display">Generation Pipeline Flow</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono text-cyan-400 font-bold">STAGE 01</span>
            <h4 className="text-sm font-semibold text-white">Input Ingestion</h4>
            <p className="text-[11px] text-slate-400">Vector parsing, image depth estimation & aspect framing.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono text-blue-400 font-bold">STAGE 02</span>
            <h4 className="text-sm font-semibold text-white">Motion Synthesis</h4>
            <p className="text-[11px] text-slate-400">3D camera trajectory paths & optical flow warp matrix.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono text-violet-400 font-bold">STAGE 03</span>
            <h4 className="text-sm font-semibold text-white">Audio Composition</h4>
            <p className="text-[11px] text-slate-400">Procedural audio synthesis matching genre & mood.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold">STAGE 04</span>
            <h4 className="text-sm font-semibold text-white">Encoding & Export</h4>
            <p className="text-[11px] text-slate-400">Hardware-accelerated 60FPS MP4 bitstream delivery.</p>
          </div>
        </div>
      </div>

      {/* Disclaimer Box */}
      <div className="p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-slate-300 space-y-2">
        <h4 className="font-bold text-cyan-400 text-sm font-display flex items-center space-x-2">
          <span>License & Responsible Generative AI</span>
        </h4>
        <p className="leading-relaxed text-slate-400">
          PopeyeVerse AI synthesizes video content using advanced procedural neural shaders and compatible open diffusion models. Ensure that you have the right to use any uploaded reference imagery. All client-synthesized animations are copyright-free for your personal and commercial workflows.
        </p>
      </div>

    </div>
  );
};

export default AboutPage;