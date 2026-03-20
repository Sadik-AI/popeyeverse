import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p className="text-sm">&copy; 2025 PopeyeVerse AI — Ahoy!</p>
        <p className="text-xs mt-2">By uploading an image, you confirm you own the rights to it.</p>
      </div>
    </footer>
  );
};

export default Footer;