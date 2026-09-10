export interface PersonalPhoto {
  category: string;
  image: string;
  caption: string;
}

const personalPhotos: PersonalPhoto[] = [
  { category: 'Family', image: '/images/personal/Family.jpg', caption: 'Family 1' },
  { category: 'Family', image: '/images/personal/Family 20.jpg', caption: 'Family 2' },
  { category: 'Family', image: '/images/personal/Family3.jpg', caption: 'Family 3' },
  { category: 'Hiking', image: '/images/personal/Hiking2.jpg', caption: 'Hiking 1' },
  { category: 'Hiking', image: '/images/personal/Hiking16.jpg', caption: 'Hiking 2' },
  { category: 'Hiking', image: '/images/personal/Hiking17.jpg', caption: 'Hiking 3' },
  { category: 'Hiking', image: '/images/personal/Hiking20.jpg', caption: 'Hiking 4' },
  { category: 'Hiking', image: '/images/personal/Hiking23.jpg', caption: 'Hiking 5' },
  { category: 'Skiing', image: '/images/personal/skiing3.jpeg', caption: 'Skiing 1' },
  { category: 'Skiing', image: '/images/personal/skiing6.jpg', caption: 'Skiing 2' },
  { category: 'Skiing', image: '/images/personal/skiing2.jpg', caption: 'Skiing 3' },
  { category: 'Skiing', image: '/images/personal/skiing5.jpg', caption: 'Skiing 4' },
];

export default personalPhotos;
