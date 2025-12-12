import { Message, User } from './types';

export const CURRENT_USER: User = {
  name: "ARPAN SHINDE",
  role: "Senior Software Engineer",
  email: "arpan.shinde@hrspace.com",
  department: "Development",
  location: "Noida Office",
  joined: "March 2015"
};

// Helper to get today's date in YYYY-MM-DD
const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

export const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'Arpana',
    preview: 'Please send the file of HR.',
    unread: true,
    pinned: true,
    type: 'direct',
    date: today,
    time: '10:30 AM'
  },
  {
    id: '2',
    sender: 'Shubham',
    preview: 'Details will be given by the EOD.',
    unread: false,
    pinned: true,
    type: 'direct',
    date: today,
    time: '09:15 AM'
  },
  {
    id: '3',
    sender: 'Sourav',
    preview: 'The further information will be given by the Finance manager tomorrow.',
    unread: true,
    pinned: false,
    type: 'direct',
    date: yesterday,
    time: '4:45 PM'
  },
  {
    id: '4',
    sender: 'HR Team',
    preview: 'New policy updates regarding remote work.',
    unread: false,
    pinned: false,
    type: 'announcement',
    date: yesterday,
    time: '2:00 PM'
  },
  {
    id: '5',
    sender: 'System',
    preview: 'Your password expires in 3 days.',
    unread: false,
    pinned: false,
    type: 'announcement',
    date: '2023-10-20',
    time: '08:00 AM'
  }
];

export const TEAM_LOCATIONS = [
  "New York, USA",
  "London, UK",
  "Paris, France",
  "Sydney, Australia"
];