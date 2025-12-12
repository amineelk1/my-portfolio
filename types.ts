export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  iconType: 'lucide' | 'image';
  iconValue: string; // Lucide icon name OR Base64 Image URL
  isEnabled: boolean;
}

export interface SocialConnection {
  id: string;
  sourceLinkId: string;
  targetLinkId: string;
  autoShare: boolean;
}

export interface Profile {
  name: string;
  title: string;
  heroImage: string;
  profileImage: string;
  about: string;
  email: string;
  phone: string;
  address: string;
  cvUrl?: string;
  // Dynamic Social Links
  socialLinks: SocialLink[];
  // Platform Integrations
  socialConnections: SocialConnection[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  tags: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  description?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  type: 'education' | 'work';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  timestamp: number;
  status: 'new' | 'seen' | 'replied';
}

export interface AdminConfig {
  email: string;
  password: string;
  lastLogin?: number;
}

export interface SecurityLog {
  id: string;
  timestamp: number;
  action: 'LOGIN_SUCCESS' | 'LOGIN_FAILED' | 'PASSWORD_CHANGE' | 'PROJECT_UPDATE' | 'PROJECT_DELETE' | 'LOGOUT' | 'CERTIFICATE_UPDATE' | 'PROFILE_UPDATE' | 'CV_DELETE' | 'PROFILE_IMAGE_RESET' | 'SOCIAL_UPDATE' | 'SKILL_UPDATE' | 'EXPERIENCE_UPDATE' | 'SERVICE_UPDATE' | 'MESSAGE_DELETE' | 'MESSAGE_STATUS_UPDATE';
  details: string;
  ip: string;
}

export interface AppData {
  admin: AdminConfig;
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  experience: Experience[];
  services: Service[];
  messages: ContactMessage[];
  securityLogs: SecurityLog[];
}