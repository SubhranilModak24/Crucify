import { db } from './firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Playlist } from '@/store/playerStore';

export interface UserData {
  likedSongIds: string[];
  playlists: Playlist[];
  volume: number;
}

/**
 * Load user data from Firestore
 */
export async function loadUserData(uid: string): Promise<UserData | null> {
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserData;
    }
    return null;
  } catch (error) {
    console.error('Error loading user data:', error);
    return null;
  }
}

/**
 * Save user data to Firestore
 */
export async function saveUserData(uid: string, data: UserData): Promise<void> {
  try {
    const docRef = doc(db, 'users', uid);
    await setDoc(docRef, data, { merge: true });
  } catch (error) {
    console.error('Error saving user data:', error);
  }
}
