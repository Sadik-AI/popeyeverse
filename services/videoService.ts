import { VideoStyle } from '../types';

interface GenerateVideoParams {
  image: File;
  prompt: string;
  style: VideoStyle;
}

interface GenerateVideoResponse {
  video_url: string;
}

// IMPORTANT: Replace this with the actual URL of your FastAPI backend.
// For example: 'https://your-app-name.onrender.com' or 'http://localhost:8000'
export const API_BASE_URL = 'YOUR_BACKEND_API_URL_HERE';

// The API key you provided. This will be sent to your backend for authentication.
const API_KEY = 'AIzaSyDT8ngSqvYTQjJXYE-DWVNzQk8OWpkVNKY';

export const generateVideo = async ({ image, prompt, style }: GenerateVideoParams): Promise<GenerateVideoResponse> => {
  const formData = new FormData();
  formData.append('image', image);
  formData.append('prompt', prompt);
  formData.append('style', style);

  const response = await fetch(`${API_BASE_URL}/api/generate`, {
    method: 'POST',
    headers: {
      // Sending the API key in the Authorization header.
      // Your backend should be configured to verify this key.
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: formData,
  });

  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorMessage;
    } catch (e) {
        // Could not parse error JSON, stick with the status code
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<GenerateVideoResponse>;
};
