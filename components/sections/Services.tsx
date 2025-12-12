import React from 'react';
import { Service } from '../../types';
import { Icon } from '../Icons';

export default function Services({ services }: { services: Service[] }) {
  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative">
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="mb-16 border-b border-slate-800 pb-6">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Services</h2>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">What I Do</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className="card-3d relative bg-card p-8 rounded-2xl border border-slate-800 group overflow-hidden hover:border-primary/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Hover Glow Background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-16 h-16 bg-darker rounded-2xl border border-slate-700 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-primary/30 relative z-10">
                <Icon name={service.iconName} size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform relative z-10">{service.title}</h3>
              
              <p className="text-slate-400 leading-relaxed relative z-10 group-hover:text-slate-300 transition-colors">
                {service.description}
              </p>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-transparent w-0 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}