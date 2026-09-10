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
    title: 'South Africa - 2023',
    date: '2023-04-01',
    description: '',
    youtubeId: 'LNpHhN5UIao',
  },
  {
    id: '2',
    title: 'Cyclades - 2020',
    date: '2020-09-15',
    description: '',
    youtubeId: 'VMHxMziyoVg',
  },
  {
    id: '3',
    title: 'Zermatt - 2021',
    date: '2021-03-01',
    description: '',
    youtubeId: 'H9qMjK1zBOg',
  },
  {
    id: '4',
    title: 'Norway - 2021',
    date: '2021-07-01',
    description: '',
    youtubeId: 'rozaeE2KKxs',
  },
  {
    id: '5',
    title: 'Mexico - 2022',
    date: '2022-04-15',
    description: '',
    youtubeId: 'zx9t6pQjq68',
  },
  {
    id: '6',
    title: 'Mallorca - 2021',
    date: '2021-04-21',
    description: '',
    youtubeId: 'vq41eM7gayU',
  },
  {
    id: '7',
    title: 'Jamaica - 2021',
    date: '2021-11-01',
    description: '',
    youtubeId: '_52HR-LztUI',
  },
  {
    id: '8',
    title: 'Iceland - 2025',
    date: '2025-04-17',
    description: '',
    youtubeId: '04zcweuhUcA',
  },
  {
    id: '9',
    title: 'Japan - 2024',
    date: '2024-01-01',
    description: '',
    youtubeId: '1dZiDMqIR9U',
  },
  {
    id: '10',
    title: 'Croatia - 2022',
    date: '2022-09-01',
    description: '',
    youtubeId: 'KXeRR_ixlII',
  },
  {
    id: '11',
    title: 'Wedding - 2024',
    date: '2024-07-27',
    description: '',
    youtubeId: 'J8J8L4-zJxk',
  },
];

export default [...videos].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);
