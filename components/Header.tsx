import React from 'react';
import { Page } from '../types';
import { VideoCameraIcon, GalleryIcon, LayersIcon, SettingsIcon } from './icons/Icons';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  vaultCount: number;
  onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  vaultCount,
  onOpenSettings
}) => {
  const navItems = [
    { id: 'studio' as Page, label: 'Studio Pro', icon: <VideoCameraIcon className="w-4 h-4" /> },
    { id: 'showcase' as Page, label: 'Showcase', icon: <GalleryIcon className="w-4 h-4" /> },
    { 
      id: 'vault' as Page, 
      label: 'Vault', 
      icon: <LayersIcon className="w-4 h-4" />,
      badge: vaultCount > 0 ? vaultCount : undefined 
    },
    { id: 'about' as Page, label: 'Engine Specs' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#060911]/85 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentPage('studio')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-violet-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-400/40 transition-all duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#080d1a] rounded-[11px] flex items-center justify-center">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-display text-lg tracking-wider">
                P⚡️
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg md:text-xl text-white font-display tracking-tight group-hover:text-cyan-300 transition-colors">
                PopeyeVerse
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                PRO 2.5
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block tracking-wide">Next-Gen AI Cinema & Motion Engine</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2 bg-slate-900/60 p-1 rounded-xl border border-white/5 shadow-inner">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`relative flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-cyan-950/60 shadow-md border border-cyan-500/30 shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="ml-1.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-cyan-500 text-black">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Status & Controls */}
        <div className="flex items-center space-x-3">
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[11px]">Neural Engine: Online</span>
          </div>

          <button
            onClick={onOpenSettings}
            title="Configure Engine & API"
            className="p-2.5 text-slate-400 hover:text-cyan-400 rounded-xl bg-slate-900/80 border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-950/20 transition-all duration-200"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;