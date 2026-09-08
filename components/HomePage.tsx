import React, { useState, useEffect, useRef } from 'react';
import { 
  CreationMode, 
  VideoStyle, 
  CameraMotion, 
  AspectRatio, 
  Resolution, 
  AudioMood, 
  GenerationProgress, 
  GeneratedVideoItem, 
  AppSettings 
} from '../types';
import { 
  generateVideo, 
  enhancePrompt, 
  INSPIRATION_PROMPTS 
} from '../services/videoService';
import { 
  SparklesIcon, 
  DiceIcon, 
  PlayIcon, 
  PauseIcon, 
  DownloadIcon, 
  ShareIcon, 
  HeartIcon, 
  VideoCameraIcon, 
  MusicIcon, 
  SlidersIcon, 
  CheckIcon, 
  CopyIcon,
  RepeatIcon
} from './icons/Icons';
import { UploadIcon } from './icons/UploadIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface HomePageProps {
  settings: AppSettings;
  onSaveToVault: (item: GeneratedVideoItem) => void;
  remixData?: {
    prompt: string;
    style: VideoStyle;
    cameraMotion: CameraMotion;
    durationSeconds: number;
    audioMood: string;
    aspectRatio: string;
  } | null;
  onClearRemix: () => void;
}

// Sample demo images for instant 1-click testing
const SAMPLE_TEST_IMAGES = [
  {
    name: 'Cyberpunk City',
    url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&auto=format&fit=crop&q=80',
    prompt: 'Neon cybernetic street in rain with flying cars and holographic ads',
    style: VideoStyle.CYBERPUNK
  },
  {
    name: 'Misty Mountains',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    prompt: 'Majestic snowy mountain peaks during golden hour sunrise with eagle soaring',
    style: VideoStyle.DRONE_REALISM
  },
  {
    name: 'Ancient Temple',
    url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    prompt: 'Mystical ancient underwater ruins illuminated by bioluminescent light',
    style: VideoStyle.DARK_FANTASY
  }
];

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  onSaveToVault,
  remixData,
  onClearRemix
}) => {
  // Studio State
  const [mode, setMode] = useState<CreationMode>('image-to-video');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [showNegativePrompt, setShowNegativePrompt] = useState(false);
  
  const [style, setStyle] = useState<VideoStyle>(VideoStyle.CINEMATIC);
  const [cameraMotion, setCameraMotion] = useState<CameraMotion>(CameraMotion.ORBIT);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState<Resolution>(settings.defaultResolution || '1080p FHD');
  const [durationSeconds, setDurationSeconds] = useState<number>(5);
  const [fps, setFps] = useState<number>(settings.defaultFps || 30);
  const [motionStrength, setMotionStrength] = useState<number>(6);
  const [audioMood, setAudioMood] = useState<AudioMood>('Cyberpunk Synth');
  const [enableAudio, setEnableAudio] = useState<boolean>(true);

  // Generation & Playback State
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressData, setProgressData] = useState<GenerationProgress>({
    stage: 'idle',
    progress: 0,
    statusMessage: 'Ready to generate.'
  });
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<GeneratedVideoItem | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Video Player Controls
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isLooping, setIsLooping] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isEnhanced, setIsEnhanced] = useState(false);

  // Handle incoming remix from Showcase
  useEffect(() => {
    if (remixData) {
      setPrompt(remixData.prompt);
      setStyle(remixData.style);
      setCameraMotion(remixData.cameraMotion);
      setDurationSeconds(remixData.durationSeconds);
      setAudioMood(remixData.audioMood as AudioMood);
      if (remixData.aspectRatio) setAspectRatio(remixData.aspectRatio as AspectRatio);
      onClearRemix();
    }
  }, [remixData, onClearRemix]);

  // Image Upload Handling
  const handleFileChange = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        setError(null);
      } else {
        setError('Please upload a valid image (PNG, JPG, WebP).');
      }
    }
  };

  const loadSampleImage = async (sample: typeof SAMPLE_TEST_IMAGES[0]) => {
    setImagePreview(sample.url);
    setPrompt(sample.prompt);
    setStyle(sample.style);
    setImageFile(null); // URL based
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  // AI Prompt Magician
  const handleMagicEnhance = () => {
    const enhanced = enhancePrompt(prompt, style, cameraMotion);
    setPrompt(enhanced);
    setIsEnhanced(true);
    setTimeout(() => setIsEnhanced(false), 2000);
  };

  // Surprise Me Randomizer
  const handleSurpriseMe = () => {
    const randomItem = INSPIRATION_PROMPTS[Math.floor(Math.random() * INSPIRATION_PROMPTS.length)];
    setPrompt(randomItem.prompt);
    setStyle(randomItem.style);
    setCameraMotion(randomItem.cameraMotion);
    setAudioMood(randomItem.audioMood);
  };

  // Trigger Video Generation
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'image-to-video' && !imagePreview) {
      setError('Please upload or select an image to generate a motion video.');
      return;
    }
    if (mode === 'text-to-video' && !prompt.trim()) {
      setError('Please enter a descriptive prompt for your video.');
      return;
    }

    setError(null);
    setIsGenerating(true);
    setVideoUrl(null);
    setProgressData({
      stage: 'analyzing',
      progress: 5,
      statusMessage: 'Initializing PopeyeVerse Neural Engine...'
    });

    try {
      const result = await generateVideo(
        {
          mode,
          image: imageFile,
          imagePreview,
          prompt: prompt || 'A cinematic masterpiece generated by PopeyeVerse AI',
          negativePrompt,
          style,
          cameraMotion,
          aspectRatio,
          resolution,
          durationSeconds,
          fps,
          motionStrength,
          audioMood,
          enableAudio
        },
        settings,
        (p) => setProgressData(p)
      );

      setVideoUrl(result.videoUrl);

      const newItem: GeneratedVideoItem = {
        id: `pv-${Date.now()}`,
        title: prompt ? prompt.slice(0, 40) + '...' : `${style} Scene`,
        videoUrl: result.videoUrl,
        thumbnailUrl: imagePreview || undefined,
        prompt: prompt || 'PopeyeVerse AI Video',
        style,
        cameraMotion,
        aspectRatio,
        durationSeconds,
        audioMood,
        createdAt: Date.now(),
        isFavorite: false
      };

      setActiveItem(newItem);
      onSaveToVault(newItem);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Video playback helper functions
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
    setVideoDuration(videoRef.current.duration || durationSeconds);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const copyVideoLink = () => {
    if (videoUrl) {
      navigator.clipboard.writeText(videoUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Studio Header Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-xs uppercase tracking-widest font-mono text-cyan-400 font-bold">Studio Canvas Pro</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white font-display mt-1">
            Autonomous <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Generative Video Cinema</span>
          </h2>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center p-1 bg-slate-900/90 rounded-2xl border border-white/10 shadow-inner">
          <button
            onClick={() => setMode('image-to-video')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              mode === 'image-to-video'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <VideoCameraIcon className="w-4 h-4" />
            <span>Image to Video</span>
          </button>

          <button
            onClick={() => setMode('text-to-video')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              mode === 'text-to-video'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <SparklesIcon className="w-4 h-4" />
            <span>Text to Cinema</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleGenerate} className="space-y-6">
            
            {/* 1. Image Upload (if image-to-video) */}
            {mode === 'image-to-video' && (
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-white flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-mono">1</span>
                    <span>Upload Reference Image</span>
                  </label>
                  {imagePreview && (
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        setImageFile(null);
                      }}
                      className="text-xs text-rose-400 hover:underline"
                    >
                      Remove Image
                    </button>
                  )}
                </div>

                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl transition-all cursor-pointer overflow-hidden ${
                    isDragging 
                      ? 'border-cyan-400 bg-cyan-950/20' 
                      : imagePreview 
                      ? 'border-cyan-500/40 bg-black/40' 
                      : 'border-slate-700 hover:border-slate-500 bg-slate-950/60'
                  }`}
                  style={{ minHeight: '200px' }}
                >
                  {imagePreview ? (
                    <div className="relative group w-full flex justify-center">
                      <img
                        src={imagePreview}
                        alt="Upload Preview"
                        className="max-h-60 rounded-xl object-contain shadow-md"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                        <label className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-semibold text-xs cursor-pointer shadow-lg">
                          Change Image
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => handleFileChange(e.target.files)}
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer py-4">
                      <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 shadow-inner">
                        <UploadIcon />
                      </div>
                      <p className="text-sm font-semibold text-slate-200">
                        Drag and drop your image here, or <span className="text-cyan-400 hover:underline">browse</span>
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">Supports PNG, JPG, WebP up to 25MB</p>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleFileChange(e.target.files)}
                      />
                    </label>
                  )}
                </div>

                {/* Quick Sample Image Loader */}
                <div className="pt-2">
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mb-2">
                    Or try a demo scene preset:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_TEST_IMAGES.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => loadSampleImage(sample)}
                        className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-300 transition-all flex items-center space-x-1.5"
                      >
                        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                        <span>{sample.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Prompt & Magic Enhancer */}
            <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-white flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-mono">2</span>
                  <span>Cinematic Prompt & Vision</span>
                </label>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={handleSurpriseMe}
                    title="Random Inspiration"
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-white/5 transition-colors"
                  >
                    <DiceIcon className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Inspiration</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleMagicEnhance}
                    title="Enhance prompt with AI cinema optics"
                    className="flex items-center space-x-1 px-3 py-1 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/10 transition-all transform hover:scale-105"
                  >
                    <SparklesIcon className="w-3.5 h-3.5 text-cyan-200" />
                    <span>{isEnhanced ? 'Enhanced! ✨' : 'Magic Enhance'}</span>
                  </button>
                </div>
              </div>

              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your desired motion scene, lighting, dynamics, and atmospheric feel (e.g. slow motion cyber drone flythrough with neon rain reflections)..."
                className="w-full px-4 py-3 text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-sans leading-relaxed"
              />

              {/* Negative Prompt Toggle */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowNegativePrompt(!showNegativePrompt)}
                  className="text-[11px] text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  {showNegativePrompt ? '− Hide Negative Prompt' : '+ Add Negative Prompt (Avoid artifacts)'}
                </button>
                {showNegativePrompt && (
                  <input
                    type="text"
                    value={negativePrompt}
                    onChange={(e) => setNegativePrompt(e.target.value)}
                    placeholder="e.g., blurry, static, glitch, low resolution, warped hands, distorted faces"
                    className="mt-2 w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-300 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                )}
              </div>
            </div>

            {/* 3. Style & 3D Camera Controls */}
            <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-5">
              <label className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-mono">3</span>
                <span>Visual Style & 3D Camera Trajectory</span>
              </label>

              {/* Style Selection */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Aesthetic Style
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.values(VideoStyle).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStyle(s)}
                      className={`p-2.5 rounded-xl text-left text-xs font-semibold border transition-all ${
                        style === s
                          ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/10'
                          : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Camera Motion */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  3D Camera Motion
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {Object.values(CameraMotion).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setCameraMotion(m)}
                      className={`p-2.5 rounded-xl text-left text-xs font-semibold border transition-all ${
                        cameraMotion === m
                          ? 'bg-blue-950/80 border-blue-400 text-blue-300 shadow-md shadow-blue-500/10'
                          : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Motion Dynamics, Aspect Ratio, Audio */}
            <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 space-y-5">
              <label className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-mono">4</span>
                <span>Cinema Engine Parameters</span>
              </label>

              {/* Motion Strength Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-300">Motion Dynamics & Optical Flow</span>
                  <span className="text-xs font-mono font-bold text-cyan-400">Level {motionStrength}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={motionStrength}
                  onChange={(e) => setMotionStrength(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Aspect Ratio & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Aspect Ratio
                  </span>
                  <div className="flex items-center space-x-2">
                    {(['16:9', '9:16', '1:1', '21:9'] as AspectRatio[]).map((ar) => (
                      <button
                        key={ar}
                        type="button"
                        onClick={() => setAspectRatio(ar)}
                        className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                          aspectRatio === ar
                            ? 'bg-cyan-500 text-black border-cyan-400'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {ar}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Duration
                  </span>
                  <div className="flex items-center space-x-2">
                    {[3, 5, 10].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDurationSeconds(d)}
                        className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                          durationSeconds === d
                            ? 'bg-cyan-500 text-black border-cyan-400'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {d}s
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Audio Score Engine */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-cyan-950 text-cyan-400">
                    <MusicIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Spatial Audio Score</p>
                    <select
                      value={audioMood}
                      onChange={(e) => setAudioMood(e.target.value as AudioMood)}
                      className="bg-transparent text-xs text-cyan-400 font-semibold focus:outline-none cursor-pointer mt-0.5"
                    >
                      <option value="Cyberpunk Synth" className="bg-slate-900 text-white">Cyberpunk Synth</option>
                      <option value="Epic Orchestral" className="bg-slate-900 text-white">Epic Orchestral</option>
                      <option value="Deep Ambient Space" className="bg-slate-900 text-white">Deep Ambient Space</option>
                      <option value="Retro Wave" className="bg-slate-900 text-white">Retro Wave</option>
                      <option value="Dramatic Strings" className="bg-slate-900 text-white">Dramatic Strings</option>
                      <option value="Lo-Fi Chill" className="bg-slate-900 text-white">Lo-Fi Chill</option>
                      <option value="None" className="bg-slate-900 text-white">Mute Soundtrack</option>
                    </select>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableAudio}
                    onChange={(e) => setEnableAudio(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs">
                ⚠️ {error}
              </div>
            )}

            {/* Generate Action Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 hover:from-cyan-300 hover:via-blue-400 hover:to-violet-500 text-black font-extrabold text-base shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 transform hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3 font-display tracking-wide"
            >
              {isGenerating ? (
                <>
                  <SpinnerIcon className="w-6 h-6 animate-spin text-black" />
                  <span>Synthesizing Video Stream...</span>
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5 text-black" />
                  <span>Generate Video Cinema</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Video Studio Player & Output Hub (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-24 space-y-6">
            
            {/* Player Container */}
            <div className="rounded-3xl bg-slate-900/80 border border-white/10 overflow-hidden shadow-2xl shadow-cyan-500/10 flex flex-col">
              
              {/* Top Player Bar */}
              <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-950/50">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                    Cinema Monitor
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-cyan-400">
                    {aspectRatio}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                    {fps} FPS
                  </span>
                </div>
              </div>

              {/* Video Screen */}
              <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center p-6 text-center space-y-4 w-full">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 animate-ping"></div>
                      <div className="w-16 h-16 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin flex items-center justify-center text-cyan-400">
                        <SparklesIcon className="w-6 h-6" />
                      </div>
                    </div>
                    
                    <div className="w-full max-w-xs space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">Neural Synthesis</span>
                        <span className="text-cyan-400 font-mono font-bold">{progressData.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 transition-all duration-300 rounded-full"
                          style={{ width: `${progressData.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 font-mono px-4 leading-relaxed">
                      {progressData.statusMessage}
                    </p>
                  </div>
                ) : videoUrl ? (
                  <div className="relative w-full h-full group flex items-center justify-center">
                    <video
                      ref={videoRef}
                      src={videoUrl}
                      autoPlay
                      loop={isLooping}
                      playsInline
                      onTimeUpdate={handleTimeUpdate}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="w-full h-full object-contain"
                    />

                    {/* Play/Pause Overlay Click */}
                    <button
                      onClick={togglePlay}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <div className="w-14 h-14 rounded-full bg-cyan-500 text-black flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        {isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6 ml-1" />}
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center space-y-3 text-slate-500">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400">
                      <VideoCameraIcon className="w-6 h-6" />
                    </div>
                    <p className="text-xs text-slate-400">Your AI video output will render here in real-time.</p>
                  </div>
                )}
              </div>

              {/* Custom Scrubber & Player Bar */}
              {videoUrl && (
                <div className="p-4 bg-slate-950/80 border-t border-white/5 space-y-3">
                  {/* Scrubber Range */}
                  <input
                    type="range"
                    min="0"
                    max={videoDuration || durationSeconds}
                    step="0.05"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />

                  {/* Playback Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={togglePlay}
                        className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-400 transition-colors"
                      >
                        {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                      </button>

                      <span className="text-[11px] font-mono text-slate-400">
                        0:0{Math.floor(currentTime)} / 0:0{Math.floor(videoDuration || durationSeconds)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Playback Speed */}
                      <div className="flex items-center bg-slate-900 rounded-lg p-0.5 text-[10px] font-mono">
                        {[0.5, 1, 1.5, 2].map((s) => (
                          <button
                            key={s}
                            onClick={() => handleSpeedChange(s)}
                            className={`px-1.5 py-0.5 rounded ${
                              playbackSpeed === s ? 'bg-cyan-500 text-black font-bold' : 'text-slate-400'
                            }`}
                          >
                            {s}x
                          </button>
                        ))}
                      </div>

                      {/* Loop Toggle */}
                      <button
                        onClick={() => setIsLooping(!isLooping)}
                        className={`p-1.5 rounded-lg text-xs font-mono transition-colors ${
                          isLooping ? 'text-cyan-400 bg-cyan-950' : 'text-slate-500'
                        }`}
                        title="Toggle Loop"
                      >
                        <RepeatIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions & Export Suite */}
            {videoUrl && (
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3 animate-fadeIn">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
                  Export & Operations
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={videoUrl}
                    download={`popeyeverse_video_${Date.now()}.mp4`}
                    className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-[1.02]"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    <span>Download MP4</span>
                  </a>

                  <button
                    onClick={copyVideoLink}
                    className="flex items-center justify-center space-x-2 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-white/5 transition-all"
                  >
                    {copiedLink ? <CheckIcon className="w-4 h-4 text-cyan-400" /> : <CopyIcon className="w-4 h-4" />}
                    <span>{copiedLink ? 'Copied URL!' : 'Copy Link'}</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span>✅ Saved to Local Vault</span>
                  <span className="font-mono text-cyan-400">{fps} FPS • {resolution}</span>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};

export default HomePage;
