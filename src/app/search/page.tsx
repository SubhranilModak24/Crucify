'use client';

import { useState, useEffect, useMemo } from 'react';
import { usePlayerStore, Track } from '@/store/playerStore';
import { Search as SearchIcon } from 'lucide-react';
import TrackRow from '@/components/player/TrackRow';

export default function SearchPage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [query, setQuery] = useState('');
  const { setQueue } = usePlayerStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/assets/track-manifest.json')
      .then(res => res.json())
      .then(data => {
        setTracks(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return tracks.filter(
      t =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    );
  }, [query, tracks]);

  // Set filtered tracks as queue when searching
  useEffect(() => {
    if (filtered.length > 0) setQueue(filtered);
  }, [filtered, setQueue]);

  return (
    <div className="min-h-full p-6 md:p-10">
      {/* Search Input */}
      <div className="relative max-w-lg mb-10">
        <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
          className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/10 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 focus:bg-white/15 transition-all"
        />
      </div>

      {loading && <div className="text-white/40 text-sm">Loading...</div>}

      {!loading && !query.trim() && (
        <div className="text-center py-20 animate-fade-in-up">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6">
            <SearchIcon size={32} className="text-white/20" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Search your library</h3>
          <p className="text-white/40 text-sm">Find songs by title, artist, or album</p>
        </div>
      )}

      {!loading && query.trim() && filtered.length === 0 && (
        <div className="text-center py-20 animate-fade-in-up">
          <h3 className="text-xl font-semibold text-white mb-2">No results found</h3>
          <p className="text-white/40 text-sm">Try a different search term</p>
        </div>
      )}

      {filtered.length > 0 && (
        <div className="flex flex-col">
          {filtered.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
