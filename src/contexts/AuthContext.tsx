'use client';

import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import { loadUserData, saveUserData } from '@/lib/firestore';
import { usePlayerStore } from '@/store/playerStore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);

      if (firebaseUser) {
        // Load user data from Firestore and hydrate Zustand store
        const userData = await loadUserData(firebaseUser.uid);
        if (userData) {
          const store = usePlayerStore.getState();
          // Only overwrite if Firestore has data (merge strategy)
          if (userData.likedSongIds?.length > 0 || userData.playlists?.length > 0) {
            usePlayerStore.setState({
              likedSongIds: userData.likedSongIds || [],
              playlists: userData.playlists || [],
              volume: userData.volume ?? store.volume,
            });
          }
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const syncUnsubscribeRef = useRef<(() => void) | null>(null);

  // Sync Zustand store changes to Firestore when user is logged in
  useEffect(() => {
    if (!user) {
      if (syncUnsubscribeRef.current) {
        syncUnsubscribeRef.current();
        syncUnsubscribeRef.current = null;
      }
      return;
    }

    const unsubscribe = usePlayerStore.subscribe((state, prevState) => {
      const changed =
        state.likedSongIds !== prevState.likedSongIds ||
        state.playlists !== prevState.playlists ||
        state.volume !== prevState.volume;

      if (changed && user) {
        saveUserData(user.uid, {
          likedSongIds: state.likedSongIds,
          playlists: state.playlists,
          volume: state.volume,
        });
      }
    });

    syncUnsubscribeRef.current = unsubscribe;

    return () => {
      if (syncUnsubscribeRef.current) {
        syncUnsubscribeRef.current();
        syncUnsubscribeRef.current = null;
      }
    };
  }, [user]);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const userData = await loadUserData(result.user.uid);
      const store = usePlayerStore.getState();
      
      if (userData) {
        usePlayerStore.setState({
          likedSongIds: userData.likedSongIds || [],
          playlists: userData.playlists || [],
          volume: userData.volume ?? store.volume,
        });
      } else {
        await saveUserData(result.user.uid, {
          likedSongIds: store.likedSongIds,
          playlists: store.playlists,
          volume: store.volume,
        });
      }
    } catch (error) {
      console.error('Google sign-in error:', error);
    }
  };

  const signOut = async () => {
    try {
      // 1. IMMEDIATELY stop syncing store changes
      if (syncUnsubscribeRef.current) {
        syncUnsubscribeRef.current();
        syncUnsubscribeRef.current = null;
      }

      // 2. Sign out from Firebase
      await firebaseSignOut(auth);
      
      // 3. Clear the store now that sync is disabled
      usePlayerStore.setState({
        likedSongIds: [],
        playlists: [],
        currentTrack: null,
        isPlaying: false,
        progress: 0,
      });
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
