'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { User, LogOut, Heart, Disc3 } from 'lucide-react';
import { useEffect } from 'react';
import { usePlayerStore } from '@/store/playerStore';

export default function AccountPage() {
  const { user, signOut, loading } = useAuth();
  const router = useRouter();
  const { likedSongIds, playlists } = usePlayerStore();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex gap-1 items-end h-5">
          <div className="equalizer-bar" />
          <div className="equalizer-bar" />
          <div className="equalizer-bar" />
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="min-h-full p-6 md:p-10 max-w-4xl mx-auto animate-fade-in-up">
      <h1 className="text-3xl font-bold text-white mb-8">Account Overview</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/10">
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-6">Profile</h2>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-white/5 flex-shrink-0 shadow-lg">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || 'User'} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-white/5">
                  <User size={40} className="text-white/20" />
                </div>
              )}
            </div>
            <div>
              <p className="text-2xl font-bold text-white mb-1">{user.displayName || 'User'}</p>
              <p className="text-white/40">{user.email}</p>
              <span className="inline-block px-2 py-1 mt-3 bg-primary/20 text-primary text-xs rounded font-semibold">
                Google Auth
              </span>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-colors border border-white/10"
          >
            <LogOut size={18} className="text-white/50" />
            Sign Out
          </button>
        </div>

        {/* Stats Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-2">Library Stats</h2>
          
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center flex-shrink-0">
              <Heart size={20} className="text-white" fill="currentColor" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{likedSongIds.length}</p>
              <p className="text-sm text-white/40">Liked Songs</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-800 to-teal-500 flex items-center justify-center flex-shrink-0">
              <Disc3 size={20} className="text-white/80" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{playlists.length}</p>
              <p className="text-sm text-white/40">Custom Playlists</p>
            </div>
          </div>
          
          <p className="text-xs text-white/30 text-center mt-auto pt-4">
            Your preferences are securely synced to the cloud.
          </p>
        </div>
      </div>
    </div>
  );
}
