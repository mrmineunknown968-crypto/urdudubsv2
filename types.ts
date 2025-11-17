// FIX: Import `ComponentType` from 'react' to resolve the 'Cannot find namespace React' error.
import type { ComponentType } from 'react';

export interface Service {
  title: string;
  description: string;
}

export interface ContentType {
  name: string;
  icon: ComponentType<{ className?: string }>;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface DemoVideo {
  id: string;
  title: string;
  thumbnailUrl: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  content: string; // Could be markdown or HTML
}

export interface User {
  id: string;
  email: string;
  password?: string; // This is not secure for production, only for this simulation
  role: 'user' | 'admin';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  callback: boolean;
  fileName?: string;
  timestamp: string;
}