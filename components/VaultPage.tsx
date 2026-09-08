import React, { useState } from 'react';
import { GeneratedVideoItem } from '../types';
import { PlayIcon, DownloadIcon, TrashIcon, HeartIcon, CopyIcon, CheckIcon, VideoCameraIcon } from './icons/Icons';

interface VaultPageProps {
  vaultItems: GeneratedVideoItem[];
  onDelete: (id: string) => void;
  onClearVault: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectVideo: (item: GeneratedVideoItem) => void;
}

export const VaultPage: React.FC<VaultPageProps> = ({
  vaultItems,
  onDelete,
  onClearVault,
  onToggleFavorite,
  onSelectVideo
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = vaultItems.filter(item => {
    const matchesSearch = item.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.style.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFav = onlyFavorites ? item.isFavorite : true;
    return matchesSearch && matchesFav;
  });

  const handleCopyPrompt = (id: string, prompt: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header & Stats Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div>
          <h2 className="text-3xl font-extrabold text-white font-display">
            Creation <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Vault & History</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Access, replay, and manage your local gallery of AI generated video sequences.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center space-x-3">
          <div className="px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <span className="block text-xl font-bold text-cyan-400 font-mono">{vaultItems.length}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Creations</span>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <span className="block text-xl font-bold text-violet-400 font-mono">
              {vaultItems.filter(i => i.isFavorite).length}
            </span>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Favorites</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Search by prompt, style, or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 text-sm bg-slate-900/80 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-slate-500 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              onlyFavorites 
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm'
                : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            <HeartIcon className="w-4 h-4" filled={onlyFavorites} />
            <span>Favorites Only</span>
          </button>

          {vaultItems.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your local video vault?')) {
                  onClearVault();
                }
              }}
              className="flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900/60 hover:bg-rose-950/40 hover:text-rose-400 text-slate-500 border border-slate-800 text-xs transition-colors"
            >
              <TrashIcon className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 rounded-3xl bg-slate-900/30 border border-dashed border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <VideoCameraIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-display">No Creations Found</h3>
            <p className="text-sm text-slate-400 max-w-sm mt-1">
              {vaultItems.length === 0 
                ? "You haven't generated any videos yet. Head over to Studio Pro to create your first masterpiece!"
                : "No creations match your current search or favorite filter."}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-slate-900/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              {/* Video Player / Thumbnail */}
              <div 
                className="relative aspect-video w-full bg-black cursor-pointer overflow-hidden flex items-center justify-center"
                onClick={() => onSelectVideo(item)}
              >
                <video
                  src={item.videoUrl}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  muted
                  playsInline
                  loop
                  onMouseOver={(e) => (e.target as HTMLVideoElement).play().catch(() => {})}
                  onMouseOut={(e) => (e.target as HTMLVideoElement).pause()}
                />
                
                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent flex items-center justify-center transition-all">
                  <div className="w-10 h-10 rounded-full bg-cyan-500 text-black flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <PlayIcon className="w-4 h-4 ml-0.5" />
                  </div>
                </div>

                <div className="absolute top-2.5 left-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-black/80 text-cyan-400 text-[10px] font-bold border border-cyan-500/30">
                    {item.style}
                  </span>
                </div>

                <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white">
                  0:0{item.durationSeconds}
                </div>
              </div>

              {/* Card Meta & Actions */}
              <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white line-clamp-1 font-display">
                      {item.title || 'Untitled Creation'}
                    </h4>
                    <button
                      onClick={() => onToggleFavorite(item.id)}
                      className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${
                        item.isFavorite ? 'text-rose-500' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <HeartIcon className="w-4 h-4" filled={item.isFavorite} />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 font-sans">
                    {item.prompt}
                  </p>
                </div>

                {/* Bottom Bar */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => handleCopyPrompt(item.id, item.prompt, e)}
                      title="Copy Prompt"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                    >
                      {copiedId === item.id ? <CheckIcon className="w-3.5 h-3.5 text-cyan-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
                    </button>

                    <a
                      href={item.videoUrl}
                      download={`popeyeverse_${item.id}.mp4`}
                      title="Download Video"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                    >
                      <DownloadIcon className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => onDelete(item.id)}
                      title="Delete from Vault"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 transition-colors"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
