export interface Video {
  id: string;
  title: string;
  date: string; // ISO date string, e.g. "2024-03-15"
  description: string;
  youtubeId: string; // YouTube video ID (the part after ?v=)
}

// TODO: replace placeholder entries with your actual unlisted YouTube video IDs
const videos: Video[] = [
  {
    id: '1',
    title: 'Placeholder Video One',
    date: '2024-01-01',
    description: 'TODO: replace with your video title and description.',
    youtubeId: 'dQw4w9WgXcQ', // TODO: replace with real unlisted YouTube ID
  },
  {
    id: '2',
    title: 'Placeholder Video Two',
    date: '2024-02-15',
    description: 'TODO: replace with your video title and description.',
    youtubeId: 'dQw4w9WgXcQ', // TODO: replace with real unlisted YouTube ID
  },
  {
    id: '3',
    title: 'Placeholder Video Three',
    date: '2024-03-20',
    description: 'TODO: replace with your video title and description.',
    youtubeId: 'dQw4w9WgXcQ', // TODO: replace with real unlisted YouTube ID
  },
];

export default videos;
