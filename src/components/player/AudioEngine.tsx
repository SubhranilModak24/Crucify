'use client';

import { useEffect, useRef } from 'react';
import { Howl, Howler } from 'howler';
import { usePlayerStore } from '@/store/playerStore';

export default function AudioEngine() {
  const currentTrack = usePlayerStore(state => state.currentTrack);
  const isPlaying = usePlayerStore(state => state.isPlaying);
  const volume = usePlayerStore(state => state.volume);
  const seekPosition = usePlayerStore(state => state.seekPosition);
  
  const setProgress = usePlayerStore(state => state.setProgress);
  const setDuration = usePlayerStore(state => state.setDuration);
  const next = usePlayerStore(state => state.next);
  const clearSeek = usePlayerStore(state => state.clearSeek);

  const soundRef = useRef<Howl | null>(null);
  const reqRef = useRef<number | null>(null);

  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.unload();
      soundRef.current = null;
    }

    if (currentTrack) {
      const sound = new Howl({
        src: [currentTrack.url],
        html5: true,
        volume: volume,
        onplay: () => {
          setDuration(sound.duration());
        },
        onend: () => {
          next();
        },
      });
      
      soundRef.current = sound;
      
      if (isPlaying) {
        sound.play();
      }
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [currentTrack]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (soundRef.current) {
      if (isPlaying) {
        if (!soundRef.current.playing()) {
          soundRef.current.play();
        }
      } else {
        soundRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    Howler.volume(volume);
  }, [volume]);

  useEffect(() => {
    if (soundRef.current && seekPosition !== null) {
      soundRef.current.seek(seekPosition);
      clearSeek();
    }
  }, [seekPosition, clearSeek]);

  useEffect(() => {
    const updateProgress = () => {
      if (soundRef.current && soundRef.current.playing()) {
        const seek = soundRef.current.seek();
        if (typeof seek === 'number') {
          setProgress(seek);
        }
      }
      reqRef.current = requestAnimationFrame(updateProgress);
    };
    reqRef.current = requestAnimationFrame(updateProgress);
    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [setProgress]);

  return null;
}
