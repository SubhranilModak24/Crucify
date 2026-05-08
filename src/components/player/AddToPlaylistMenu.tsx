'use client';

import { useState, useRef, useEffect } from 'react';
import { usePlayerStore } from '@/store/playerStore';
import { Plus, ListMusic } from 'lucide-react';

interface AddToPlaylistMenuProps {
  trackId: string;
  onClose: () => void;
  className?: string;
}

export default function AddToPlaylistMenu({ trackId, onClose, className = '' }: AddToPlaylistMenuProps) {
  const playlists = usePlayerStore(s => s.playlists);
  const addToPlaylist = usePlayerStore(s => s.addToPlaylist);
  const createPlaylist = usePlayerStore(s => s.createPlaylist);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  useEffect(() => {
    if (creating && inputRef.current) inputRef.current.focus();
  }, [creating]);

  const handleAdd = (playlistId: string) => {
    addToPlaylist(playlistId, trackId);
    onClose();
  };

  const handleCreate = () => {
    if (newName.trim()) {
      const id = createPlaylist(newName.trim());
      addToPlaylist(id, trackId);
      onClose();
    }
  };

  return (
    <div
      ref={menuRef}
      onClick={e => e.stopPropagation()}
      className={`w-56 bg-[#18181b] rounded-xl py-2 z-[100] shadow-2xl border border-white/10 max-h-[320px] overflow-y-auto custom-scrollbar ${className || 'absolute right-0 top-full mt-1'}`}
    >
      <p className="px-4 py-1.5 text-xs text-white/40 uppercase tracking-wider font-semibold">Add to playlist</p>

      {creating ? (
        <div className="px-3 py-2 flex gap-2">
          <input
            ref={inputRef}
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleCreate()}
            placeholder="Playlist name"
            className="flex-1 px-3 py-1.5 rounded-lg bg-black/40 text-white text-sm placeholder:text-white/30 focus:outline-none border border-white/10 focus:border-white/20"
          />
          <button onClick={handleCreate} className="px-3 py-1.5 rounded-lg bg-primary text-black text-sm font-medium hover:bg-[#1ed760] transition">
            Add
          </button>
        </div>
      ) : (
        <button
          onClick={() => setCreating(true)}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
        >
          <Plus size={16} />
          Create new playlist
        </button>
      )}

      {playlists.length === 0 && !creating && (
        <div className="px-4 py-3 text-center">
          <p className="text-xs text-white/30 italic">No playlists found</p>
        </div>
      )}

      {playlists.map(pl => (
        <button
          key={pl.id}
          onClick={() => handleAdd(pl.id)}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
        >
          <ListMusic size={16} className="text-white/40" />
          <span className="truncate">{pl.name}</span>
          <span className="ml-auto text-xs text-white/30">{pl.trackIds.length}</span>
        </button>
      ))}
    </div>
  );
}
