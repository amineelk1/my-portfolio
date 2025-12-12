import React, { useState, useEffect, useMemo } from 'react';
import { Profile } from '../../types';
import { Icon } from '../Icons';

export default function Hero({ profile, scrollToSection }: { profile: Profile, scrollToSection: (id: string) => void }) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = useMemo(() => {
    const titleStr = profile.title || "Developer"; 
    // Split by pipe and trim white spaces
    return titleStr.split('|').map(t => t.trim()).filter(t => t.length > 0);
  }, [profile.title]);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      // Randomize typing speed for human-like effect
      let nextSpeed = isDeleting ? 30 + Math.random() * 40 : 100 + Math.random() * 50;

      if (!isDeleting && text === fullText) {
        nextSpeed = 2000; // Pause at end of word
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        nextSpeed = 500; // Pause before next word
      }

      setTypingSpeed(nextSpeed);
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-darker perspective-1000">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
        
        <img 
          src={profile.heroImage} 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/80 to-transparent"></div>
      </div>

      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto py-20 lg:py-0">
        <h1 className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-6 tracking-tight animate-fade-in drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          {profile.name}
        </h1>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 text-xl md:text-3xl font-mono mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <span className="text-slate-500 font-light">I am a</span>
          <span className="text-primary font-bold text-glow bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 backdrop-blur-sm flex items-center justify-center min-w-[280px] md:min-w-[400px] shadow-[0_0_15px_rgba(14,165,233,0.15)]">
            {text}
            <span className="w-1 h-6 md:h-8 bg-primary animate-blink ml-1 inline-block"></span>
          </span>
        </div>
        
        <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg leading-relaxed animate-slide-up glass-panel p-6 rounded-2xl shadow-xl" style={{ animationDelay: '0.4s' }}>
          {profile.about.substring(0, 150)}...
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up pb-10" style={{ animationDelay: '0.6s' }}>
          <button 
            onClick={() => scrollToSection('portfolio')}
            className="px-10 py-4 bg-primary text-white font-bold rounded-xl btn-3d flex items-center justify-center gap-2 group"
          >
            <Icon name="Briefcase" size={20} className="group-hover:rotate-12 transition-transform" />
            View My Work
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="px-10 py-4 bg-slate-800 text-white font-bold rounded-xl border border-slate-700 hover:bg-slate-700 transition-all hover:border-slate-500 shadow-lg hover:shadow-slate-500/20 active:scale-95"
          >
            Contact Me
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500 hidden md:block cursor-pointer hover:text-primary transition-colors" onClick={() => scrollToSection('about')}>
        <Icon name="ChevronRight" className="rotate-90" size={32} />
      </div>
    </section>
  );
}