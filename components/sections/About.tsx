import React from 'react';
import { Profile, Skill } from '../../types';
import { Icon } from '../Icons';

export default function About({ profile, skills }: { profile: Profile, skills: Skill[] }) {
  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto animate-fade-in relative z-10">
        <div className="mb-16 border-b border-slate-800 pb-6">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Discover</h2>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">About Me</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* 3D Image Card */}
          <div className="lg:col-span-4">
             <div className="relative group perspective-1000">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500"></div>
                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl transform transition-transform duration-500 group-hover:rotate-y-6 group-hover:rotate-x-6 preserve-3d">
                  <img 
                    src={profile.profileImage} 
                    alt="Profile" 
                    className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Overlay sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
             </div>
             
             <div className="mt-8 space-y-4 glass-panel p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors cursor-default">
                   <div className="p-2 bg-darker rounded-lg text-primary shadow-inner"><Icon name="Mail" size={18} /></div>
                   <span className="text-sm truncate">{profile.email}</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 hover:text-primary transition-colors cursor-default">
                   <div className="p-2 bg-darker rounded-lg text-primary shadow-inner"><Icon name="Home" size={18} /></div>
                   <span className="text-sm">{profile.address}</span>
                </div>
             </div>
             
             {profile.cvUrl ? (
               <a 
                 href={profile.cvUrl} 
                 download
                 className="mt-6 w-full py-4 flex items-center justify-center gap-2 bg-primary text-white font-bold rounded-xl btn-3d group"
               >
                  <Icon name="Download" size={20} className="group-hover:animate-bounce" />
                  Download CV
               </a>
             ) : (
                <button disabled className="mt-6 w-full py-4 flex items-center justify-center gap-2 bg-slate-800 text-slate-500 rounded-xl cursor-not-allowed border border-slate-700 inset-shadow">
                  <Icon name="FileText" size={20} />
                  No CV Available
               </button>
             )}
          </div>

          {/* Content & Skills */}
          <div className="lg:col-span-8">
            <div className="glass-panel p-8 rounded-2xl shadow-xl mb-10 border-l-4 border-primary">
              <h3 className="text-3xl font-bold text-white mb-6">I'm <span className="text-primary">{profile.name}</span></h3>
              <p className="text-slate-300 text-lg leading-relaxed font-light">
                {profile.about}
              </p>
            </div>

            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Icon name="Code" className="text-primary" />
              Technical Proficiency
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {skills.map((skill) => (
                <div key={skill.id} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-slate-200 group-hover:text-primary transition-colors">{skill.name}</span>
                    <span className="text-primary font-mono bg-primary/10 px-2 rounded text-xs py-0.5">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-darker rounded-full h-4 skill-bar-bevel p-0.5 border border-slate-800">
                    <div 
                      className="bg-primary h-full rounded-full relative overflow-hidden skill-fill-gloss shadow-[0_0_10px_rgba(14,165,233,0.5)] transition-all duration-1000 ease-out" 
                      style={{ width: `${skill.level}%` }}
                    >
                      <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite]"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}