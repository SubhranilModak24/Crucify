'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Search, Library, Music2, Heart, Plus, ListMusic, Disc3, LogOut, User } from 'lucide-react';
import { usePlayerStore } from '@/store/playerStore';
import { useAuth } from '@/contexts/AuthContext';
import PlayerControls from '../player/PlayerControls';
import AudioEngine from '../player/AudioEngine';
import NowPlayingSidebar from '../player/NowPlayingSidebar';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Search, label: 'Search', href: '/search' },
  { icon: Library, label: 'Library', href: '/library' },
];

function AuthSection() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  if (user) {
    return (
      <div 
        onClick={() => router.push('/account')}
        className="flex items-center gap-3 bg-black/40 backdrop-blur-md p-1.5 pr-4 rounded-full border border-white/10 hover:bg-black/60 transition-colors group cursor-pointer shadow-lg"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-white/10">
          {user.photoURL ? (
            <img 
              src={user.photoURL} 
              alt={user.displayName || 'User'} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <User size={16} className="text-white/50" suppressHydrationWarning />
            </div>
          )}
        </div>
        <p className="text-sm font-semibold text-white max-w-[120px] truncate">{user.displayName || 'User'}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            signOut();
            router.push('/');
          }}
          className="p-1.5 rounded-full text-white/50 hover:text-red-400 hover:bg-white/10 transition-colors ml-2"
          title="Sign out"
        >
          <LogOut size={14} suppressHydrationWarning />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => router.push('/login')}
      className="flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-primary text-black font-semibold hover:bg-[#1ed760] transition-colors shadow-lg hover:scale-105 transform duration-200"
    >
      <User size={18} suppressHydrationWarning />
      <span>Sign In</span>
    </button>
  );
}


export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { playlists, likedSongIds, createPlaylist } = usePlayerStore();
  const [creatingPlaylist, setCreatingPlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlaylistName('');
      setCreatingPlaylist(false);
    }
  };

  // Prevent hydration mismatch by only rendering persisted state after mount
  const displayPlaylists = mounted ? playlists : [];
  const displayLikedCount = mounted ? likedSongIds.length : 0;

  return (
    <div className="flex h-screen w-full flex-col md:flex-row overflow-hidden mesh-bg">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 flex-col glass-panel border-r border-white/10 z-10">
        {/* Logo */}
        <div className="p-6 pb-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Music2 className="text-primary" size={22} suppressHydrationWarning />
          </div>
          <h1 className="text-xl font-bold text-white tracking-wider">CRUCIFY</h1>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 px-4 mt-6">
          {navItems.map(({ icon: Icon, label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-primary' : 'group-hover:text-primary transition-colors'} suppressHydrationWarning />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mx-6 my-4 h-px bg-white/10" />

        {/* Liked Songs */}
        <div className="px-4">
          <Link
            href="/liked"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              pathname === '/liked'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center flex-shrink-0">
              <Heart size={14} className="text-white" fill="currentColor" suppressHydrationWarning />
            </div>
            <div className="overflow-hidden">
              <span className="text-sm font-medium block truncate">Liked Songs</span>
              <span className="text-xs text-white/30">{displayLikedCount} songs</span>
            </div>
          </Link>
        </div>

        <div className="mx-6 my-3 h-px bg-white/10" />

        {/* Playlists */}
        <div className="flex-1 overflow-y-auto px-4">
          <div className="flex items-center justify-between px-4 mb-3">
            <p className="text-xs text-white/30 uppercase tracking-widest font-semibold">Playlists</p>
            <button
              onClick={() => setCreatingPlaylist(true)}
              className="p-1 rounded-md text-white/30 hover:text-white hover:bg-white/10 transition-all"
              title="Create playlist"
            >
              <Plus size={16} suppressHydrationWarning />
            </button>
          </div>

          {creatingPlaylist && (
            <div className="px-2 mb-3 flex gap-2">
              <input
                value={newPlaylistName}
                onChange={e => setNewPlaylistName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleCreatePlaylist();
                  if (e.key === 'Escape') setCreatingPlaylist(false);
                }}
                placeholder="Playlist name..."
                autoFocus
                className="flex-1 px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none border border-white/10 focus:border-primary/50"
              />
              <button
                onClick={handleCreatePlaylist}
                className="px-2 py-1.5 rounded-lg bg-primary text-black text-xs font-semibold hover:bg-[#1ed760] transition"
              >
                Create
              </button>
            </div>
          )}

          {displayPlaylists.map(pl => {
            const isActive = pathname === `/playlist/${pl.id}`;
            return (
              <Link
                key={pl.id}
                href={`/playlist/${pl.id}`}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-emerald-800 to-teal-500 flex items-center justify-center flex-shrink-0">
                  <Disc3 size={14} className="text-white/80" suppressHydrationWarning />
                </div>
                <div className="overflow-hidden">
                  <span className="text-sm truncate block">{pl.name}</span>
                  <span className="text-xs text-white/30">{pl.trackIds.length} songs</span>
                </div>
              </Link>
            );
          })}

          {displayPlaylists.length === 0 && !creatingPlaylist && (
            <div className="text-white/20 text-xs italic px-4 py-2">
              Click + to create a playlist
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/5">
          <p className="text-[10px] text-white/20 uppercase tracking-wider">Spotify Clone PWA</p>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto pb-36 md:pb-28 relative z-0">
        {/* Top-right Auth Button */}
        <div className="absolute top-4 right-6 z-50 flex justify-end">
          <AuthSection />
        </div>
        {children}
      </main>

      {/* Right Sidebar (Now Playing) */}
      <aside className="hidden min-[900px]:flex w-80 flex-col glass-panel border-l border-white/10 z-10">
        <NowPlayingSidebar />
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-[72px] left-0 right-0 glass-panel border-t border-white/10 flex items-center justify-around py-2 z-40">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
                isActive ? 'text-primary' : 'text-white/50 hover:text-white'
              }`}
            >
              <Icon size={20} suppressHydrationWarning />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
        <Link
          href="/liked"
          className={`flex flex-col items-center gap-1 px-4 py-1 transition-colors ${
            pathname === '/liked' ? 'text-primary' : 'text-white/50 hover:text-white'
          }`}
        >
          <Heart size={20} suppressHydrationWarning />
          <span className="text-[10px] font-medium">Liked</span>
        </Link>
      </nav>

      <PlayerControls />
      <AudioEngine />
    </div>
  );
}
