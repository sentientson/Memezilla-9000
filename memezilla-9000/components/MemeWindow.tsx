
import React, { useState } from 'react';
import { Meme } from '../types';
import RetroButton from './RetroButton';

interface MemeWindowProps {
  meme: Meme;
  onSave: (meme: Meme) => void;
  isSaved?: boolean;
}

const MemeWindow: React.FC<MemeWindowProps> = ({ meme, onSave, isSaved = false }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const link = document.createElement('a');
      link.href = meme.imageUrl;
      link.download = `memezilla-${meme.topic.replace(/\s+/g, '-').toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error(e);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Check out this meme about ${meme.topic}`,
          text: `Generated on MemeZilla 9000!`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      alert('Sharing is not supported in this browser. Copy the URL!');
    }
  };

  return (
    <div className="bg-[#c0c0c0] retro-border w-full max-w-md mx-auto mb-8 shadow-xl">
      {/* Title Bar */}
      <div className="win95-title flex items-center justify-between px-2 py-1 m-1">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 border border-black flex items-center justify-center text-[10px] font-bold">M</div>
          <span className="text-white text-sm font-bold truncate">Meme_Viewer - {meme.topic}</span>
        </div>
        <div className="flex gap-1">
          <button className="bg-[#c0c0c0] retro-border px-2 text-xs font-bold leading-none">_</button>
          <button className="bg-[#c0c0c0] retro-border px-2 text-xs font-bold leading-none">X</button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex gap-2 px-2 py-1 text-xs border-b border-gray-600">
        <span className="cursor-pointer hover:bg-gray-300 px-1 underline decoration-dotted">File</span>
        <span className="cursor-pointer hover:bg-gray-300 px-1 underline decoration-dotted">Edit</span>
        <span className="cursor-pointer hover:bg-gray-300 px-1 underline decoration-dotted">Help</span>
      </div>

      {/* Content Area */}
      <div className="p-4">
        <div className="bg-black retro-border-inset p-1 aspect-square overflow-hidden mb-4">
          <img 
            src={meme.imageUrl} 
            alt={meme.topic} 
            className="w-full h-full object-cover rendering-pixelated"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <RetroButton onClick={handleDownload} disabled={isDownloading}>
            💾 Download
          </RetroButton>
          <RetroButton onClick={handleShare}>
            📢 Share
          </RetroButton>
          <RetroButton onClick={() => onSave(meme)} disabled={isSaved}>
            {isSaved ? '✅ Saved' : '📥 Save'}
          </RetroButton>
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-2 retro-border-inset px-2 py-1 text-xs flex justify-between bg-[#c0c0c0]">
        <span>Generated: {new Date(meme.timestamp).toLocaleTimeString()}</span>
        <span>Resolution: 1024x1024</span>
      </div>
    </div>
  );
};

export default MemeWindow;
