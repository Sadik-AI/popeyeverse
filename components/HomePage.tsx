import React, { useState, useCallback, useMemo } from 'react';
import { VideoStyle } from '../types';
import { generateVideo, API_BASE_URL } from '../services/videoService';
import { UploadIcon } from './icons/UploadIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

const HomePage: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<VideoStyle>(VideoStyle.CINEMATIC);
  const [isLoading, setIsLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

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
        setVideoUrl(null); // Reset video on new image
        setError(null);
      } else {
        setError('Please upload a valid image file (PNG, JPG).');
      }
    }
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }
    
    if (API_BASE_URL === 'YOUR_BACKEND_API_URL_HERE') {
      setError('API endpoint not configured. Please set API_BASE_URL in services/videoService.ts');
      return;
    }

    setError(null);
    setIsLoading(true);
    setVideoUrl(null);

    try {
      const result = await generateVideo({ image: imageFile, prompt, style });
      // Construct the full URL for the video resource
      const finalVideoUrl = new URL(result.video_url, API_BASE_URL).href;
      setVideoUrl(finalVideoUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const styleOptions = useMemo(() => Object.values(VideoStyle), []);

  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Turn Your Images Into</h2>
        <h2 className="text-3xl md:text-4xl font-bold text-popeye-blue">Short Cinematic AI Videos</h2>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="image-upload" className="block text-sm font-medium text-gray-700 mb-2">1. Upload Image</label>
              <label 
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`flex justify-center items-center w-full h-64 px-6 pt-5 pb-6 border-2 ${isDragging ? 'border-popeye-blue' : 'border-gray-300'} border-dashed rounded-md cursor-pointer transition-colors duration-300`}>
                <div className="space-y-1 text-center">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="mx-auto max-h-56 object-contain rounded-md" />
                  ) : (
                    <>
                      <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <p className="pl-1">Drag & drop or <span className="text-popeye-blue font-semibold">browse</span></p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                    </>
                  )}
                </div>
                <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleFileChange(e.target.files)} />
              </label>
            </div>

            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">2. Add a Prompt (Optional)</label>
              <textarea id="prompt" name="prompt" rows={3} value={prompt} onChange={(e) => setPrompt(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-popeye-blue focus:ring-popeye-blue sm:text-sm" placeholder="e.g., a beautiful sunset, a car driving fast..."></textarea>
            </div>

            <div>
              <label htmlFor="style" className="block text-sm font-medium text-gray-700">3. Select a Style</label>
              <select id="style" name="style" value={style} onChange={(e) => setStyle(e.target.value as VideoStyle)} className="mt-1 block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-popeye-blue focus:outline-none focus:ring-popeye-blue sm:text-sm">
                {styleOptions.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <button type="submit" disabled={isLoading || !imageFile} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-popeye-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed transition-transform transform hover:scale-105 duration-300">
                {isLoading ? <><SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5" /> Generating...</> : 'Generate Video'}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center h-full min-h-[400px]">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 self-start">Generated Video</h3>
          <div className="w-full h-full flex justify-center items-center bg-gray-100 rounded-lg">
            {isLoading && (
                <div className="text-center">
                    <SpinnerIcon className="mx-auto h-12 w-12 text-popeye-blue animate-spin" />
                    <p className="mt-2 text-gray-600">Generating your masterpiece...</p>
                    <p className="text-sm text-gray-500">This may take a moment.</p>
                </div>
            )}
            {error && <p className="text-red-500 text-center p-4">{error}</p>}
            {videoUrl && !isLoading && (
              <div className="w-full flex flex-col items-center">
                <video src={videoUrl} controls autoPlay loop className="max-w-full rounded-lg shadow-md max-h-[400px]" />
                 <a href={videoUrl} download="popeyeverse_video.mp4" className="mt-4 inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-popeye-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105 duration-300">
                    Download Video
                </a>
              </div>
            )}
            {!isLoading && !videoUrl && !error && (
                <div className="text-center text-gray-500">
                    <p>Your video will appear here.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
