'use client';

import { useEffect, useState } from 'react';
import { usePlayerStore, Track } from '@/store/playerStore';
import { Heart, Play, Clock } from 'lucide-react';
import TrackRow from '@/components/player/TrackRow';

export default function LikedPage() {
  const [allTracks, setAllTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const { likedSongIds, setQueue, playTrack } = usePlayerStore();

  useEffect(() => {
    fetch('/assets/track-manifest.json')
      .then(res => res.json())
      .then(data => {
        setAllTracks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const likedTracks = allTracks.filter(t => likedSongIds.includes(t.id));

  const handlePlayAll = () => {
    if (likedTracks.length > 0) {
      setQueue(likedTracks);
      playTrack(likedTracks[0]);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex gap-1 items-end h-5">
          <div className="equalizer-bar" />
          <div className="equalizer-bar" />
          <div className="equalizer-bar" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      {/* Hero */}
      <div className="relative px-6 md:px-10 pt-12 pb-8">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-800/30 via-blue-900/15 to-transparent pointer-events-none" />
        <div className="relative flex items-end gap-6">
          <div className="w-48 h-48 rounded-xl bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center shadow-2xl flex-shrink-0 hidden md:flex">
            <Heart size={64} className="text-white" fill="currentColor" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2">Playlist</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-3">Liked Songs</h2>
            <p className="text-white/40 text-sm">{likedTracks.length} {likedTracks.length === 1 ? 'song' : 'songs'}</p>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-10 pb-8">
        {likedTracks.length > 0 && (
          <div className="mb-6">
            <button
              onClick={handlePlayAll}
              className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-black hover:scale-105 hover:bg-[#1ed760] transition-all duration-200 shadow-lg shadow-primary/30 glow-primary"
            >
              <Play size={24} className="ml-1" fill="black" />
            </button>
          </div>
        )}

        {likedTracks.length > 0 && (
          <div className="grid grid-cols-[40px_1fr_auto] md:grid-cols-[40px_2fr_1fr_auto_80px] gap-4 px-4 py-2 text-xs text-white/30 uppercase tracking-wider border-b border-white/10 mb-2">
            <span>#</span>
            <span>Title</span>
            <span className="hidden md:block">Album</span>
            <span />
            <span className="hidden md:flex justify-end"><Clock size={14} /></span>
          </div>
        )}

        <div className="flex flex-col">
          {likedTracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} />
          ))}
        </div>

        {likedTracks.length === 0 && (
          <div className="text-center py-24 animate-fade-in-up">
            <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Heart size={32} className="text-white/20" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Songs you like will appear here</h3>
            <p className="text-white/40 text-sm">Click the heart icon on any track to save it.</p>
          </div>
        )}
      </div>
    </div>
  );
}
