'use client';

import { useEffect, useState, useCallback } from 'react';
import { usePlayerStore, Track } from '@/store/playerStore';
import { Play, Pause, Music, Heart, Download, Clock } from 'lucide-react';
import AddToPlaylistMenu from './AddToPlaylistMenu';

interface TrackRowProps {
  track: Track;
  index: number;
  showAlbum?: boolean;
  showArt?: boolean;
  playlistId?: string;
}

export default function TrackRow({ track, index, showAlbum = true, showArt = true, playlistId }: TrackRowProps) {
  const currentTrack = usePlayerStore(s => s.currentTrack);
  const isPlaying = usePlayerStore(s => s.isPlaying);
  const likedSongIds = usePlayerStore(s => s.likedSongIds);
  const playTrack = usePlayerStore(s => s.playTrack);
  const play = usePlayerStore(s => s.play);
  const pause = usePlayerStore(s => s.pause);
  const toggleLike = usePlayerStore(s => s.toggleLike);

  const isCurrentTrack = currentTrack?.id === track.id;
  const isActive = isCurrentTrack && isPlaying;
  const isLiked = likedSongIds.includes(track.id);

  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);

  const handlePlay = useCallback(() => {
    if (isCurrentTrack) {
      if (isPlaying) pause();
      else play();
    } else {
      playTrack(track);
    }
  }, [isCurrentTrack, isPlaying, pause, play, playTrack, track]);

  const handleLike = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(track.id);
  }, [toggleLike, track.id]);

  const handleDownload = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = track.url;
    link.download = track.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [track]);

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      onClick={handlePlay}
      className={`animate-fade-in-up grid grid-cols-[40px_1fr_auto] md:grid-cols-[40px_2fr_1fr_auto_80px] gap-4 px-4 py-3 rounded-lg cursor-pointer group transition-all duration-200 ${
        isCurrentTrack ? 'bg-white/10' : 'hover:bg-white/5'
      }`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Number / Play icon */}
      <div className="flex items-center justify-center">
        {isActive ? (
          <div className="flex gap-[2px] items-end h-4">
            <div className="equalizer-bar" />
            <div className="equalizer-bar" />
            <div className="equalizer-bar" />
          </div>
        ) : (
          <>
            <span className={`text-sm group-hover:hidden ${isCurrentTrack ? 'text-primary' : 'text-white/40'}`}>
              {index + 1}
            </span>
            <Play size={14} className="hidden group-hover:block text-white" fill="currentColor" />
          </>
        )}
      </div>

      {/* Title + Artist */}
      <div className="flex items-center gap-3 overflow-hidden">
        {showArt && (
          <div className="w-10 h-10 rounded bg-white/5 overflow-hidden flex-shrink-0 relative">
            {track.art ? (
              <img src={track.art} alt={track.album} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Music size={16} className="text-white/20" />
              </div>
            )}
          </div>
        )}
        <div className="overflow-hidden">
          <p className={`text-sm font-medium truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
            {track.title}
          </p>
          <p className="text-xs text-white/50 truncate">{track.artist}</p>
        </div>
      </div>

      {/* Album (desktop) */}
      {showAlbum && (
        <div className="hidden md:flex items-center">
          <span className="text-sm text-white/40 truncate">{track.album}</span>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-2 relative">
        <button
          onClick={handleLike}
          className={`p-1.5 rounded-full transition-all ${
            isLiked ? 'text-primary' : 'text-white/0 group-hover:text-white/40 hover:!text-white'
          }`}
          title={isLiked ? 'Unlike' : 'Like'}
        >
          <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
        </button>
        <button
          onClick={handleDownload}
          className="p-1.5 rounded-full text-white/0 group-hover:text-white/40 hover:!text-white transition-all"
          title="Download"
        >
          <Download size={16} />
        </button>
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowPlaylistMenu(!showPlaylistMenu);
            }}
            className="p-1.5 rounded-full text-white/0 group-hover:text-white/40 hover:!text-white transition-all text-lg leading-none"
            title="Add to playlist"
          >
            +
          </button>
          {showPlaylistMenu && (
            <AddToPlaylistMenu
              trackId={track.id}
              onClose={() => setShowPlaylistMenu(false)}
            />
          )}
        </div>
      </div>

      {/* Duration */}
      <div className="hidden md:flex items-center justify-end">
        <span className="text-sm text-white/40 tabular-nums">{formatTime(track.duration)}</span>
      </div>
    </div>
  );
}
