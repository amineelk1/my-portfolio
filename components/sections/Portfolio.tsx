import React, { useState } from 'react';
import { Project } from '../../types';
import { Icon } from '../Icons';

export default function Portfolio({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>

      <div className="max-w-7xl mx-auto animate-fade-in relative z-10">
        <div className="mb-16 border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Portfolio</h2>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">Recent Works</h1>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-primary text-white shadow-[0_0_15px_rgba(14,165,233,0.5)] scale-105' 
                    : 'bg-card text-slate-400 hover:text-white hover:bg-slate-700 hover:shadow-lg inset-shadow border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 perspective-1000">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="card-3d group relative rounded-2xl overflow-hidden bg-card border border-slate-700/50 hover:border-primary/50 transition-colors duration-300 flex flex-col h-full"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              
              {/* Image & Overlay */}
              <div className="h-60 overflow-hidden relative border-b border-slate-700 shrink-0">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-darker/80 to-transparent z-10 pointer-events-none"></div>
                
                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-darker/80 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 flex items-center justify-center gap-4 backdrop-blur-sm">
                   {project.githubUrl && (
                     <div className="transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn-icon-pop flex items-center justify-center p-3 bg-white text-darker rounded-full shadow-lg shadow-white/20 hover:bg-primary hover:text-white"
                          title="View Code"
                        >
                          <Icon name="Github" size={24} />
                        </a>
                     </div>
                   )}
                   {project.demoUrl && (
                     <div className="transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                        <a 
                          href={project.demoUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="btn-icon-pop flex items-center justify-center p-3 bg-white text-darker rounded-full shadow-lg shadow-white/20 hover:bg-primary hover:text-white"
                          title="Live Demo"
                        >
                          <Icon name="ExternalLink" size={24} />
                        </a>
                     </div>
                   )}
                </div>
                
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 will-change-transform"
                />
              </div>

              {/* Content */}
              <div className="p-6 relative flex-1 flex flex-col bg-gradient-to-b from-card to-darker">
                {/* Floating Category Badge */}
                <div className="absolute -top-3 right-6">
                  <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-wider rounded shadow-lg shadow-primary/30 z-20 transform transition-transform duration-300 group-hover:scale-110 inline-block">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-2.5 py-1 text-[10px] uppercase font-bold text-slate-500 bg-slate-800/50 rounded border border-slate-700/50 group-hover:border-primary/30 group-hover:text-primary/80 transition-colors duration-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}