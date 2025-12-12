import { AppData, Profile, Project, Experience, Service, Skill, AdminConfig, SecurityLog, Certificate, SocialLink, SocialConnection, ContactMessage } from '../types';

const DB_KEY = 'elkrimi_portfolio_db';
const SESSION_KEY = 'elkrimi_session_token';

// Initial default data structure
const defaultData: AppData = {
  admin: {
    email: "m.elkrimiamine@gmail.com",
    password: "Amine2@@5"
  },
  profile: {
    name: "Mohamed amine elkrimi",
    title: "Full Stack Developer | Graphics Designer | Social Media Management",
    heroImage: "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?auto=format&fit=crop&q=80&w=2070",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300",
    about: "Versatile and creative professional with expertise in social media management, full stack development, and graphic design. Proven ability to enhance brand visibility and engagement through innovative digital strategies. Adept at designing visually compelling content and building robust web applications. Passionate about leveraging technology and creativity to deliver impactful solutions.",
    email: "amineelkrimi14@gmail.com",
    phone: "+212 606300282",
    address: "Sidi youssef ben ali, Marrakesh, Morocco",
    // New Dynamic Structure
    socialLinks: [
      { id: '1', platform: 'LinkedIn', url: 'https://linkedin.com', iconType: 'lucide', iconValue: 'Linkedin', isEnabled: true },
      { id: '2', platform: 'GitHub', url: 'https://github.com', iconType: 'lucide', iconValue: 'Github', isEnabled: true },
      { id: '3', platform: 'Twitter', url: 'https://twitter.com', iconType: 'lucide', iconValue: 'Twitter', isEnabled: true },
      { id: '4', platform: 'Instagram', url: 'https://instagram.com', iconType: 'lucide', iconValue: 'Instagram', isEnabled: true },
      { id: '5', platform: 'WhatsApp', url: 'https://wa.me/', iconType: 'lucide', iconValue: 'MessageCircle', isEnabled: true }
    ],
    socialConnections: []
  },
  skills: [
    { id: '1', name: "Social Media Management", level: 95 },
    { id: '2', name: "Full Stack Development", level: 90 },
    { id: '3', name: "Graphic Design (Adobe Suite)", level: 85 },
    { id: '4', name: "English", level: 90 },
    { id: '5', name: "French", level: 90 }
  ],
  projects: [
    {
      id: '1',
      title: 'E-Commerce Dashboard',
      description: 'A full-featured admin dashboard for managing products, orders, and analytics.',
      category: 'Web Dev',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      githubUrl: '#',
      demoUrl: '#',
      tags: ['React', 'Recharts', 'Tailwind']
    },
    {
      id: '2',
      title: 'Brand Identity Design',
      description: 'Complete branding package including logo, typography, and social media assets.',
      category: 'Design',
      imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799314346d?auto=format&fit=crop&w=800&q=80',
      githubUrl: '',
      demoUrl: '#',
      tags: ['Adobe Illustrator', 'Photoshop', 'Branding']
    }
  ],
  certificates: [
    {
      id: '1',
      title: 'Meta Front-End Developer',
      issuer: 'Coursera',
      date: '2023',
      imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
      description: 'Professional Certificate covering React, UI/UX, and Advanced Javascript.'
    }
  ],
  experience: [
    {
      id: '1',
      title: 'SOCIAL MEDIA MANAGER',
      company: '',
      period: '2023 - Present',
      description: 'Developed and executed social media strategies that increased followers by 30% and engagement by 90%. Created, curated, and managed all published content (images, video, written) across social platforms. Analyzed social media metrics to adjust strategies and improve performance. Collaborated with marketing team to align social media campaigns with broader marketing goals.',
      type: 'work'
    },
    {
      id: '2',
      title: 'FULL STACK DEVELOPER',
      company: '',
      period: '2022 - Present',
      description: 'Designed and developed responsive web applications using HTML, CSS, JavaScript, and various frameworks. Built and maintained backend services with Node.js, Express, and MongoDB. Implemented RESTful APIs and integrated third-party services. Worked closely with design team to create seamless UX/UI.',
      type: 'work'
    },
    {
      id: '3',
      title: 'Bachelor of Science in Computer Science',
      company: 'UNIVERSITY SCIENCE SEMLALIA MARRAKESH',
      period: '2022 - 2023',
      description: 'Bachelor of Science in Computer Science',
      type: 'education'
    }
  ],
  services: [
    {
      id: '1',
      title: 'Web Development',
      description: 'Building fast, responsive, and SEO-friendly websites using modern frameworks like React and Next.js.',
      iconName: 'Code'
    },
    {
      id: '2',
      title: 'Graphic & UI/UX Design',
      description: 'Creating visually compelling designs, logos, branding, and intuitive user interfaces using Adobe Suite and Figma.',
      iconName: 'Palette'
    },
    {
      id: '3',
      title: 'Social Media Management',
      description: 'Developing innovative digital strategies to enhance brand visibility and engagement across all platforms.',
      iconName: 'Smartphone'
    }
  ],
  messages: [],
  securityLogs: []
};

