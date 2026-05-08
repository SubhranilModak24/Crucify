import fs from 'fs/promises';
import path from 'path';
import { parseFile } from 'music-metadata';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MUSIC_DIR = path.join(__dirname, '../public/assets/music');
const OUTPUT_FILE = path.join(__dirname, '../public/assets/track-manifest.json');
const ALBUM_ART_DIR = path.join(__dirname, '../public/assets/art');

async function generateManifest() {
  try {
    // Ensure directories exist
    await fs.mkdir(MUSIC_DIR, { recursive: true });
    await fs.mkdir(ALBUM_ART_DIR, { recursive: true });

    const files = await fs.readdir(MUSIC_DIR);
    const audioFiles = files.filter(f => f.endsWith('.mp3') || f.endsWith('.wav') || f.endsWith('.flac') || f.endsWith('.m4a'));

    const manifest = [];

    for (const file of audioFiles) {
      const filePath = path.join(MUSIC_DIR, file);
      const metadata = await parseFile(filePath);

      let artPath = null;
      if (metadata.common.picture && metadata.common.picture.length > 0) {
        const pic = metadata.common.picture[0];
        const ext = pic.format === 'image/jpeg' ? 'jpg' : pic.format === 'image/png' ? 'png' : 'webp';
        const artFilename = `${path.parse(file).name}_art.${ext}`;
        const artWritePath = path.join(ALBUM_ART_DIR, artFilename);
        await fs.writeFile(artWritePath, pic.data);
        artPath = `/assets/art/${artFilename}`;
      }

      manifest.push({
        id: file,
        filename: file,
        url: `/assets/music/${file}`,
        title: metadata.common.title || path.parse(file).name,
        artist: metadata.common.artist || 'Unknown Artist',
        album: metadata.common.album || 'Unknown Album',
        duration: metadata.format.duration || 0,
        art: artPath
      });
    }

    await fs.writeFile(OUTPUT_FILE, JSON.stringify(manifest, null, 2));
    console.log(`Generated manifest with ${manifest.length} tracks.`);
  } catch (error) {
    console.error('Error generating manifest:', error);
    process.exit(1);
  }
}

generateManifest();
