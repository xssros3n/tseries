export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  cover: string;
  category: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
  audioUrl: string;
  category: 'bollywood' | 'regional' | 'pop';
}

export interface Video {
  id: string;
  title: string;
  youtubeId: string;
  views: string;
  category: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  genre: string;
  albums: number;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface UpcomingRelease {
  id: string;
  title: string;
  artist: string;
  cover: string;
  releaseDate: string;
  category: string;
}

export const newReleases: Album[] = [
  { id: '1', title: 'DHAMAAL 4', artist: 'Ajay Devgn, Arshad Warsi', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg', category: 'Bollywood' },
  { id: '2', title: 'CHANN', artist: 'Various Artists', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg', category: 'Punjabi' },
  { id: '3', title: 'KAAFI HAI NA', artist: 'Vikrant Massey', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg', category: 'Bollywood' },
  { id: '4', title: 'PATI PATNI AUR WOH DO', artist: 'Ayushmann Khurrana', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2839.jpg', category: 'Bollywood' },
  { id: '5', title: 'KALI ACTIVA 2', artist: 'Various Artists', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg', category: 'Punjabi' },
  { id: '6', title: 'MOVE BODY', artist: 'Various Artists', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg', category: 'Pop' },
  { id: '7', title: 'JOOTI KASOORI', artist: 'Various Artists', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg', category: 'Regional' },
  { id: '8', title: 'SHARABI', artist: 'Various Artists', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23239.jpg', category: 'Punjabi' },
  { id: '9', title: 'PEDDI', artist: 'Ram Charan, Janhvi Kapoor', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2822.jpg', category: 'Bollywood' },
  { id: '10', title: 'TERA HUA SAHIBA', artist: 'Vikrant Massey', year: 2026, cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23602.jpg', category: 'Bollywood' },
];

export const upcomingReleases: UpcomingRelease[] = [
  { id: 'u1', title: 'ARYABHATT KA ZERO', artist: 'Himansh Kohli', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2842.jpg', releaseDate: '07 Aug 2026', category: 'Bollywood' },
  { id: 'u2', title: 'KHOSLA KA GHOSLA! 2', artist: 'Various Artists', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-30006.jpg', releaseDate: '28 Aug 2026', category: 'Bollywood' },
  { id: 'u3', title: 'CON CITY', artist: 'Various Artists', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-22966.jpg', releaseDate: '05 Aug 2026', category: 'Bollywood' },
  { id: 'u4', title: 'RANABAALI', artist: 'Various Artists', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-22326.jpg', releaseDate: '09 Nov 2026', category: 'Regional' },
  { id: 'u5', title: 'ROWDY JANARDHANA', artist: 'Various Artists', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-22037.jpg', releaseDate: '12 Nov 2026', category: 'Regional' },
  { id: 'u6', title: 'JAI HANUMAN', artist: 'Various Artists', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-17761.jpg', releaseDate: '15 Jan 2027', category: 'Devotional' },
];

export const tracks: Track[] = [
  { id: 't1', title: 'SAREE', artist: 'Sanju Rathod, Tanishk Bagchi', album: 'DHAMAAL 4', duration: '3:45', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg', audioUrl: 'https://www.tseries.com/assets/songs/IN-S18-26-02468.mp3', category: 'bollywood' },
  { id: 't2', title: 'CHATNI', artist: 'Neelkamal Singh, Aditya Narayan', album: 'DHAMAAL 4', duration: '4:02', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg', audioUrl: 'https://www.tseries.com/assets/songs/IN-S18-26-02309.mp3', category: 'bollywood' },
  { id: 't3', title: 'DHEEME DHEEME 2.0', artist: 'Neelkamal Singh', album: 'PATI PATNI AUR WOH DO', duration: '3:30', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2839.jpg', audioUrl: 'https://www.tseries.com/assets/songs/IN-S18-26-01964.mp3', category: 'bollywood' },
  { id: 't4', title: 'ANGDAYI', artist: 'Tanishk Bagchi, Faheem, Arslan', album: 'PATI PATNI AUR WOH DO', duration: '3:15', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2839.jpg', audioUrl: 'https://www.tseries.com/assets/songs/IN-S18-26-01910.mp3', category: 'bollywood' },
  { id: 't5', title: 'KAAFI HAI NA', artist: 'Garvit-Priyansh, Jonita', album: 'MUSAFIR CAFE', duration: '4:10', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg', audioUrl: '', category: 'bollywood' },
  { id: 't6', title: 'QEHER', artist: 'Guru Randhawa', album: 'DHAMAAL 4', duration: '3:55', cover: 'https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg', audioUrl: '', category: 'bollywood' },
  { id: 't7', title: 'KINAARE', artist: 'Maninder Buttar', album: 'KINAARE', duration: '3:20', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23352.jpg', audioUrl: '', category: 'pop' },
  { id: 't8', title: 'TERA HUA SAHIBA', artist: 'Garvit - Priyansh, Hansika', album: 'MUSAFIR CAFE', duration: '4:05', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23602.jpg', audioUrl: '', category: 'bollywood' },
  { id: 't9', title: 'MOVE BODY', artist: 'Various Artists', album: 'MOVE BODY', duration: '3:18', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg', audioUrl: '', category: 'pop' },
  { id: 't10', title: 'SHARABI', artist: 'Various Artists', album: 'SHARABI', duration: '3:42', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23239.jpg', audioUrl: '', category: 'pop' },
  { id: 't11', title: 'CHANN', artist: 'Various Artists', album: 'CHANN', duration: '3:35', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg', audioUrl: '', category: 'regional' },
  { id: 't12', title: 'JOOTI KASOORI', artist: 'Various Artists', album: 'JOOTI KASOORI', duration: '3:28', cover: 'https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg', audioUrl: '', category: 'regional' },
];

export const videos: Video[] = [
  { id: 'v1', title: 'Musafir Cafe: Kaafi Hai Na (Song) | Vikrant Massey', youtubeId: 'n90OVV69e9A', views: '2.5M', category: 'Song' },
  { id: 'v2', title: 'Dhamaal 4: Paisa Lao (Song) | Ajay Devgn', youtubeId: 'tkXRK8CxbqY', views: '3.1M', category: 'Song' },
  { id: 'v3', title: 'Dil Naiyo Lagna | Himansh Kohli | Stebin Ben', youtubeId: 'QXij16DACDI', views: '1.8M', category: 'Song' },
  { id: 'v4', title: 'Musafir Cafe: Tera Hua Sahiba | Vikrant Massey', youtubeId: 'BNARONXQjYc', views: '4.2M', category: 'Song' },
  { id: 'v5', title: 'Dhamaal 4: SAREE MV | Sanju Rathod', youtubeId: 'zAEA3h529ZU', views: '5.7M', category: 'Song' },
  { id: 'v6', title: 'Dhamaal 4: QEHER | Guru Randhawa', youtubeId: 'cyUnbQ2IK_w', views: '6.3M', category: 'Song' },
  { id: 'v7', title: 'PEDDI: Massa Massa | Ram Charan, Janhvi Kapoor', youtubeId: 'q8ACsFlRDOc', views: '8.1M', category: 'Song' },
  { id: 'v8', title: 'Hindi Medium (Full Movie) | Irrfan Khan', youtubeId: 'dCdzVXwfjZc', views: '45M', category: 'Movie' },
  { id: 'v9', title: 'PATIALA HOUSE 4K | Akshay Kumar', youtubeId: 'DqFosxYTxhc', views: '22M', category: 'Movie' },
];

export const artists: Artist[] = [
  { id: 'a1', name: 'Guru Randhawa', image: 'https://i.ytimg.com/vi/cyUnbQ2IK_w/hqdefault.jpg', genre: 'Pop / Punjabi', albums: 25 },
  { id: 'a2', name: 'Maninder Buttar', image: 'https://i.ytimg.com/vi/NnaIdVCm6Uc/hqdefault.jpg', genre: 'Punjabi', albums: 18 },
  { id: 'a3', name: 'Stebin Ben', image: 'https://i.ytimg.com/vi/QXij16DACDI/hqdefault.jpg', genre: 'Pop / Bollywood', albums: 30 },
  { id: 'a4', name: 'Neelkamal Singh', image: 'https://i.ytimg.com/vi/gZWLEm4JLQk/hqdefault.jpg', genre: 'Bollywood', albums: 12 },
  { id: 'a5', name: 'Tanishk Bagchi', image: 'https://i.ytimg.com/vi/zAEA3h529ZU/hqdefault.jpg', genre: 'Music Composer', albums: 50 },
  { id: 'a6', name: 'Arijit Singh', image: 'https://i.ytimg.com/vi/r8O3URprq1M/hqdefault.jpg', genre: 'Playback Singer', albums: 100 },
];

export const newsItems: NewsItem[] = [
  { id: 'n1', title: 'Dhamaal 4 Breaks Box Office Records on Opening Weekend', excerpt: 'The fourth installment of the Dhamaal franchise starring Ajay Devgn, Arshad Warsi, and Riteish Deshmukh has taken the box office by storm.', image: 'https://i.ytimg.com/vi/zAEA3h529ZU/hqdefault.jpg', date: '12 Jul 2026', category: 'Movies' },
  { id: 'n2', title: 'T-Series Hits 300 Million Subscribers on YouTube', excerpt: "India's No.1 music label continues its global dominance with a historic milestone on the world's largest video platform.", image: 'https://i.ytimg.com/vi/cyUnbQ2IK_w/hqdefault.jpg', date: '10 Jul 2026', category: 'Music' },
  { id: 'n3', title: 'Musafir Cafe: A Melodious Journey Wins Hearts', excerpt: 'Vikrant Massey starrer musical film receives critical acclaim for its soulful soundtrack composed by Garvit-Priyansh.', image: 'https://i.ytimg.com/vi/BNARONXQjYc/hqdefault.jpg', date: '08 Jul 2026', category: 'Music' },
  { id: 'n4', title: 'Pati Patni Aur Woh Do: A Comedy Entertainer Returns', excerpt: 'Ayushmann Khurrana returns with a sequel that promises double the laughter and triple the entertainment.', image: 'https://i.ytimg.com/vi/F7kP6phFY5M/hqdefault.jpg', date: '05 Jul 2026', category: 'Movies' },
];
