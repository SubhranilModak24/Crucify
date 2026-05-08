import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Spotify Clone PWA',
    short_name: 'SpotifyClone',
    description: 'A high-performance dynamic Spotify clone PWA',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#1DB954',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
