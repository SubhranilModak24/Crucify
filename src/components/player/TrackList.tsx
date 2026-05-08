'use client';

import { useEffect, useState } from 'react';
import { usePlayerStore, Track } from '@/store/playerStore';
import { Play, Clock } from 'lucide-react';
import TrackRow from './TrackRow';

export default function TrackList() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const { setQueue, playTrack } = usePlayerStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/assets/track-manifest.json')
      .then(res => res.json())
      .then(data => {
        setTracks(data);
        setQueue(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [setQueue]);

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
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pointer-events-none" />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-3">Your Library</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">All Tracks</h2>
          <p className="text-white/40 text-sm">{tracks.length} {tracks.length === 1 ? 'song' : 'songs'}</p>
        </div>
      </div>

      <div className="px-6 md:px-10 pb-8">
        {tracks.length > 0 && (
          <div className="mb-6">
            <button
              onClick={() => tracks.length > 0 && playTrack(tracks[0])}
              className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-black hover:scale-105 hover:bg-[#1ed760] transition-all duration-200 shadow-lg shadow-primary/30 glow-primary"
            >
              <Play size={24} className="ml-1" fill="black" />
            </button>
          </div>
        )}

        {/* Header */}
        {tracks.length > 0 && (
          <div className="grid grid-cols-[40px_1fr_auto] md:grid-cols-[40px_2fr_1fr_auto_80px] gap-4 px-4 py-2 text-xs text-white/30 uppercase tracking-wider border-b border-white/10 mb-2">
            <span>#</span>
            <span>Title</span>
            <span className="hidden md:block">Album</span>
            <span />
            <span className="hidden md:flex justify-end"><Clock size={14} /></span>
          </div>
        )}

        <div className="flex flex-col">
          {tracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} />
          ))}
        </div>

        {tracks.length === 0 && (
          <div className="text-center py-24 animate-fade-in-up">
            <h3 className="text-xl font-semibold text-white mb-2">No music found</h3>
            <p className="text-white/40 text-sm">
              Add audio files to <code className="text-primary bg-white/5 px-2 py-0.5 rounded text-xs">public/assets/music</code> and restart.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
