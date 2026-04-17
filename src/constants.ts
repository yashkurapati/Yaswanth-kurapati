import { Track } from './types';

export const GRID_SIZE = 20;
export const CANVAS_SIZE = 400;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyberpunk Pulse',
    artist: 'AI Virtuoso',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'Algorithm Flux',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '3',
    title: 'Synthwave Echoes',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    cover: 'https://picsum.photos/seed/synth/400/400',
  },
];
