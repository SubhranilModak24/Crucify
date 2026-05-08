'use client';

import React, { useState } from 'react';
import { usePlayerStore } from '@/store/playerStore';
import { Music, Heart, MoreHorizontal, PlusCircle } from 'lucide-react';
import AddToPlaylistMenu from './AddToPlaylistMenu';

export default function NowPlayingSidebar() {
  const { currentTrack, likedSongIds, toggleLike } = usePlayerStore();
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-8 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
          <Music size={32} suppressHydrationWarning />
        </div>
        <div className="space-y-1">
          <h3 className="text-white/60 font-semibold">Loading...</h3>
        </div>
      </div>
    );
  }

  if (!currentTrack) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-8 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/20">
          <Music size={32} suppressHydrationWarning />
        </div>
        <div className="space-y-1">
          <h3 className="text-white/60 font-semibold">No track playing</h3>
          <p className="text-white/30 text-xs">Select a track to see details here</p>
        </div>
      </div>
    );
  }

  const isLiked = likedSongIds.includes(currentTrack.id);

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="p-6 pb-2 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">Now Playing</h2>
        <div className="flex items-center gap-2">
           <button 
            onClick={() => toggleLike(currentTrack.id)}
            className={`p-2 rounded-full transition-colors ${isLiked ? 'text-primary' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
          >
            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} suppressHydrationWarning />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar">
        {/* Album Art */}
        <div className="aspect-square w-full rounded-2xl shadow-2xl bg-white/5 mb-6 group relative">
          <div className="w-full h-full rounded-2xl overflow-hidden">
            {currentTrack.art ? (
              <img 
                src={currentTrack.art} 
                alt={currentTrack.album} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Music size={64} className="text-white/10" suppressHydrationWarning />
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => setShowPlaylistMenu(!showPlaylistMenu)}
                className="bg-primary text-black p-3 rounded-full shadow-lg hover:scale-110 transition active:scale-95"
                title="Add to Playlist"
              >
                <PlusCircle size={24} suppressHydrationWarning />
              </button>
          </div>
          
          {showPlaylistMenu && (
            <div className="absolute top-full left-0 right-0 mt-2 z-[110] flex justify-center">
              <AddToPlaylistMenu 
                trackId={currentTrack.id} 
                onClose={() => setShowPlaylistMenu(false)} 
                className="relative right-auto top-auto mt-0 shadow-3xl"
              />
            </div>
          )}
        </div>

        {/* Track Info */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-white tracking-tight leading-tight">{currentTrack.title}</h1>
            <p className="text-lg text-white/60 font-medium">{currentTrack.artist}</p>
          </div>

          <div className="pt-4 border-t border-white/10">
             <p className="text-xs text-white/30 uppercase tracking-widest font-semibold mb-3">Album</p>
             <p className="text-sm text-white/70">{currentTrack.album}</p>
          </div>

          <div className="pt-6">
            <button 
              onClick={() => setShowPlaylistMenu(!showPlaylistMenu)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition group"
            >
              <PlusCircle size={18} className="text-primary group-hover:scale-110 transition-transform" suppressHydrationWarning />
              <span>Add to Playlist</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
