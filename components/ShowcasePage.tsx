import React, { useState } from 'react';
import { ShowcasePreset, VideoStyle, CameraMotion } from '../types';
import { SHOWCASE_PRESETS } from '../services/videoService';
import { PlayIcon, HeartIcon, EyeIcon, RepeatIcon, SparklesIcon } from './icons/Icons';

interface ShowcasePageProps {
  onRemixPreset: (preset: {
    prompt: string;
    style: VideoStyle;
    cameraMotion: CameraMotion;
    durationSeconds: number;
    audioMood: string;
    aspectRatio: string;
  }) => void;
}

export const ShowcasePage: React.FC<ShowcasePageProps> = ({ onRemixPreset }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePreview, setActivePreview] = useState<ShowcasePreset | null>(null);
  const [likedPresets, setLikedPresets] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Sci-Fi', 'Fantasy', 'Nature', 'Anime', 'Cinematic', 'Abstract'];

  const filteredPresets = selectedCategory === 'All' 
    ? SHOWCASE_PRESETS 
    : SHOWCASE_PRESETS.filter(p => p.category === selectedCategory);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPresets(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <SparklesIcon className="w-3.5 h-3.5" />
          <span>Curated Community Cinema</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white font-display tracking-tight">
          Explore Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">AI Video Creations</span>
        </h2>
        <p className="text-sm md:text-base text-slate-400">
          Discover breathtaking motion sequences crafted with 3D camera paths, neural latent interpolation, and dynamic lighting. 1-click remix into your studio.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/25 scale-105'
                : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Presets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPresets.map(preset => {
          const isLiked = likedPresets[preset.id];
          return (
            <div
              key={preset.id}
              className="group relative rounded-2xl overflow-hidden bg-slate-900/60 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col"
            >
              {/* Thumbnail Container */}
              <div 
                className="relative aspect-video w-full overflow-hidden cursor-pointer bg-black"
                onClick={() => setActivePreview(preset)}
              >
                <img
                  src={preset.thumbnailUrl}
                  alt={preset.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex items-center justify-center transition-all">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/90 text-black flex items-center justify-center shadow-lg shadow-cyan-500/30 transform group-hover:scale-110 transition-transform">
                    <PlayIcon className="w-5 h-5 ml-0.5" />
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-cyan-400 text-[10px] font-bold border border-cyan-500/30">
                    {preset.style}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-slate-300 text-[10px] font-medium">
                    {preset.cameraMotion}
                  </span>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                  0:0{preset.durationSeconds}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white font-display group-hover:text-cyan-400 transition-colors">
                      {preset.title}
                    </h3>
                    <button
                      onClick={(e) => toggleLike(preset.id, e)}
                      className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${
                        isLiked ? 'text-rose-500' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <HeartIcon className="w-4 h-4" filled={isLiked} />
                    </button>
                  </div>
                  
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {preset.prompt}
                  </p>
                </div>

                {/* Footer / Remix Action */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                    <span className="flex items-center space-x-1">
                      <EyeIcon className="w-3.5 h-3.5" />
                      <span>{preset.views.toLocaleString()}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <HeartIcon className="w-3.5 h-3.5" />
                      <span>{(preset.likes + (isLiked ? 1 : 0)).toLocaleString()}</span>
                    </span>
                  </div>

                  <button
                    onClick={() => onRemixPreset(preset)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-500 hover:text-black text-cyan-400 border border-cyan-500/30 text-xs font-semibold transition-all duration-200 shadow-sm"
                  >
                    <RepeatIcon className="w-3.5 h-3.5" />
                    <span>Remix Preset</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Video Modal Preview */}
      {activePreview && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn"
          onClick={() => setActivePreview(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-[#0c1220] border border-cyan-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Video Player */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                src={activePreview.videoUrl}
                poster={activePreview.thumbnailUrl}
                controls
                autoPlay
                loop
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Info */}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white font-display">{activePreview.title}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 text-xs font-medium border border-cyan-500/30">
                      {activePreview.style}
                    </span>
                    <span className="text-xs text-slate-400">
                      Camera: {activePreview.cameraMotion} • Audio: {activePreview.audioMood}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActivePreview(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-slate-300 bg-slate-900/60 p-4 rounded-xl border border-white/5 font-mono text-xs">
                "{activePreview.prompt}"
              </p>

              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  onClick={() => {
                    const p = activePreview;
                    setActivePreview(null);
                    onRemixPreset(p);
                  }}
                  className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-sm rounded-xl shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-[1.02]"
                >
                  <RepeatIcon className="w-4 h-4" />
                  <span>Open & Edit in Studio Pro</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
