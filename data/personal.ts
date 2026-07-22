export interface PersonalPhoto {
  category: string;
  image: string;
  caption: string;
}

const personalPhotos: PersonalPhoto[] = [
  { category: 'Family', image: '/images/personal/Family.jpg', caption: 'Family 1' },
  { category: 'Family', image: '/images/personal/Family 20.jpg', caption: 'Family 2' },
  { category: 'Family', image: '/images/personal/Family3.jpg', caption: 'Family 3' },
  { category: 'Family', image: '/images/personal/Family4.jpg', caption: 'Family 4' },
  { category: 'Family', image: '/images/personal/Hiking5.jpg', caption: 'Family 5' },
  { category: 'Family', image: '/images/personal/Family 7.jpg', caption: 'Family 6' },
  { category: 'Family', image: '/images/personal/Family 9.jpg', caption: 'Family 7' },
  { category: 'Hiking', image: '/images/personal/Hiking2.jpg', caption: 'Hiking 1' },
  { category: 'Hiking', image: '/images/personal/Hiking3.jpg', caption: 'Hiking 2' },
  { category: 'Hiking', image: '/images/personal/Hiking15.jpg', caption: 'Hiking 3' },
  { category: 'Hiking', image: '/images/personal/Hiking16.jpg', caption: 'Hiking 4' },
  { category: 'Hiking', image: '/images/personal/Hiking17.jpg', caption: 'Hiking 5' },
  { category: 'Hiking', image: '/images/personal/Hiking20.jpg', caption: 'Hiking 6' },
  { category: 'Hiking', image: '/images/personal/Hiking21.jpg', caption: 'Hiking 7' },
  { category: 'Hiking', image: '/images/personal/Hiking23.jpg', caption: 'Hiking 8' },
  { category: 'Hiking', image: '/images/personal/Hiking24.jpg', caption: 'Hiking 9' },
  { category: 'Skiing', image: '/images/personal/skiing3.jpeg', caption: 'Skiing 1' },
  { category: 'Skiing', image: '/images/personal/skiing.jpg', caption: 'Skiing 2' },
  { category: 'Skiing', image: '/images/personal/skiing6.jpg', caption: 'Skiing 3' },
  { category: 'Skiing', image: '/images/personal/skiing2.jpg', caption: 'Skiing 4' },
  { category: 'Skiing', image: '/images/personal/skiing4.jpg', caption: 'Skiing 5' },
  { category: 'Skiing', image: '/images/personal/skiing5.jpg', caption: 'Skiing 6' },
];

export default personalPhotos;
