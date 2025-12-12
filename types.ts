export type ViewState = 
  | 'login' 
  | 'dashboard' 
  | 'profile' 
  | 'performance' 
  | 'inbox'
  | 'tasks'
  | 'new-employee'
  | 'alerts'
  | 'teams'
  | 'explore'
  | 'location-detail';

export interface User {
  name: string;
  role: string;
  email: string;
  department: string;
  location: string;
  joined: string;
}

export interface Message {
  id: string;
  sender: string;
  avatar?: string;
  preview: string;
  time?: string;
  date: string; // YYYY-MM-DD
  unread: boolean;
  pinned: boolean;
  type: 'direct' | 'announcement';
}

export enum FilterType {
  ALL = 'All',
  UNREAD = 'Unread',
  ANNOUNCEMENTS = 'Announcements',
  DIRECT = 'Direct Messages',
  TEAM = 'Team Chat'
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
}