const DEFAULT_PROFILE_IMAGE = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300";

class Database {
  private data: AppData;
  private loginAttempts: number = 0;
  private lockoutTime: number = 0;

  constructor() {
    const stored = localStorage.getItem(DB_KEY);
    if (stored) {
      try {
        this.data = JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse DB from localStorage, resetting to default.", e);
        this.data = defaultData;
      }
      
      // --- Data Migrations & Safety Checks ---
      if (!this.data) this.data = defaultData;
      if (!this.data.securityLogs) this.data.securityLogs = [];
      if (!this.data.messages) this.data.messages = [];
      if (!this.data.certificates) this.data.certificates = defaultData.certificates;
      if (!this.data.admin) {
          this.data.admin = defaultData.admin;
          this.save();
      }

      // Migrate Skills (Add IDs if missing)
      if (this.data.skills) {
        this.data.skills = this.data.skills.map((s, i) => s.id ? s : { ...s, id: i.toString() });
      }

      // Migrate Socials
      if (!this.data.profile.socialLinks || (this.data.profile as any).socials) {
        if (!this.data.profile.socialLinks) this.data.profile.socialLinks = [];
        const oldSocials = (this.data.profile as any).socials;
        
        if (oldSocials && this.data.profile.socialLinks.length === 0) {
           const newLinks: SocialLink[] = [];
           if (oldSocials.linkedin) newLinks.push({ id: '1', platform: 'LinkedIn', url: oldSocials.linkedin, iconType: 'lucide', iconValue: 'Linkedin', isEnabled: true });
           if (oldSocials.github) newLinks.push({ id: '2', platform: 'GitHub', url: oldSocials.github, iconType: 'lucide', iconValue: 'Github', isEnabled: true });
           if (oldSocials.twitter) newLinks.push({ id: '3', platform: 'Twitter', url: oldSocials.twitter, iconType: 'lucide', iconValue: 'Twitter', isEnabled: true });
           if (oldSocials.instagram) newLinks.push({ id: '4', platform: 'Instagram', url: oldSocials.instagram, iconType: 'lucide', iconValue: 'Instagram', isEnabled: true });
           if (oldSocials.facebook) newLinks.push({ id: '5', platform: 'Facebook', url: oldSocials.facebook, iconType: 'lucide', iconValue: 'Facebook', isEnabled: true });
           if (oldSocials.whatsapp) newLinks.push({ id: '6', platform: 'WhatsApp', url: oldSocials.whatsapp, iconType: 'lucide', iconValue: 'MessageCircle', isEnabled: true });
           
           this.data.profile.socialLinks = newLinks;
           delete (this.data.profile as any).socials;
           this.save();
        }
      }
      if (!this.data.profile.socialConnections) {
          this.data.profile.socialConnections = [];
          this.save();
      }

    } else {
      this.data = defaultData;
      this.save();
    }
  }

  private save() {
    localStorage.setItem(DB_KEY, JSON.stringify(this.data));
  }

  // --- Security Helpers ---

  private sanitize(input: string): string {
    if (!input) return '';
    return input.replace(/<[^>]*>?/gm, '');
  }

