export interface ScienceApp {
  id: string;
  name: string;
  field: string;
  hook: string;
  summary: string;
  url: string;
  badgeColor: string;
}

export type PromoTab = 'editorial' | 'directory' | 'sponsored' | 'social';

export type AiTone = 'journalist' | 'academic' | 'punchy' | 'grant';

export type BannerMode = 'single' | 'suite';

export type BannerTheme = 'dark' | 'light';

export interface TargetChannel {
  name: string;
  type: string;
  audience: string;
  tip: string;
  url: string;
}

export interface GroundedLink {
  title: string;
  uri: string;
}

export interface DiscoveredOutletResult {
  text: string;
  links: GroundedLink[];
}

export interface AuthorProfile {
  authorName: string;
  contactInfo: string;
  version: string;
  license: string;
  doi: string;
}

export interface PitchEvent {
  id: string;
  appId: string;
  appName: string;
  field: string;
  channelIndex: number;
  channelName: string;
  channelType: string;
  action: 'submitted' | 'copied';
  timestamp: number;
}

export interface ToastMessage {
  id: number;
  text: string;
  variant?: 'success' | 'error';
}
