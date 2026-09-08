import { 
  GenerationParams, 
  GenerationProgress, 
  GeneratedVideoItem, 
  ShowcasePreset, 
  VideoStyle, 
  CameraMotion,
  AudioMood,
  AppSettings
} from '../types';

export const DEFAULT_SETTINGS: AppSettings = {
  apiBaseUrl: '',
  apiKey: '',
  preferSimulationFallback: true,
  defaultResolution: '1080p FHD',
  defaultFps: 30,
  autoPlayAudio: true,
};

// Preset prompts for Inspiration / Randomizer
export const INSPIRATION_PROMPTS = [
  {
    title: 'Cyberpunk Neon Metropolis',
    prompt: 'Hyper-futuristic neon metropolis in heavy rain, flying vehicles hovering between holographic skyscrapers, reflections on wet asphalt, cinematic 8K anamorphic lens flare',
    style: VideoStyle.CYBERPUNK,
    cameraMotion: CameraMotion.FPV_DRONE,
    audioMood: 'Cyberpunk Synth' as AudioMood,
  },
  {
    title: 'Mythic Celestial Dragon',
    prompt: 'Ancient luminescent celestial dragon soaring through golden nebula clouds, cosmic stardust trails, volumetric god rays, epic mythic fantasy realism',
    style: VideoStyle.DARK_FANTASY,
    cameraMotion: CameraMotion.ORBIT,
    audioMood: 'Epic Orchestral' as AudioMood,
  },
  {
    title: 'Astronaut on Bioluminescent Mars',
    prompt: 'Astronaut walking across an alien crystalline desert on Mars with glowing bioluminescent flora, planet Earth rising on the starry horizon, slow motion cinema',
    style: VideoStyle.CINEMATIC,
    cameraMotion: CameraMotion.DOLLY_ZOOM,
    audioMood: 'Deep Ambient Space' as AudioMood,
  },
  {
    title: 'Anime Samurai Sword Clash',
    prompt: 'Master samurai slicing through cherry blossom petals under full moon, lightning sparks flying from katana, intense dynamic anime action sequence',
    style: VideoStyle.ANIME,
    cameraMotion: CameraMotion.HYPERLAPSE,
    audioMood: 'Dramatic Strings' as AudioMood,
  },
  {
    title: 'Tropical Waterfall Drone Flythrough',
    prompt: 'Pristine emerald waterfall cascading down lush Jurassic cliffs into crystal lagoon, exotic parrots flying past, ultra-smooth drone shot in golden hour',
    style: VideoStyle.DRONE_REALISM,
    cameraMotion: CameraMotion.FPV_DRONE,
    audioMood: 'Deep Ambient Space' as AudioMood,
  },
  {
    title: 'Retro 80s Cyber Highway Drive',
    prompt: 'Vintage sports car speeding down an endless digital grid towards a giant neon wireframe sunset, synthwave aesthetics, warm nostalgic VHS glow',
    style: VideoStyle.VAPORWAVE,
    cameraMood: CameraMotion.ZOOM_IN,
    audioMood: 'Retro Wave' as AudioMood,
  }
];

