import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Track {
  id: string;
  filename: string;
  url: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  art: string | null;
}

export interface Playlist {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: number;
}

interface PlayerState {
  // Playback
  currentTrack: Track | null;
  queue: Track[];
  isPlaying: boolean;
  volume: number;
  progress: number;
  duration: number;
  seekPosition: number | null;

  // Likes
  likedSongIds: string[];

  // Playlists
  playlists: Playlist[];

  // Playback actions
  setQueue: (tracks: Track[]) => void;
  playTrack: (track: Track) => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  setDuration: (duration: number) => void;
  seek: (position: number) => void;
  clearSeek: () => void;

  // Like actions
  toggleLike: (trackId: string) => void;
  isLiked: (trackId: string) => boolean;

  // Playlist actions
  createPlaylist: (name: string) => string;
  deletePlaylist: (id: string) => void;
  renamePlaylist: (id: string, name: string) => void;
  addToPlaylist: (playlistId: string, trackId: string) => void;
  removeFromPlaylist: (playlistId: string, trackId: string) => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      volume: 1,
      progress: 0,
      duration: 0,
      seekPosition: null,
      likedSongIds: [],
      playlists: [],

      setQueue: (tracks) => set({ queue: tracks }),
      playTrack: (track) => set({ currentTrack: track, isPlaying: true, progress: 0 }),
      play: () => set({ isPlaying: true }),
      pause: () => set({ isPlaying: false }),
      next: () => {
        const { currentTrack, queue } = get();
        if (!currentTrack || queue.length === 0) return;
        const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
        const nextIndex = (currentIndex + 1) % queue.length;
        set({ currentTrack: queue[nextIndex], isPlaying: true, progress: 0 });
      },
      prev: () => {
        const { currentTrack, queue, progress } = get();
        if (!currentTrack || queue.length === 0) return;
        if (progress > 3) {
          set({ seekPosition: 0 });
          return;
        }
        const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
        const prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
        set({ currentTrack: queue[prevIndex], isPlaying: true, progress: 0 });
      },
      setVolume: (volume) => set({ volume }),
      setProgress: (progress) => set({ progress }),
      setDuration: (duration) => set({ duration }),
      seek: (position) => set({ seekPosition: position }),
      clearSeek: () => set({ seekPosition: null }),

      // Likes
      toggleLike: (trackId) => {
        const { likedSongIds } = get();
        if (likedSongIds.includes(trackId)) {
          set({ likedSongIds: likedSongIds.filter(id => id !== trackId) });
        } else {
          set({ likedSongIds: [...likedSongIds, trackId] });
        }
      },
      isLiked: (trackId) => get().likedSongIds.includes(trackId),

      // Playlists
      createPlaylist: (name) => {
        const id = `pl_${Date.now()}`;
        const newPlaylist: Playlist = { id, name, trackIds: [], createdAt: Date.now() };
        set({ playlists: [...get().playlists, newPlaylist] });
        return id;
      },
      deletePlaylist: (id) => {
        set({ playlists: get().playlists.filter(p => p.id !== id) });
      },
      renamePlaylist: (id, name) => {
        set({
          playlists: get().playlists.map(p => (p.id === id ? { ...p, name } : p)),
        });
      },
      addToPlaylist: (playlistId, trackId) => {
        set({
          playlists: get().playlists.map(p =>
            p.id === playlistId && !p.trackIds.includes(trackId)
              ? { ...p, trackIds: [...p.trackIds, trackId] }
              : p
          ),
        });
      },
      removeFromPlaylist: (playlistId, trackId) => {
        set({
          playlists: get().playlists.map(p =>
            p.id === playlistId
              ? { ...p, trackIds: p.trackIds.filter(id => id !== trackId) }
              : p
          ),
        });
      },
    }),
    {
      name: 'crucify-player-storage',
      partialize: (state) => ({
        likedSongIds: state.likedSongIds,
        playlists: state.playlists,
        volume: state.volume,
      }),
    }
  )
);