  private logAction(action: SecurityLog['action'], details: string) {
    const log: SecurityLog = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      action,
      details,
      ip: '127.0.0.1'
    };
    if (!this.data.securityLogs) this.data.securityLogs = [];
    this.data.securityLogs.unshift(log);
    if (this.data.securityLogs.length > 50) this.data.securityLogs.pop();
    this.save();
  }

  // --- File Upload ---
  async uploadFile(file: File): Promise<string> {
    await this.simulateDelay(null);
    const MAX_SIZE = 2 * 1024 * 1024;
    if (file.size > MAX_SIZE) throw new Error("File is too large. Max size is 2MB.");
    
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf'];
    if (!validTypes.includes(file.type)) throw new Error("Invalid file type.");

    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(file);
    });
  }

  // --- Auth Methods ---
  async authenticate(email: string, pass: string): Promise<{ success: boolean; error?: string }> {
    await this.simulateDelay(null);
    if (Date.now() < this.lockoutTime) {
      const remaining = Math.ceil((this.lockoutTime - Date.now()) / 1000);
      return { success: false, error: `Too many attempts. Try again in ${remaining}s.` };
    }
    if (email === this.data.admin.email && pass === this.data.admin.password) {
      this.loginAttempts = 0;
      this.lockoutTime = 0;
      const token = btoa(`${email}:${Date.now()}:${Math.random()}`);
      localStorage.setItem(SESSION_KEY, token);
      this.data.admin.lastLogin = Date.now();
      this.logAction('LOGIN_SUCCESS', `Admin logged in.`);
      this.save();
      return { success: true };
    } else {
      this.loginAttempts++;
      if (this.loginAttempts >= 3) {
        this.lockoutTime = Date.now() + 60000;
        this.logAction('LOGIN_FAILED', `Locked out.`);
        return { success: false, error: "Account locked for 1 minute." };
      }
      this.logAction('LOGIN_FAILED', `Invalid credentials.`);
      return { success: false, error: "Invalid email or password." };
    }
  }

  async verifySession(): Promise<boolean> {
    return !!localStorage.getItem(SESSION_KEY);
  }

  async logout(): Promise<void> {
    localStorage.removeItem(SESSION_KEY);
    this.logAction('LOGOUT', 'Admin logged out.');
  }

  async updateAdminCredentials(config: AdminConfig): Promise<void> {
    await this.simulateDelay(null);
    this.data.admin.email = this.sanitize(config.email);
    if (config.password && config.password.trim() !== '') {
        this.data.admin.password = config.password; 
    }
    this.logAction('PASSWORD_CHANGE', 'Credentials updated.');
    this.save();
  }

  getAdminEmail(): string { return this.data.admin.email; }
  getSecurityLogs(): SecurityLog[] { return this.data.securityLogs; }

  // --- Profile & Content ---
  getProfile(): Profile { return this.data.profile; }
  updateProfile(profile: Profile) { 
    this.data.profile.name = this.sanitize(profile.name);
    this.data.profile.about = this.sanitize(profile.about);
    this.data.profile.title = this.sanitize(profile.title);
    this.data.profile.email = this.sanitize(profile.email);
    this.data.profile.phone = this.sanitize(profile.phone);
    this.data.profile.address = this.sanitize(profile.address);
    this.data.profile.profileImage = profile.profileImage;
    this.data.profile.cvUrl = profile.cvUrl;
    
    this.logAction('PROFILE_UPDATE', 'Profile info updated');
    this.save(); 
  }

  removeCV() {
    this.data.profile.cvUrl = undefined;
    this.logAction('CV_DELETE', 'CV Removed');
    this.save();
  }

  resetProfileImage() {
    this.data.profile.profileImage = DEFAULT_PROFILE_IMAGE;
    this.logAction('PROFILE_IMAGE_RESET', 'Profile image reset to default');
    this.save();
  }

  // --- Social Links ---
  getSocialLinks(): SocialLink[] { return this.data.profile.socialLinks; }
  addSocialLink(link: SocialLink) {
      const newLink = { ...link, platform: this.sanitize(link.platform), url: this.sanitize(link.url) };
      this.data.profile.socialLinks.push(newLink);
      this.logAction('SOCIAL_UPDATE', `Added social link: ${newLink.platform}`);
      this.save();
  }
  updateSocialLink(link: SocialLink) {
      const idx = this.data.profile.socialLinks.findIndex(l => l.id === link.id);
      if (idx !== -1) {
          this.data.profile.socialLinks[idx] = { ...link, platform: this.sanitize(link.platform), url: this.sanitize(link.url) };
          this.logAction('SOCIAL_UPDATE', `Updated social link: ${link.platform}`);
          this.save();
      }
  }
  deleteSocialLink(id: string) {
      // Remove link
      this.data.profile.socialLinks = this.data.profile.socialLinks.filter(l => l.id !== id);
      // Clean up connections
      const connectionsBefore = this.data.profile.socialConnections.length;
      this.data.profile.socialConnections = this.data.profile.socialConnections.filter(c => c.sourceLinkId !== id && c.targetLinkId !== id);
      
      this.logAction('SOCIAL_UPDATE', `Deleted social link ID: ${id} and ${connectionsBefore - this.data.profile.socialConnections.length} related connections.`);
      this.save();
  }

  // --- Social Connections ---
  getSocialConnections(): SocialConnection[] { return this.data.profile.socialConnections; }
  addSocialConnection(conn: SocialConnection) {
      this.data.profile.socialConnections.push(conn);
      this.logAction('SOCIAL_UPDATE', `Added social connection`);
      this.save();
  }
  deleteSocialConnection(id: string) {
      this.data.profile.socialConnections = this.data.profile.socialConnections.filter(c => c.id !== id);
      this.logAction('SOCIAL_UPDATE', `Deleted social connection`);
      this.save();
  }

  // --- Projects ---
  getProjects(): Project[] { return this.data.projects; }
  addProject(project: Project) { 
    this.data.projects.push(project); 
    this.logAction('PROJECT_UPDATE', `Added project: ${project.title}`);
    this.save(); 
  }
  updateProject(project: Project) {
    this.data.projects = this.data.projects.map(p => p.id === project.id ? project : p);
    this.logAction('PROJECT_UPDATE', `Updated project: ${project.title}`);
    this.save();
  }
  deleteProject(id: string) {
    this.data.projects = this.data.projects.filter(p => p.id !== id);
    this.logAction('PROJECT_DELETE', `Deleted project ID: ${id}`);
    this.save();
  }

  // --- Certificates ---
  getCertificates(): Certificate[] { return this.data.certificates; }
  addCertificate(cert: Certificate) {
    this.data.certificates.push(cert);
    this.logAction('CERTIFICATE_UPDATE', `Added certificate: ${cert.title}`);
    this.save();
  }
  updateCertificate(cert: Certificate) {
    this.data.certificates = this.data.certificates.map(c => c.id === cert.id ? cert : c);
    this.logAction('CERTIFICATE_UPDATE', `Updated certificate: ${cert.title}`);
    this.save();
  }
  deleteCertificate(id: string) {
    this.data.certificates = this.data.certificates.filter(c => c.id !== id);
    this.logAction('CERTIFICATE_UPDATE', `Deleted certificate ID: ${id}`);
    this.save();
  }

  // --- Skills ---
  getSkills(): Skill[] { return this.data.skills; }
  addSkill(skill: Skill) {
    this.data.skills.push(skill);
    this.logAction('SKILL_UPDATE', `Added skill: ${skill.name}`);
    this.save();
  }
  updateSkill(skill: Skill) {
    this.data.skills = this.data.skills.map(s => s.id === skill.id ? skill : s);
    this.logAction('SKILL_UPDATE', `Updated skill: ${skill.name}`);
    this.save();
  }
  deleteSkill(id: string) {
    this.data.skills = this.data.skills.filter(s => s.id !== id);
    this.logAction('SKILL_UPDATE', `Deleted skill ID: ${id}`);
    this.save();
  }

  // --- Experience ---
  getExperience(): Experience[] { return this.data.experience; }
  addExperience(exp: Experience) {
    this.data.experience.push(exp);
    this.logAction('EXPERIENCE_UPDATE', `Added experience: ${exp.title}`);
    this.save();
  }
  updateExperience(exp: Experience) {
    this.data.experience = this.data.experience.map(e => e.id === exp.id ? exp : e);
    this.logAction('EXPERIENCE_UPDATE', `Updated experience: ${exp.title}`);
    this.save();
  }
  deleteExperience(id: string) {
    this.data.experience = this.data.experience.filter(e => e.id !== id);
    this.logAction('EXPERIENCE_UPDATE', `Deleted experience ID: ${id}`);
    this.save();
  }

  // --- Services ---
  getServices(): Service[] { return this.data.services; }
  addService(service: Service) {
    this.data.services.push(service);
    this.logAction('SERVICE_UPDATE', `Added service: ${service.title}`);
    this.save();
  }
  updateService(service: Service) {
    this.data.services = this.data.services.map(s => s.id === service.id ? service : s);
    this.logAction('SERVICE_UPDATE', `Updated service: ${service.title}`);
    this.save();
  }
  deleteService(id: string) {
    this.data.services = this.data.services.filter(s => s.id !== id);
    this.logAction('SERVICE_UPDATE', `Deleted service ID: ${id}`);
    this.save();
  }

  // --- Messages ---
  getMessages(): ContactMessage[] { 
    return (this.data.messages || []).sort((a, b) => b.timestamp - a.timestamp); 
  }
  
  addMessage(msg: { name: string, email: string, subject: string, message: string }) {
    if (!this.data.messages) this.data.messages = [];
    const newMsg: ContactMessage = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: this.sanitize(msg.name),
      email: this.sanitize(msg.email),
      subject: this.sanitize(msg.subject),
      message: this.sanitize(msg.message),
      date: new Date().toLocaleString(),
      timestamp: Date.now(),
      status: 'new'
    };
    this.data.messages.unshift(newMsg);
    this.save();
  }

  updateMessageStatus(id: string, status: 'new' | 'seen' | 'replied') {
    const msg = this.data.messages.find(m => m.id === id);
    if (msg) {
      msg.status = status;
      // this.logAction('MESSAGE_STATUS_UPDATE', `Message from ${msg.name} marked as ${status}`); // Optional log
      this.save();
    }
  }

  deleteMessage(id: string) {
    const msg = this.data.messages.find(m => m.id === id);
    if (msg) {
      this.data.messages = this.data.messages.filter(m => m.id !== id);
      this.logAction('MESSAGE_DELETE', `Deleted message from ${msg.email}`);
      this.save();
    }
  }

  getAll(): AppData { return this.data; }
  async simulateDelay<T>(data: T): Promise<T> {
    return new Promise(resolve => setTimeout(() => resolve(data), 600));
  }
}

export const db = new Database();