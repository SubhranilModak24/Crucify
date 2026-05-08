'use client';

import { usePlayerStore } from '@/store/playerStore';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Volume1, Music, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import Slider from './Slider';

export default function PlayerControls() {
  const { currentTrack, isPlaying, play, pause, next, prev, progress, duration, seek, volume, setVolume, likedSongIds, toggleLike } = usePlayerStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const isCurrentLiked = currentTrack ? likedSongIds.includes(currentTrack.id) : false;

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-white/10 px-4 py-3 md:px-6 z-50">
      <div className="flex items-center justify-between gap-4">
        {/* Track Info */}
        <div className="flex items-center w-full md:w-1/3 gap-3 min-w-0">
          {currentTrack ? (
            <>
              <div className="w-12 h-12 rounded-md bg-white/10 overflow-hidden flex-shrink-0 shadow-lg">
                {currentTrack.art ? (
                  <img src={currentTrack.art} alt="album art" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5">
                    <Music size={18} className="text-white/30" suppressHydrationWarning />
                  </div>
                )}
              </div>
              <div className="overflow-hidden min-w-0 flex-1 md:flex-initial">
                <h3 className="text-white text-sm font-semibold truncate">{currentTrack.title}</h3>
                <p className="text-white/50 text-xs truncate">{currentTrack.artist}</p>
              </div>
              {/* Like button */}
              <button
                onClick={() => toggleLike(currentTrack.id)}
                className={`flex-shrink-0 p-1.5 transition-colors ${isCurrentLiked ? 'text-primary' : 'text-white/30 hover:text-white'}`}
              >
                <Heart size={16} fill={isCurrentLiked ? 'currentColor' : 'none'} suppressHydrationWarning />
              </button>
              {/* Mobile Play/Pause */}
              <div className="md:hidden flex-shrink-0">
                  <button
                    onClick={isPlaying ? pause : play}
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition"
                  >
                    {isPlaying ? <Pause size={18} fill="black" suppressHydrationWarning /> : <Play size={18} fill="black" className="ml-0.5" suppressHydrationWarning />}
                  </button>
              </div>
            </>
          ) : (
            <div className="text-white/30 text-sm">Select a track to play</div>
          )}
        </div>

        {/* Center Controls (Desktop) */}
        <div className="hidden md:flex flex-col items-center w-2/5 max-w-lg gap-1.5">
          <div className="flex items-center gap-5">
            <button onClick={prev} className="text-white/50 hover:text-white transition-colors">
              <SkipBack size={18} fill="currentColor" suppressHydrationWarning />
            </button>
            <button
              onClick={isPlaying ? pause : play}
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={18} fill="black" suppressHydrationWarning /> : <Play size={18} fill="black" className="ml-0.5" suppressHydrationWarning />}
            </button>
            <button onClick={next} className="text-white/50 hover:text-white transition-colors">
              <SkipForward size={18} fill="currentColor" suppressHydrationWarning />
            </button>
          </div>
          <div className="w-full flex items-center gap-2 text-[11px] text-white/40">
            <span className="w-10 text-right tabular-nums">{formatTime(progress)}</span>
            <Slider
              min={0}
              max={duration || 100}
              step={0.1}
              value={progress}
              onChange={seek}
              className="flex-1"
            />
            <span className="w-10 tabular-nums">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume (Desktop) */}
        <div className="hidden md:flex items-center justify-end w-1/3 gap-2">
          <button onClick={() => setVolume(volume === 0 ? 1 : 0)} className="text-white/50 hover:text-white transition-colors">
            <VolumeIcon size={18} suppressHydrationWarning />
          </button>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={setVolume}
            className="w-32"
          />
        </div>
      </div>

      {/* Mobile progress bar */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-[2px] bg-white/10">
        <div
          className="h-full bg-primary transition-[width] duration-200 ease-linear"
          style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
        />
      </div>
    </div>
  );
}
