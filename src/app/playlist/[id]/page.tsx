'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { usePlayerStore, Track } from '@/store/playerStore';
import { Play, Clock, Trash2, Disc3, Pencil } from 'lucide-react';
import TrackRow from '@/components/player/TrackRow';

export default function PlaylistPage() {
  const params = useParams();
  const router = useRouter();
  const playlistId = params.id as string;

  const [allTracks, setAllTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');

  const { playlists, setQueue, playTrack, deletePlaylist, renamePlaylist } = usePlayerStore();

  const playlist = playlists.find(p => p.id === playlistId);

  useEffect(() => {
    fetch('/assets/track-manifest.json')
      .then(res => res.json())
      .then(data => {
        setAllTracks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (!playlist) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white/40">Playlist not found</div>
      </div>
    );
  }

  const playlistTracks = playlist.trackIds
    .map(id => allTracks.find(t => t.id === id))
    .filter(Boolean) as Track[];

  const handlePlayAll = () => {
    if (playlistTracks.length > 0) {
      setQueue(playlistTracks);
      playTrack(playlistTracks[0]);
    }
  };

  const handleDelete = () => {
    deletePlaylist(playlistId);
    router.push('/');
  };

  const handleRename = () => {
    if (editName.trim()) {
      renamePlaylist(playlistId, editName.trim());
      setEditing(false);
    }
  };

  const startEdit = () => {
    setEditName(playlist.name);
    setEditing(true);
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
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 via-teal-900/10 to-transparent pointer-events-none" />
        <div className="relative flex items-end gap-6">
          <div className="w-48 h-48 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-500 flex items-center justify-center shadow-2xl flex-shrink-0 hidden md:flex">
            <Disc3 size={64} className="text-white/80" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2">Playlist</p>
            {editing ? (
              <div className="flex gap-3 items-center mb-3">
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleRename()}
                  autoFocus
                  className="text-3xl md:text-5xl font-bold text-white bg-white/10 border border-white/20 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                />
                <button onClick={handleRename} className="px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-[#1ed760] transition">
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm hover:bg-white/20 transition">
                  Cancel
                </button>
              </div>
            ) : (
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-3 group cursor-pointer" onClick={startEdit}>
                {playlist.name}
                <Pencil size={18} className="inline ml-3 opacity-0 group-hover:opacity-50 transition-opacity" />
              </h2>
            )}
            <p className="text-white/40 text-sm">{playlistTracks.length} {playlistTracks.length === 1 ? 'song' : 'songs'}</p>
          </div>
        </div>
      </div>

      <div className="px-6 md:px-10 pb-8">
        <div className="flex items-center gap-4 mb-6">
          {playlistTracks.length > 0 && (
            <button
              onClick={handlePlayAll}
              className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-black hover:scale-105 hover:bg-[#1ed760] transition-all duration-200 shadow-lg shadow-primary/30 glow-primary"
            >
              <Play size={24} className="ml-1" fill="black" />
            </button>
          )}
          <button
            onClick={handleDelete}
            className="p-3 rounded-full text-white/30 hover:text-red-400 hover:bg-red-400/10 transition-all"
            title="Delete playlist"
          >
            <Trash2 size={20} />
          </button>
        </div>

        {playlistTracks.length > 0 && (
          <div className="grid grid-cols-[40px_1fr_auto] md:grid-cols-[40px_2fr_1fr_auto_80px] gap-4 px-4 py-2 text-xs text-white/30 uppercase tracking-wider border-b border-white/10 mb-2">
            <span>#</span>
            <span>Title</span>
            <span className="hidden md:block">Album</span>
            <span />
            <span className="hidden md:flex justify-end"><Clock size={14} /></span>
          </div>
        )}

        <div className="flex flex-col">
          {playlistTracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} playlistId={playlistId} />
          ))}
        </div>

        {playlistTracks.length === 0 && (
          <div className="text-center py-24 animate-fade-in-up">
            <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Disc3 size={32} className="text-white/20" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">This playlist is empty</h3>
            <p className="text-white/40 text-sm">Use the + button on any track to add songs here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