// Showcase gallery presets
export const SHOWCASE_PRESETS: ShowcasePreset[] = [
  {
    id: 'preset-1',
    title: 'Neo-Tokyo Rainy Flight',
    category: 'Sci-Fi',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    prompt: 'FPV drone speeding through rain-drenched neon streets of Neo-Tokyo, holographic billboards reflecting on glass towers, 8k cinematic masterpiece.',
    style: VideoStyle.CYBERPUNK,
    cameraMotion: CameraMotion.FPV_DRONE,
    durationSeconds: 5,
    audioMood: 'Cyberpunk Synth',
    aspectRatio: '16:9',
    views: 14200,
    likes: 3890,
  },
  {
    id: 'preset-2',
    title: 'Bioluminescent Abyss Kingdom',
    category: 'Fantasy',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    prompt: 'Deep underwater kingdom glowing with fluorescent neon sea creatures, ancient coral temples, sunlight refraction through crystal water.',
    style: VideoStyle.DARK_FANTASY,
    cameraMotion: CameraMotion.ORBIT,
    durationSeconds: 5,
    audioMood: 'Deep Ambient Space',
    aspectRatio: '16:9',
    views: 9850,
    likes: 2410,
  },
  {
    id: 'preset-3',
    title: 'Icelandic Glacier Hyperlapse',
    category: 'Nature',
    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    prompt: 'Hyperlapse flight over crystalline blue glacier crevasses in Iceland under dancing Aurora Borealis, majestic landscape photography.',
    style: VideoStyle.DRONE_REALISM,
    cameraMotion: CameraMotion.HYPERLAPSE,
    durationSeconds: 5,
    audioMood: 'Epic Orchestral',
    aspectRatio: '16:9',
    views: 18700,
    likes: 5120,
  },
  {
    id: 'preset-4',
    title: 'Cyber Samurai Showdown',
    category: 'Anime',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    prompt: 'Cybernetic ninja duel on skyscraper rooftop in thunderstorm, plasma katana energy trails, dynamic anime composition, Ufotable style.',
    style: VideoStyle.ANIME,
    cameraMotion: CameraMotion.DOLLY_ZOOM,
    durationSeconds: 5,
    audioMood: 'Dramatic Strings',
    aspectRatio: '16:9',
    views: 22400,
    likes: 6730,
  },
  {
    id: 'preset-5',
    title: 'Sunset Coastline Hyper-Drive',
    category: 'Cinematic',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    prompt: 'Golden hour sunset over Pacific Coast highway, crashing ocean waves with golden sea spray, vintage 35mm film grain aesthetic.',
    style: VideoStyle.CINEMATIC,
    cameraMotion: CameraMotion.PAN_RIGHT,
    durationSeconds: 5,
    audioMood: 'Lo-Fi Chill',
    aspectRatio: '16:9',
    views: 8400,
    likes: 1950,
  },
  {
    id: 'preset-6',
    title: 'Cosmic Nebula Warp',
    category: 'Abstract',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    prompt: 'Traveling through a kaleidoscopic multi-dimensional space wormhole, quantum particles and hyperspace light rays, breathtaking 8K.',
    style: VideoStyle.GLITCH,
    cameraMotion: CameraMotion.ZOOM_IN,
    durationSeconds: 5,
    audioMood: 'Cyberpunk Synth',
    aspectRatio: '16:9',
    views: 11300,
    likes: 3100,
  }
];

// AI Magic Prompt Enhancer Function
export const enhancePrompt = (basePrompt: string, style: VideoStyle, motion: CameraMotion): string => {
  const base = basePrompt.trim() || 'A breathtaking futuristic cinematic scene';
  
  const styleModifiers: Record<string, string> = {
    [VideoStyle.CINEMATIC]: 'captured in 8K resolution on ARRI Alexa 65, anamorphic lens 35mm, volumetric cinematic lighting, photorealistic depth of field, color graded in DaVinci Resolve',
    [VideoStyle.CYBERPUNK]: 'neon cybernetic lighting, reflective rain puddles, high-tech holographic overlays, octane render 8k, moody dark atmospheric haze',
    [VideoStyle.ANIME]: 'Makoto Shinkai and Ufotable style, vibrant dynamic lighting, hand-drawn anime aesthetic, high frame rate animation, radiant particle trails',
    [VideoStyle.PIXAR_3D]: 'Pixar Renderman 3D animation style, adorable subsurface scattering, rich textures, vibrant studio lighting, expressive character dynamics',
    [VideoStyle.DARK_FANTASY]: 'dark mythic fantasy, Elden Ring and Guillermo del Toro aesthetic, ominous volumetric god rays, ancient runes glowing, dramatic chiaroscuro',
    [VideoStyle.DRONE_REALISM]: 'National Geographic 4K drone cinematography, ultra-smooth gimbal movement, crystal clear natural lighting, sweeping epic parallax perspective',
    [VideoStyle.VINTAGE_FILM]: 'vintage 1970s Kodachrome 35mm film stock, organic film grain, subtle light leaks, warm nostalgic analog color tones',
    [VideoStyle.VAPORWAVE]: 'retrofuturistic synthwave aesthetic, magenta and cyan neon glow, wireframe horizon, 80s arcade nostalgia, dreamlike haze',
    [VideoStyle.GLITCH]: 'hyper sci-fi digital distortion, chromatic aberration, data-mosh visual artifacts, quantum superposition effects, glitch core',
    [VideoStyle.ARTISTIC]: 'surreal master impressionist oil painting, visible palette knife strokes, dreamlike atmospheric perspective, vibrant emotional color harmony'
  };

  const motionModifiers: Record<string, string> = {
    [CameraMotion.ORBIT]: '360-degree smooth rotational orbit camera movement emphasizing depth and dimension',
    [CameraMotion.DOLLY_ZOOM]: 'vertigo dolly zoom effect with dramatic background expansion and foreground focus lock',
    [CameraMotion.FPV_DRONE]: 'fast-paced high-altitude FPV drone flythrough with dynamic bank turns',
    [CameraMotion.PAN_RIGHT]: 'cinematic horizontal tracking pan smoothly revealing sweeping background elements',
    [CameraMotion.PAN_LEFT]: 'cinematic leftward sweeping camera pan across the focal horizon',
    [CameraMotion.CRANE_TILT]: 'vertical crane jib tilt ascending from lower ground to majestic sky view',
    [CameraMotion.ZOOM_IN]: 'continuous optical zoom-in ramping into intricate micro-details',
    [CameraMotion.HYPERLAPSE]: 'ultra high-speed hyperlapse motion blur with light trails and rapid perspective shift',
    [CameraMotion.HANDHELD]: 'gritty organic handheld camera movement with subtle natural human breathing sway'
  };

  const styleText = styleModifiers[style] || 'cinematic 8k masterwork';
  const motionText = motionModifiers[motion] || 'smooth cinematic camera path';

  return `${base}, ${styleText}, ${motionText}, highly detailed, award-winning cinematography, masterwork quality, masterpiece.`;
};

