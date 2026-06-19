import { useState, useEffect } from 'react';

export interface MediaItem {
  id: string;
  type: 'photo' | 'video' | 'audio' | 'pdf';
  title: string;
  url: string;
  thumbnail?: string;
  description?: string;
  category: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}

const INITIAL_MEDIA: MediaItem[] = [
  {
    id: '1',
    type: 'photo',
    title: 'Silver Jubilee Celebration',
    url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/janet-museveni-commitment-22cbb33f-1781865085320.webp',
    category: 'Events'
  },
  {
    id: '2',
    type: 'video',
    title: 'Transforming Lives through Education',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/transforming-lives-education-94ce0f2c-1781865085511.webp',
    category: 'Impact'
  }
];

const INITIAL_PROGRAMS: ProgramItem[] = [
  { id: '1', title: 'VACiS', description: 'Creation of safe environments in schools...', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=60' },
  { id: '2', title: 'REAL Fathers', description: 'Catalyzing REAL Fathers across Uganda...', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60' },
  { id: '3', title: 'HEAP', description: 'Higher Education Access Program providing bursaries...', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/16250328-2877-45b7-a7e3-e161e4b06f9b/scholarship-ceremony-uganda-656b8eae-1781865086766.webp' }
];

export function useCMSData() {
  const [media, setMedia] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('fawe_media');
    return saved ? JSON.parse(saved) : INITIAL_MEDIA;
  });

  const [programs, setPrograms] = useState<ProgramItem[]>(() => {
    const saved = localStorage.getItem('fawe_programs');
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem('fawe_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  const [subscribers, setSubscribers] = useState<Subscriber[]>(() => {
    const saved = localStorage.getItem('fawe_subscribers');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('fawe_media', JSON.stringify(media));
  }, [media]);

  useEffect(() => {
    localStorage.setItem('fawe_programs', JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem('fawe_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('fawe_subscribers', JSON.stringify(subscribers));
  }, [subscribers]);

  const addMedia = (item: Omit<MediaItem, 'id'>) => {
    setMedia(prev => [{ ...item, id: Date.now().toString() }, ...prev]);
  };

  const addInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'date'>) => {
    setInquiries(prev => [{ ...inquiry, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
  };

  const addSubscriber = (email: string) => {
    if (subscribers.find(s => s.email === email)) return;
    setSubscribers(prev => [{ email, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
  };

  return {
    media,
    addMedia,
    programs,
    inquiries,
    addInquiry,
    subscribers,
    addSubscriber
  };
}
