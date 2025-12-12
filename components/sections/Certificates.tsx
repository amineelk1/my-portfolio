import React, { useState } from 'react';
import { Certificate } from '../../types';
import { Icon } from '../Icons';

export default function Certificates({ certificates }: { certificates: Certificate[] }) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative">
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="mb-16 border-b border-slate-800 pb-6">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Achievements</h2>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">Certificates</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 perspective-1000">
          {certificates.map((cert) => (
            <div key={cert.id} className="card-3d group bg-card rounded-2xl overflow-hidden border border-slate-700/50 relative">
              
              {/* Image Preview with Hover Overlay */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900 cursor-pointer border-b border-slate-700" onClick={() => setSelectedCert(cert)}>
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 bg-darker/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="p-4 bg-white text-darker rounded-full transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-xl shadow-white/20">
                    <Icon name="Maximize2" size={24} />
                  </div>
                </div>
                
                <img 
                  src={cert.imageUrl} 
                  alt={cert.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6 bg-gradient-to-b from-card to-darker">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20 shadow-[0_0_10px_rgba(14,165,233,0.1)]">{cert.date}</span>
                  <Icon name="Award" className="text-slate-600 group-hover:text-primary transition-colors duration-300 group-hover:scale-125" size={20} />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors leading-tight">{cert.title}</h3>
                <h4 className="text-xs text-slate-400 font-mono mb-3">{cert.issuer}</h4>
                
                {cert.description && (
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 border-t border-slate-800 pt-3">
                    {cert.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Blur Backdrop */}
      {selectedCert && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-darker/95 backdrop-blur-xl p-4 animate-fade-in" onClick={() => setSelectedCert(null)}>
          <button className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20" onClick={() => setSelectedCert(null)}>
            <Icon name="X" size={32} />
          </button>
          
          <div className="max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-2xl bg-card border border-slate-700 shadow-2xl flex flex-col md:flex-row animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="md:w-2/3 bg-black flex items-center justify-center p-4">
               <img src={selectedCert.imageUrl} alt={selectedCert.title} className="max-w-full max-h-[70vh] rounded shadow-2xl" />
            </div>
            <div className="md:w-1/3 p-8 bg-card flex flex-col justify-center border-l border-slate-700">
              <Icon name="Award" size={48} className="text-primary mb-6" />
              <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
              <p className="text-primary font-bold text-sm mb-6 flex items-center gap-2">
                 {selectedCert.issuer} <span className="text-slate-600">•</span> {selectedCert.date}
              </p>
              <div className="w-12 h-1 bg-primary mb-6"></div>
              <p className="text-slate-300 leading-relaxed text-sm">{selectedCert.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}