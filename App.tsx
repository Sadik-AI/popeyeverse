import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import { ShowcasePage } from './components/ShowcasePage';
import { VaultPage } from './components/VaultPage';
import AboutPage from './components/AboutPage';
import { SettingsModal } from './components/SettingsModal';
import { 
  Page, 
  GeneratedVideoItem, 
  AppSettings, 
  VideoStyle, 
  CameraMotion 
} from './types';
import { DEFAULT_SETTINGS } from './services/videoService';

const VAULT_STORAGE_KEY = 'popeyeverse_vault_items';
const SETTINGS_STORAGE_KEY = 'popeyeverse_app_settings';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('studio');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // App Settings
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Vault Items (Local History)
  const [vaultItems, setVaultItems] = useState<GeneratedVideoItem[]>(() => {
    try {
      const saved = localStorage.getItem(VAULT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Remix bridge data
  const [remixData, setRemixData] = useState<{
    prompt: string;
    style: VideoStyle;
    cameraMotion: CameraMotion;
    durationSeconds: number;
    audioMood: string;
    aspectRatio: string;
  } | null>(null);

  // Sync Vault to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vaultItems));
    } catch (e) {
      console.warn('Could not persist vault to localStorage:', e);
    }
  }, [vaultItems]);

  // Sync Settings to LocalStorage
  const handleSaveSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(newSettings));
    } catch (e) {
      console.warn('Could not persist settings to localStorage:', e);
    }
  };

  // Vault Actions
  const handleSaveToVault = (newItem: GeneratedVideoItem) => {
    setVaultItems(prev => [newItem, ...prev]);
  };

  const handleDeleteVaultItem = (id: string) => {
    setVaultItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearVault = () => {
    setVaultItems([]);
  };

  const handleToggleFavorite = (id: string) => {
    setVaultItems(prev => prev.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    ));
  };

  const handleSelectVaultVideo = (item: GeneratedVideoItem) => {
    setRemixData({
      prompt: item.prompt,
      style: item.style,
      cameraMotion: item.cameraMotion,
      durationSeconds: item.durationSeconds,
      audioMood: item.audioMood,
      aspectRatio: item.aspectRatio
    });
    setCurrentPage('studio');
  };

  const handleRemixPreset = (preset: {
    prompt: string;
    style: VideoStyle;
    cameraMotion: CameraMotion;
    durationSeconds: number;
    audioMood: string;
    aspectRatio: string;
  }) => {
    setRemixData(preset);
    setCurrentPage('studio');
  };

  const renderCurrentView = () => {
    switch (currentPage) {
      case 'studio':
        return (
          <HomePage
            settings={settings}
            onSaveToVault={handleSaveToVault}
            remixData={remixData}
            onClearRemix={() => setRemixData(null)}
          />
        );
      case 'showcase':
        return <ShowcasePage onRemixPreset={handleRemixPreset} />;
      case 'vault':
        return (
          <VaultPage
            vaultItems={vaultItems}
            onDelete={handleDeleteVaultItem}
            onClearVault={handleClearVault}
            onToggleFavorite={handleToggleFavorite}
            onSelectVideo={handleSelectVaultVideo}
          />
        );
      case 'about':
        return <AboutPage />;
      default:
        return (
          <HomePage
            settings={settings}
            onSaveToVault={handleSaveToVault}
            remixData={remixData}
            onClearRemix={() => setRemixData(null)}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#060911] text-slate-100 selection:bg-cyan-500 selection:text-black relative overflow-x-hidden">
      
      {/* Ambient background glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="fixed bottom-1/3 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      {/* Sticky Studio Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        vaultCount={vaultItems.length}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main App Content */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {renderCurrentView()}
      </main>

      {/* Modern Studio Footer */}
      <Footer />

      {/* Engine Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleSaveSettings}
      />
    </div>
  );
};

export default App;
