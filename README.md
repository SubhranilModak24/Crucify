# 🎵 CRUCIFY — Spotify Clone PWA

![Crucify Hero](https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop)

CRUCIFY is a high-performance, premium Progressive Web App (PWA) music player built with **Next.js 16**, **Tailwind CSS v4**, and **Firebase**. It features a stunning Glassmorphism UI, real-time cloud synchronization, and offline capabilities.


## ✨ Key Features

### 🎨 Stunning UI/UX
- **Glassmorphism Design**: Frosted glass panels, vibrant mesh gradients, and smooth transitions.
- **Dynamic Equalizer**: Visual feedback during playback with real-time CSS animations.
- **Responsive Layout**: Seamless experience across Desktop, Tablet, and Mobile.
- **High-Performance**: Optimized with Next.js Turbopack for near-instant loads.

### 🎧 Pro Audio Experience
- **Howler.js Engine**: Robust, gapless audio playback with high-fidelity control.
- **Metadata Extraction**: Automatically extracts ID3 tags (Title, Artist, Album) and embedded album art from local files.
- **Smart Queue**: Manage playback queue with ease (shuffle/repeat ready architecture).

### ☁️ Cloud & Synchronization
- **Google Authentication**: Single-click login to sync your music experience across devices.
- **Firestore Real-time Sync**: Your liked songs, custom playlists, and volume preferences are automatically backed up to the cloud.
- **Personalized Feed**: Contextual greetings and personalized shortcuts based on your account.

### 📱 PWA Features
- **Installable**: Add CRUCIFY to your home screen for a native app feel.
- **Offline Mode**: Manual service worker implementation for reliable asset caching.
- **Background Playback**: Keep the music going even when the app is minimized.

## 🛠 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Audio Logic**: [Howler.js](https://howlerjs.com/)
- **Backend**: [Firebase (Auth & Firestore)](https://firebase.google.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Metadata Parsing**: [Music-Metadata](https://github.com/borewit/music-metadata)

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/crucify.git
cd crucify
npm install
```

### 2. Configure Firebase
Create a `.env.local` file in the root and add your Firebase credentials:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Add Your Music
Place your audio files (`.mp3`, `.wav`, `.flac`, `.m4a`) in `public/assets/music/`.

### 4. Run Development Server
```bash
npm run dev
```
The manifest script will automatically run, scanning your music and extracting metadata before the server starts.

## 📁 Project Structure

```text
├── public/
│   ├── assets/
│   │   ├── music/      # Place your raw audio files here
│   │   ├── art/        # Auto-extracted album art
│   │   └── track-manifest.json # Generated metadata
├── scripts/
│   └── generate-manifest.mjs  # Metadata extraction script
├── src/
│   ├── app/            # Next.js App Router pages
│   ├── components/     # React UI components
│   ├── contexts/       # Auth & Global contexts
│   ├── lib/            # Firebase & utility configs
│   └── store/          # Zustand state management
└── tailwind.config.ts  # Tailwind v4 configuration
```

## 📜 License
This project is open-source and available under the [MIT License](LICENSE).

---
Developed with ❤️ by [Subhranil Modak](https://github.com/yourusername)