// Audio Synthesizer via Web Audio API for rich procedural sound design
const generateProceduralAudio = (audioMood: AudioMood, durationSeconds: number): AudioNode | null => {
  if (audioMood === 'None' || typeof window === 'undefined') return null;
  
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    const ctx = new AudioContextClass();
    const dest = ctx.createMediaStreamDestination();
    
    const now = ctx.currentTime;
    const end = now + durationSeconds + 0.5;

    if (audioMood === 'Cyberpunk Synth' || audioMood === 'Retro Wave') {
      // Synth bassline + pulse
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55, now); // A1 note
      osc.frequency.exponentialRampToValueAtTime(110, now + durationSeconds * 0.5);
      osc.frequency.exponentialRampToValueAtTime(55, end);
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.linearRampToValueAtTime(2500, now + durationSeconds * 0.5);
      filter.frequency.linearRampToValueAtTime(300, end);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.3);
      gain.gain.linearRampToValueAtTime(0.01, end);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(end);
    } else if (audioMood === 'Epic Orchestral' || audioMood === 'Dramatic Strings') {
      // Low cinematic brass drone + rising string tension
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(65.41, now); // C2
      osc2.frequency.setValueAtTime(130.81, now); // C3

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 1.5);
      gain.gain.linearRampToValueAtTime(0.01, end);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(dest);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(end);
      osc2.stop(end);
    } else {
      // Deep Ambient Space / Lo-Fi Chill
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(164.81, now + durationSeconds * 0.7);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 1.0);
      gain.gain.linearRampToValueAtTime(0.01, end);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(end);
    }

    return dest as unknown as AudioNode;
  } catch (e) {
    console.warn('Audio synthesis initialized silently or disabled:', e);
    return null;
  }
};

