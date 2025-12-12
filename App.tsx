import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './components/Icons';
import { db } from './services/db';
import { AppData } from './types';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';

// Sections
const Hero = React.lazy(() => import('./components/sections/Hero'));
const About = React.lazy(() => import('./components/sections/About'));
const Resume = React.lazy(() => import('./components/sections/Resume'));
const Portfolio = React.lazy(() => import('./components/sections/Portfolio'));
const Certificates = React.lazy(() => import('./components/sections/Certificates'));
const Services = React.lazy(() => import('./components/sections/Services'));
const Contact = React.lazy(() => import('./components/sections/Contact'));

// Sidebar Component
const Sidebar = ({ activeSection, scrollToSection, profile, mobileOpen, closeMobile }: any) => {
  const menuItems = [
    { id: 'home', icon: 'Home', label: 'Home' },
    { id: 'about', icon: 'User', label: 'About' },
    { id: 'resume', icon: 'FileText', label: 'Resume' },
    { id: 'portfolio', icon: 'Briefcase', label: 'Portfolio' },
    { id: 'certificates', icon: 'Award', label: 'Certificates' },
    { id: 'services', icon: 'Layers', label: 'Services' },
    { id: 'contact', icon: 'Mail', label: 'Contact' },
  ];

  const activeSocials = profile.socialLinks.filter((s: any) => s.isEnabled);

  return (
    <aside className={`fixed top-0 left-0 h-full w-64 bg-darker/95 backdrop-blur-xl border-r border-slate-800 z-[60] transition-transform duration-300 transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 shadow-2xl lg:shadow-none`}>
      <div className="flex flex-col h-full relative">
        {/* Mobile Close Button */}
        <button 
          onClick={closeMobile}
          className="lg:hidden absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-lg transition-colors"
        >
          <Icon name="X" size={20} />
        </button>

        {/* Profile Header */}
        <div className="p-8 text-center bg-card/50 border-b border-slate-800">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-slate-700 mb-4 shadow-lg shadow-primary/20">
            <img src={profile.profileImage} alt={profile.name} className="w-full h-full object-cover" />
          </div>
          <h2 className="text-xl font-bold text-white font-sans">{profile.name}</h2>
          
          <div className="flex justify-center gap-3 mt-4 flex-wrap">
            {activeSocials.map((link: any) => (
               <a 
                 key={link.id}
                 href={link.url} 
                 target="_blank" 
                 rel="noreferrer" 
                 className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center justify-center w-8 h-8"
                 title={link.platform}
               >
                 {link.iconType === 'lucide' ? (
                   <Icon name={link.iconValue} size={16} />
                 ) : (
                   <img src={link.iconValue} alt={link.platform} className="w-4 h-4 object-contain" />
                 )}
               </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6">
          <ul className="space-y-1 px-4">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => { scrollToSection(item.id); closeMobile(); }}
                  className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 group ${
                    activeSection === item.id 
                      ? 'bg-primary/10 text-primary font-medium border-l-4 border-primary' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon name={item.icon} size={18} className="mr-3 group-hover:scale-110 transition-transform" />
                  <span className="text-sm uppercase tracking-wider">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Admin Link */}
        <div className="p-4 border-t border-slate-800">
           <button
              onClick={() => { scrollToSection('login'); closeMobile(); }}
              className="flex items-center justify-center w-full px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-primary transition-colors"
            >
              <Icon name="LogIn" size={14} className="mr-2" />
              Connexion
            </button>
        </div>
      </div>
    </aside>
  );
};

export default function App() {
  const [viewMode, setViewMode] = useState<'public' | 'login' | 'admin'>('public');
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [data, setData] = useState<AppData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const mainScrollRef = useRef<HTMLDivElement>(null);

  const refreshData = async () => {
    // Silent update if data exists, loader if not
    const allData = db.getAll();
    const hasSession = await db.verifySession();
    setIsAuthenticated(hasSession);
    if (!data) await db.simulateDelay(null);
    setData({ ...allData });
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, [viewMode]); // Refresh whenever view mode changes (e.g. exit admin)

  // Scroll Spy Logic
  useEffect(() => {
    if (viewMode !== 'public' || !mainScrollRef.current) return;

    const options = {
      root: mainScrollRef.current,
      threshold: 0.25, // Trigger when 25% of section is visible
      rootMargin: "-10% 0px -40% 0px" // Adjust sensing zone
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    const sections = ['home', 'about', 'resume', 'portfolio', 'certificates', 'services', 'contact'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode, data]);

  const scrollToSection = (id: string) => {
    if (id === 'login') {
      setViewMode('login');
      return;
    }
    
    // Switch to public view if not already there (e.g. from admin)
    if (viewMode !== 'public') {
      setViewMode('public');
      // Allow render cycle to complete before scrolling
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Optimistic update for immediate feedback
      setActiveSection(id);
    }
  };

  if (loading || !data) {
    return (
      <div className="h-screen w-screen bg-darker flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Admin Protected Route
  if (viewMode === 'admin') {
    if (!isAuthenticated) { 
        setViewMode('login'); 
        return null; 
    }
    return <Dashboard onLogout={() => { setIsAuthenticated(false); setViewMode('public'); }} onExit={() => setViewMode('public')} />;
  }

  // Login View
  if (viewMode === 'login') {
    return <Login onLogin={() => { setIsAuthenticated(true); setViewMode('admin'); }} onCancel={() => setViewMode('public')} />;
  }

  return (
    // Fixed Viewport Container
    <div className="relative h-screen w-full bg-darker text-slate-300 font-sans selection:bg-primary/30 overflow-hidden flex flex-col lg:flex-row">
      
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-darker/90 backdrop-blur-md z-50 px-5 py-3 border-b border-slate-800 flex justify-between items-center h-16 shrink-0 transition-all shadow-lg">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('home')}>
             <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-600 group-hover:border-primary transition-colors">
               <img src={data.profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
             </div>
             <span className="font-bold text-white text-lg tracking-tight truncate max-w-[180px] group-hover:text-primary transition-colors">{data.profile.name}</span>
        </div>
        
        <button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className={`p-2 rounded-lg transition-all focus:outline-none active:scale-95 border border-transparent ${mobileOpen ? 'bg-slate-800 text-white border-slate-700' : 'text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700'}`}
          aria-label="Toggle Menu"
        >
          <Icon name={mobileOpen ? "X" : "Menu"} size={26} />
        </button>
      </div>

      {/* Sidebar - Fixed Position */}
      <Sidebar 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
        profile={data.profile}
        mobileOpen={mobileOpen}
        closeMobile={() => setMobileOpen(false)}
      />

      {/* Main Content Area - Scrollable Container */}
      <main 
        id="main-scroll-container" 
        ref={mainScrollRef}
        className="flex-1 h-full overflow-y-auto overflow-x-hidden scroll-smooth w-full lg:ml-64 relative scroll-pt-16 lg:scroll-pt-0"
      >
        <div className="pt-16 lg:pt-0">
          <React.Suspense fallback={<div className="p-10 flex justify-center text-primary">Loading...</div>}>
            
            <section id="home" className="min-h-screen">
              <Hero profile={data.profile} scrollToSection={scrollToSection} />
            </section>

            <section id="about" className="scroll-mt-16 lg:scroll-mt-0">
              <About profile={data.profile} skills={data.skills} />
            </section>

            <section id="resume" className="scroll-mt-16 lg:scroll-mt-0">
              <Resume experience={data.experience} />
            </section>

            <section id="portfolio" className="scroll-mt-16 lg:scroll-mt-0">
              <Portfolio projects={data.projects} />
            </section>

            <section id="certificates" className="scroll-mt-16 lg:scroll-mt-0">
              <Certificates certificates={data.certificates} />
            </section>

            <section id="services" className="scroll-mt-16 lg:scroll-mt-0">
              <Services services={data.services} />
            </section>

            <section id="contact" className="scroll-mt-16 lg:scroll-mt-0">
              <Contact profile={data.profile} />
            </section>

            {/* Footer / Copyright */}
            <footer className="p-6 text-center text-slate-600 text-sm border-t border-slate-800 bg-darker">
              <p>© {new Date().getFullYear()} {data.profile.name}. All rights reserved.</p>
            </footer>

          </React.Suspense>
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </div>
  );
}