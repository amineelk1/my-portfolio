import React from 'react';
import { Experience } from '../../types';
import { Icon } from '../Icons';

const TimelineItem: React.FC<{ item: Experience }> = ({ item }) => (
  <div className="relative pl-8 pb-12 border-l-2 border-slate-800 last:border-0 hover:border-primary transition-colors duration-500 group">
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-darker border-2 border-slate-600 group-hover:border-primary group-hover:bg-primary group-hover:shadow-[0_0_10px_#0ea5e9] transition-all duration-300"></div>
    
    <div className="glass-panel p-6 rounded-2xl hover:bg-slate-800/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-primary/5 border-l-4 border-transparent group-hover:border-l-primary relative overflow-hidden">
      
      {/* Decorative background number */}
      <div className="absolute -right-4 -bottom-4 text-9xl font-bold text-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 select-none pointer-events-none">
        {item.period.split(' ')[0]}
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-3 relative z-10">
        <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full shadow-lg shadow-primary/20">
          {item.period}
        </span>
        <span className="px-3 py-1 bg-darker text-slate-400 text-xs font-bold rounded-full border border-slate-700">
           {item.type === 'work' ? 'Experience' : 'Education'}
        </span>
      </div>

      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors relative z-10">{item.title}</h3>
      
      <h4 className="text-slate-300 mb-4 flex items-center gap-2 text-sm font-medium relative z-10">
        <Icon name={item.type === 'work' ? 'Briefcase' : 'BookOpen'} size={14} className="text-primary" />
        {item.company}
      </h4>
      
      <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4 relative z-10">
        {item.description}
      </p>
    </div>
  </div>
);

export default function Resume({ experience }: { experience: Experience[] }) {
  const education = experience.filter(e => e.type === 'education');
  const work = experience.filter(e => e.type === 'work');

  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto animate-fade-in relative z-10">
        <div className="mb-16 border-b border-slate-800 pb-6">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Resume</h2>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">My Journey</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
              <div className="p-3 bg-card rounded-xl shadow-lg border border-slate-700"><Icon name="Briefcase" className="text-primary" size={24} /></div>
              Experience
            </h3>
            <div className="mt-6">
              {work.map(item => <TimelineItem key={item.id} item={item} />)}
            </div>
          </div>

          <div>
             <h3 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
              <div className="p-3 bg-card rounded-xl shadow-lg border border-slate-700"><Icon name="BookOpen" className="text-primary" size={24} /></div>
              Education
            </h3>
            <div className="mt-6">
              {education.map(item => <TimelineItem key={item.id} item={item} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}