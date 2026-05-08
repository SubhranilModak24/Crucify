'use client';

import { useEffect, useState } from 'react';
import { usePlayerStore, Track } from '@/store/playerStore';
import { useAuth } from '@/contexts/AuthContext';
import { Play, Heart, Music, Disc3, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, playTrack, setQueue, play, pause, likedSongIds, playlists } = usePlayerStore();
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch('/assets/track-manifest.json')
      .then(res => res.json())
      .then(data => {
        setTracks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handlePlayTrack = (track: Track) => {
    if (currentTrack?.id === track.id) {
      if (isPlaying) pause();
      else play();
    } else {
      setQueue(tracks);
      playTrack(track);
    }
  };

  const likedTracks = tracks.filter(t => likedSongIds.includes(t.id));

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
      {/* Hero Greeting */}
      <div className="relative px-6 md:px-10 pt-10 pb-6">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-purple-900/10 to-transparent pointer-events-none" />
        <div className="relative">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">
            {mounted ? getGreeting() : 'Welcome'}
            {mounted && user?.displayName ? `, ${user.displayName.split(' ')[0]}` : ''}
          </h1>
          <p className="text-white/40 text-sm">Welcome back to CRUCIFY</p>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="px-6 md:px-10 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {/* Liked Songs Card */}
          <Link
            href="/liked"
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-lg overflow-hidden transition-all duration-200 group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center flex-shrink-0">
              <Heart size={22} className="text-white" fill="currentColor" suppressHydrationWarning />
            </div>
            <span className="text-sm font-semibold text-white truncate pr-3">Liked Songs</span>
          </Link>

          {/* Playlist cards */}
          {playlists.slice(0, 5).map(pl => (
            <Link
              key={pl.id}
              href={`/playlist/${pl.id}`}
              className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-lg overflow-hidden transition-all duration-200 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-800 to-teal-500 flex items-center justify-center flex-shrink-0">
                <Disc3 size={22} className="text-white" suppressHydrationWarning />
              </div>
              <span className="text-sm font-semibold text-white truncate pr-3">{pl.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recently Added / All Tracks Section */}
      <div className="px-6 md:px-10 pb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white">Recently Added</h2>
          <Link href="/library" className="text-xs text-white/40 hover:text-white uppercase tracking-wider font-semibold transition-colors">
            Show all
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {tracks.slice(0, 10).map((track) => {
            const isCurrentTrack = currentTrack?.id === track.id;
            const isActive = isCurrentTrack && isPlaying;

            return (
              <div
                key={track.id}
                onClick={() => handlePlayTrack(track)}
                className="group cursor-pointer animate-fade-in-up"
              >
                <div className="relative aspect-square rounded-lg bg-white/5 overflow-hidden mb-3 shadow-lg">
                  {track.art ? (
                    <img src={track.art} alt={track.album} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/10 to-white/5">
                      <Music size={40} className="text-white/20" suppressHydrationWarning />
                    </div>
                  )}
                  {/* Play button overlay */}
                  <button
                    className={`absolute bottom-2 right-2 w-11 h-11 rounded-full bg-primary flex items-center justify-center text-black shadow-xl transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
                    }`}
                  >
                    {isActive ? (
                      <div className="flex gap-[2px] items-end h-4">
                        <div className="equalizer-bar !bg-black" />
                        <div className="equalizer-bar !bg-black" />
                        <div className="equalizer-bar !bg-black" />
                      </div>
                    ) : (
                      <Play size={18} fill="black" className="ml-0.5" suppressHydrationWarning />
                    )}
                  </button>
                </div>
                <h4 className={`text-sm font-semibold truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
                  {track.title}
                </h4>
                <p className="text-xs text-white/40 truncate mt-0.5">{track.artist}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Liked Songs Section */}
      {likedTracks.length > 0 && (
        <div className="px-6 md:px-10 pb-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-primary" suppressHydrationWarning />
              <h2 className="text-xl font-bold text-white">Your Favorites</h2>
            </div>
            <Link href="/liked" className="text-xs text-white/40 hover:text-white uppercase tracking-wider font-semibold transition-colors">
              Show all
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {likedTracks.slice(0, 5).map((track) => {
              const isCurrentTrack = currentTrack?.id === track.id;
              const isActive = isCurrentTrack && isPlaying;

              return (
                <div
                  key={track.id}
                  onClick={() => handlePlayTrack(track)}
                  className="group cursor-pointer animate-fade-in-up"
                >
                  <div className="relative aspect-square rounded-lg bg-white/5 overflow-hidden mb-3 shadow-lg">
                    {track.art ? (
                      <img src={track.art} alt={track.album} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/50 to-blue-900/30">
                        <Heart size={32} className="text-primary/50" suppressHydrationWarning />
                      </div>
                    )}
                    <button
                      className={`absolute bottom-2 right-2 w-11 h-11 rounded-full bg-primary flex items-center justify-center text-black shadow-xl transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
                      }`}
                    >
                      {isActive ? (
                        <div className="flex gap-[2px] items-end h-4">
                          <div className="equalizer-bar !bg-black" />
                          <div className="equalizer-bar !bg-black" />
                          <div className="equalizer-bar !bg-black" />
                        </div>
                      ) : (
                        <Play size={18} fill="black" className="ml-0.5" />
                      )}
                    </button>
                  </div>
                  <h4 className={`text-sm font-semibold truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
                    {track.title}
                  </h4>
                  <p className="text-xs text-white/40 truncate mt-0.5">{track.artist}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
