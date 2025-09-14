// Common Types for MarketiCraft

export type ContentType = 
  | 'social-media'
  | 'email'
  | 'advertising'
  | 'blog'
  | 'sales'
  | 'video'
  | 'ecommerce';

export type Platform = 
  | 'instagram'
  | 'twitter'
  | 'linkedin'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'website'
  | 'email';

export type ContentGoal =
  | 'awareness'
  | 'consideration'
  | 'conversion'
  | 'engagement'
  | 'loyalty'
  | 'advocacy';

export type ToneVoice =
  | 'professional'
  | 'casual'
  | 'friendly'
  | 'authoritative'
  | 'humorous'
  | 'inspirational'
  | 'educational'
  | 'persuasive';

export interface ContentTemplate {
  id: string;
  name: string;
  description: string;
  contentType: ContentType;
  platforms: Platform[];
  category: string;
  popular?: boolean;
  new?: boolean;
  image?: string;
}

export interface ContentRequest {
  template: string;
  topic: string;
  audience: string;
  goal: ContentGoal;
  platform: Platform;
  toneVoice: ToneVoice;
  contentLength: string;
  keywords: string[];
  industry: string;
  additionalInfo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'starter' | 'professional' | 'business' | 'enterprise';
  creditsUsed: number;
  creditsTotal: number;
}

export interface ContentProject {
  id: string;
  title: string;
  description?: string;
  contentType: ContentType;
  platform: Platform;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'scheduled';
  content: string;
  stats?: {
    views?: number;
    clicks?: number;
    engagement?: number;
    conversions?: number;
  };
}

export interface ContentHistory {
  id: string;
  userId: string;
  contentType: ContentType;
  platform: Platform;
  createdAt: string;
  request: ContentRequest;
  content: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  avatar?: string;
}

export interface BrandProfile {
  id: string;
  name: string;
  description?: string;
  industry: string;
  logoUrl?: string;
  colors: {
    primary: string;
    secondary: string;
    accent?: string;
  };
  voice: {
    tone: ToneVoice[];
    approvedPhrases: string[];
    bannedWords: string[];
  };
}

export interface AnalyticsData {
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  contentGenerated: number[];
  contentPublished: number[];
  engagement: number[];
  conversions: number[];
  labels: string[];
}