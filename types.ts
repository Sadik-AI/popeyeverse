export enum VideoStyle {
  CINEMATIC = 'Cinematic 8K',
  CYBERPUNK = 'Cyberpunk Neo',
  ANIME = 'Anime Shonen',
  PIXAR_3D = '3D Pixar Animation',
  DARK_FANTASY = 'Dark Fantasy Mythic',
  DRONE_REALISM = 'Photorealistic Drone',
  VINTAGE_FILM = 'Vintage 70s Film Grain',
  VAPORWAVE = 'Vaporwave Neon Glow',
  GLITCH = 'Hyper Glitch Sci-Fi',
  ARTISTIC = 'Surreal Impressionism',
}

export enum CameraMotion {
  ORBIT = '360° Orbit Around',
  DOLLY_ZOOM = 'Dolly Zoom (Vertigo)',
  FPV_DRONE = 'FPV Drone Flythrough',
  PAN_RIGHT = 'Cinematic Pan Right',
  PAN_LEFT = 'Cinematic Pan Left',
  CRANE_TILT = 'Crane Tilt Up',
  ZOOM_IN = 'Dynamic Zoom-In',
  HYPERLAPSE = 'Hyperlapse Speed Rush',
  HANDHELD = 'Handheld Film Shiver',
}

export type AspectRatio = '16:9' | '9:16' | '1:1' | '21:9' | '4:5';

export type Resolution = '720p HD' | '1080p FHD' | '4K Cinema';

export type AudioMood = 
  | 'Epic Orchestral' 
  | 'Cyberpunk Synth' 
  | 'Deep Ambient Space' 
  | 'Retro Wave' 
  | 'Dramatic Strings'
  | 'Lo-Fi Chill'
  | 'None';

export type CreationMode = 'image-to-video' | 'text-to-video' | 'camera-director';

export type Page = 'studio' | 'showcase' | 'vault' | 'about';

export interface GenerationParams {
  mode: CreationMode;
  image?: File | null;
  imagePreview?: string | null;
  prompt: string;
  negativePrompt?: string;
  style: VideoStyle;
  cameraMotion: CameraMotion;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  durationSeconds: number; // 3, 5, 10
  fps: number; // 24, 30, 60
  motionStrength: number; // 1 to 10
  audioMood: AudioMood;
  enableAudio: boolean;
}

export interface GenerationProgress {
  stage: 'idle' | 'analyzing' | 'synthesizing' | 'denoising' | 'audio' | 'encoding' | 'completed' | 'error';
  progress: number; // 0 - 100
  statusMessage: string;
}

export interface GeneratedVideoItem {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  prompt: string;
  style: VideoStyle;
  cameraMotion: CameraMotion;
  aspectRatio: AspectRatio;
  durationSeconds: number;
  audioMood: AudioMood;
  createdAt: number;
  fileSizeBytes?: string;
  isFavorite?: boolean;
}

export interface ShowcasePreset {
  id: string;
  title: string;
  category: 'Sci-Fi' | 'Nature' | 'Anime' | 'Cinematic' | 'Fantasy' | 'Abstract';
  thumbnailUrl: string;
  videoUrl: string;
  prompt: string;
  style: VideoStyle;
  cameraMotion: CameraMotion;
  durationSeconds: number;
  audioMood: AudioMood;
  aspectRatio: AspectRatio;
  views: number;
  likes: number;
}

export interface AppSettings {
  apiBaseUrl: string;
  apiKey: string;
  preferSimulationFallback: boolean;
  defaultResolution: Resolution;
  defaultFps: number;
  autoPlayAudio: boolean;
}