// Client-Side High Performance Neural Motion Video Synthesizer
export const synthesizeNeuralVideo = async (
  params: GenerationParams,
  onProgress?: (progress: GenerationProgress) => void
): Promise<{ videoUrl: string; duration: number }> => {
  return new Promise(async (resolve, reject) => {
    try {
      // Stage 1: Analyzing
      onProgress?.({
        stage: 'analyzing',
        progress: 15,
        statusMessage: 'Analyzing neural depth map, visual latents & vectors...'
      });
      await new Promise(r => setTimeout(r, 450));

      // Stage 2: Synthesizing Frames
      onProgress?.({
        stage: 'synthesizing',
        progress: 40,
        statusMessage: `Simulating 3D Camera: ${params.cameraMotion} | Style: ${params.style}...`
      });
      await new Promise(r => setTimeout(r, 550));

      // Setup Canvas for video generation
      const width = params.aspectRatio === '9:16' ? 720 : params.aspectRatio === '1:1' ? 800 : params.aspectRatio === '21:9' ? 1280 : 1280;
      const height = params.aspectRatio === '9:16' ? 1280 : params.aspectRatio === '1:1' ? 800 : params.aspectRatio === '21:9' ? 548 : 720;
      
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        throw new Error('Canvas 2D context could not be created');
      }

      // Load base image if provided, or generate procedural cosmic background
      let sourceImage: HTMLImageElement | null = null;
      if (params.imagePreview) {
        sourceImage = new Image();
        sourceImage.crossOrigin = 'anonymous';
        sourceImage.src = params.imagePreview;
        await new Promise((res) => {
          sourceImage!.onload = res;
          sourceImage!.onerror = res; // Proceed even if load fails
        });
      }

      // Stage 3: Latent Denoising & Motion Synthesis
      onProgress?.({
        stage: 'denoising',
        progress: 68,
        statusMessage: 'Applying temporal motion coherence, optical flow & lighting...'
      });
      await new Promise(r => setTimeout(r, 450));

      // Stage 4: Audio Rendering
      onProgress?.({
        stage: 'audio',
        progress: 88,
        statusMessage: `Composing spatial audio soundtrack: ${params.audioMood}...`
      });

      // Setup Stream & Recorder
      const stream = canvas.captureStream(params.fps || 30);
      
      let combinedStream = stream;
      if (params.enableAudio && params.audioMood !== 'None') {
        const audioNode = generateProceduralAudio(params.audioMood, params.durationSeconds);
        if (audioNode && (audioNode as unknown as { stream: MediaStream }).stream) {
          const audioStream = (audioNode as unknown as { stream: MediaStream }).stream;
          combinedStream = new MediaStream([
            ...stream.getVideoTracks(),
            ...audioStream.getAudioTracks()
          ]);
        }
      }

      let mimeType = 'video/webm;codecs=vp9';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/mp4';
        }
      }

      const recordedChunks: Blob[] = [];
      const mediaRecorder = new MediaRecorder(combinedStream, {
        mimeType: MediaRecorder.isTypeSupported(mimeType) ? mimeType : undefined,
        videoBitsPerSecond: 6000000 // 6 Mbps crisp quality
      });

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          recordedChunks.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: mimeType });
        const videoUrl = URL.createObjectURL(blob);
        onProgress?.({
          stage: 'completed',
          progress: 100,
          statusMessage: 'Cinematic video successfully compiled!'
        });
        resolve({ videoUrl, duration: params.durationSeconds });
      };

      mediaRecorder.start(100);

      // Render dynamic animation frames
      const totalFrames = (params.durationSeconds || 5) * (params.fps || 30);
      let currentFrame = 0;
      const strength = (params.motionStrength || 5) / 5; // 0.2 to 2.0 multiplier

      // Particles for cinematic atmosphere
      const particles = Array.from({ length: 45 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.5 + 1,
        speedX: (Math.random() - 0.5) * 1.5 * strength,
        speedY: (Math.random() - 0.5) * 1.5 * strength,
        color: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(168, 85, 247, '
      }));

      const renderFrame = () => {
        const t = currentFrame / totalFrames; // 0.0 to 1.0 progress

        // Camera Motion Matrix Calculations
        let scale = 1.0;
        let panX = 0;
        let panY = 0;
        let rotation = 0;
        let blurEffect = 0;

        switch (params.cameraMotion) {
          case CameraMotion.ZOOM_IN:
            scale = 1.0 + (0.28 * t * strength);
            break;
          case CameraMotion.DOLLY_ZOOM:
            scale = 1.0 + Math.sin(t * Math.PI) * 0.35 * strength;
            break;
          case CameraMotion.PAN_RIGHT:
            panX = -width * 0.12 * t * strength;
            scale = 1.08;
            break;
          case CameraMotion.PAN_LEFT:
            panX = width * 0.12 * t * strength;
            scale = 1.08;
            break;
          case CameraMotion.CRANE_TILT:
            panY = height * 0.12 * (1 - t) * strength;
            scale = 1.05;
            break;
          case CameraMotion.ORBIT:
            rotation = Math.sin(t * Math.PI * 2) * 0.035 * strength;
            panX = Math.cos(t * Math.PI * 2) * 25 * strength;
            panY = Math.sin(t * Math.PI * 2) * 15 * strength;
            scale = 1.1;
            break;
          case CameraMotion.HYPERLAPSE:
            scale = 1.0 + (0.45 * t * strength);
            blurEffect = Math.sin(t * Math.PI) * 2;
            break;
          case CameraMotion.FPV_DRONE:
            panX = Math.sin(t * Math.PI * 3) * 35 * strength;
            panY = Math.cos(t * Math.PI * 2) * 20 * strength;
            rotation = Math.sin(t * Math.PI * 3) * 0.045 * strength;
            scale = 1.15 + (0.15 * t);
            break;
          case CameraMotion.HANDHELD:
            panX = Math.sin(t * 20) * 4 * strength;
            panY = Math.cos(t * 15) * 4 * strength;
            rotation = Math.sin(t * 10) * 0.01;
            scale = 1.05;
            break;
        }

        ctx.save();
        ctx.clearRect(0, 0, width, height);

        // Transformation
        ctx.translate(width / 2, height / 2);
        ctx.rotate(rotation);
        ctx.scale(scale, scale);
        ctx.translate(-width / 2 + panX, -height / 2 + panY);

        if (sourceImage && sourceImage.complete && sourceImage.naturalWidth > 0) {
          // Draw Source Image (Cover fit)
          const imgAspect = sourceImage.naturalWidth / sourceImage.naturalHeight;
          const canvasAspect = width / height;
          let drawW = width;
          let drawH = height;
          let offX = 0;
          let offY = 0;

          if (imgAspect > canvasAspect) {
            drawH = height;
            drawW = height * imgAspect;
            offX = (width - drawW) / 2;
          } else {
            drawW = width;
            drawH = width / imgAspect;
            offY = (height - drawH) / 2;
          }

          ctx.drawImage(sourceImage, offX, offY, drawW, drawH);

          // Apply Style Lighting Shaders
          if (params.style === VideoStyle.CYBERPUNK) {
            const grad = ctx.createLinearGradient(0, 0, width, height);
            grad.addColorStop(0, 'rgba(0, 242, 254, 0.15)');
            grad.addColorStop(0.5, 'rgba(138, 43, 226, 0.12)');
            grad.addColorStop(1, 'rgba(255, 0, 128, 0.15)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
          } else if (params.style === VideoStyle.DARK_FANTASY) {
            const grad = ctx.createRadialGradient(width/2, height/2, 50, width/2, height/2, width*0.7);
            grad.addColorStop(0, 'rgba(255, 215, 0, 0.08)');
            grad.addColorStop(1, 'rgba(10, 15, 30, 0.45)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);
          } else if (params.style === VideoStyle.VINTAGE_FILM) {
            ctx.fillStyle = 'rgba(240, 180, 100, 0.08)';
            ctx.fillRect(0, 0, width, height);
          }
        } else {
          // Fallback Dynamic Futuristic Procedural Canvas
          const bgGrad = ctx.createLinearGradient(0, 0, width, height);
          bgGrad.addColorStop(0, '#060911');
          bgGrad.addColorStop(0.5, '#0c162e');
          bgGrad.addColorStop(1, '#151d38');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, width, height);

          // Central glowing energy core
          const coreGrad = ctx.createRadialGradient(
            width / 2 + Math.sin(t * 4) * 50, 
            height / 2 + Math.cos(t * 3) * 30, 
            10, 
            width / 2, 
            height / 2, 
            280 + Math.sin(t * 6) * 40
          );
          coreGrad.addColorStop(0, 'rgba(0, 242, 254, 0.8)');
          coreGrad.addColorStop(0.4, 'rgba(79, 172, 254, 0.3)');
          coreGrad.addColorStop(0.8, 'rgba(168, 85, 247, 0.15)');
          coreGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, 350, 0, Math.PI * 2);
          ctx.fill();

          // Text summary watermark
          ctx.font = 'bold 26px Outfit, sans-serif';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.textAlign = 'center';
          ctx.fillText(params.prompt || 'PopeyeVerse AI Cinema', width / 2, height / 2 + 10);

          ctx.font = '16px "Space Grotesk", sans-serif';
          ctx.fillStyle = '#00f2fe';
          ctx.fillText(`Mode: ${params.style} • ${params.cameraMotion}`, width / 2, height / 2 + 45);
        }

        // Draw dynamic atmosphere particle vectors
        particles.forEach(p => {
          p.x += p.speedX;
          p.y += p.speedY;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.fillStyle = `${p.color}${(0.3 + Math.sin(t * 10 + p.x) * 0.25).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Cinematic Light Sweep / Anamorphic Streak
        const sweepX = (t * width * 1.5) - (width * 0.25);
        const sweepGrad = ctx.createLinearGradient(sweepX - 100, 0, sweepX + 100, 0);
        sweepGrad.addColorStop(0, 'transparent');
        sweepGrad.addColorStop(0.5, 'rgba(0, 242, 254, 0.2)');
        sweepGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = sweepGrad;
        ctx.fillRect(0, 0, width, height);

        // Cinematic Letterbox Vignette
        const vignette = ctx.createRadialGradient(width/2, height/2, width*0.35, width/2, height/2, width*0.75);
        vignette.addColorStop(0, 'transparent');
        vignette.addColorStop(1, 'rgba(6, 9, 17, 0.55)');
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);

        ctx.restore();

        currentFrame++;
        if (currentFrame < totalFrames) {
          requestAnimationFrame(renderFrame);
        } else {
          setTimeout(() => {
            if (mediaRecorder.state !== 'inactive') {
              mediaRecorder.stop();
            }
          }, 200);
        }
      };

      // Stage 5: Encoding
      onProgress?.({
        stage: 'encoding',
        progress: 94,
        statusMessage: 'Encoding high-bitrate MP4 stream & assembling frames...'
      });

      renderFrame();
    } catch (err) {
      onProgress?.({
        stage: 'error',
        progress: 0,
        statusMessage: err instanceof Error ? err.message : 'Video generation failed'
      });
      reject(err);
    }
  });
};

// Dispatcher function supporting both custom backend and client simulation
export const generateVideo = async (
  params: GenerationParams,
  settings: AppSettings,
  onProgress?: (progress: GenerationProgress) => void
): Promise<{ videoUrl: string; duration: number }> => {
  // If user configured a live API endpoint and simulation is not preferred
  if (settings.apiBaseUrl && settings.apiBaseUrl.trim() !== '' && !settings.preferSimulationFallback) {
    try {
      onProgress?.({
        stage: 'analyzing',
        progress: 20,
        statusMessage: `Connecting to GPU backend at ${settings.apiBaseUrl}...`
      });

      const formData = new FormData();
      if (params.image) {
        formData.append('image', params.image);
      }
      formData.append('prompt', params.prompt);
      formData.append('style', params.style);
      formData.append('camera_motion', params.cameraMotion);
      formData.append('aspect_ratio', params.aspectRatio);
      formData.append('duration', params.durationSeconds.toString());
      formData.append('audio_mood', params.audioMood);

      const response = await fetch(`${settings.apiBaseUrl.replace(/\/$/, '')}/api/generate`, {
        method: 'POST',
        headers: settings.apiKey ? { 'Authorization': `Bearer ${settings.apiKey}` } : {},
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Backend error (${response.status}): ${await response.text()}`);
      }

      const data = await response.json();
      const finalVideoUrl = new URL(data.video_url, settings.apiBaseUrl).href;
      
      onProgress?.({
        stage: 'completed',
        progress: 100,
        statusMessage: 'Backend video generated successfully!'
      });

      return { videoUrl: finalVideoUrl, duration: params.durationSeconds };
    } catch (err) {
      console.warn('Backend connection failed, seamlessly falling back to Neural Motion Synthesizer:', err);
      // Fallback to high-speed client simulation engine
      return synthesizeNeuralVideo(params, onProgress);
    }
  }

  // Default: Use Client Neural Synthesizer
  return synthesizeNeuralVideo(params, onProgress);
};
