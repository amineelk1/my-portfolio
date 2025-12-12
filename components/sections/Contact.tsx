import React, { useState } from 'react';
import { Profile } from '../../types';
import { Icon } from '../Icons';
import { db } from '../../services/db';

export default function Contact({ profile }: { profile: Profile }) {
  const activeSocials = profile.socialLinks.filter(link => link.isEnabled);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFeedback({ type: 'error', msg: 'Please fill in all required fields.' });
      return;
    }

    setLoading(true);
    try {
      await db.simulateDelay(null); // Simulate network
      db.addMessage(formData);
      setFeedback({ type: 'success', msg: 'Message sent successfully! I will get back to you soon.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFeedback(null), 5000);
    } catch (error) {
      setFeedback({ type: 'error', msg: 'Failed to send message. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen p-8 md:p-16 bg-darker relative">
       <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

      <div className="max-w-6xl mx-auto animate-fade-in relative z-10">
        <div className="mb-16 border-b border-slate-800 pb-6">
          <h2 className="text-sm font-bold text-primary tracking-[0.2em] uppercase mb-2">Contact</h2>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">Get In Touch</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Let's Work Together</h3>
            <p className="text-slate-400 mb-10 leading-relaxed text-lg">
              I'm available for freelance work and open to new opportunities. If you have a project in mind or just want to say hi, feel free to contact me!
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-darker border border-slate-800 rounded-xl text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon name="Mail" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Email Me</h4>
                  <p className="text-slate-400 group-hover:text-primary transition-colors">{profile.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                 <div className="p-4 bg-darker border border-slate-800 rounded-xl text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon name="Smartphone" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Call Me</h4>
                  <p className="text-slate-400 group-hover:text-primary transition-colors">{profile.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                 <div className="p-4 bg-darker border border-slate-800 rounded-xl text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon name="Home" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Location</h4>
                  <p className="text-slate-400 group-hover:text-primary transition-colors">{profile.address}</p>
                </div>
              </div>
            </div>

            <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">Follow Me</h4>
            <div className="flex flex-wrap gap-4">
              {activeSocials.map(link => (
                <a 
                  key={link.id} 
                  href={link.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn-icon-pop w-14 h-14 bg-card border border-slate-700 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary hover:border-primary shadow-lg transition-all duration-300"
                  title={link.platform}
                >
                  {link.iconType === 'lucide' ? (
                    <Icon name={link.iconValue} size={24} />
                  ) : (
                    <img src={link.iconValue} alt={link.platform} className="w-6 h-6 object-contain" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel p-8 rounded-3xl shadow-2xl relative overflow-hidden">
             {/* Form Glow */}
             <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

            {feedback && (
              <div className={`mb-6 p-4 rounded-xl text-sm flex items-center gap-3 animate-fade-in ${feedback.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                 <div className={`p-1 rounded-full ${feedback.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-black`}>
                    <Icon name={feedback.type === 'success' ? 'CheckCircle' : 'X'} size={14} />
                 </div>
                 {feedback.msg}
              </div>
            )}

            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-darker/50 inset-shadow border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-darker/50 inset-shadow border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Subject</label>
                <input 
                  type="text" 
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-darker/50 inset-shadow border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600" 
                  placeholder="Project Proposal" 
                />
              </div>
              <div>
                 <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-wider">Message</label>
                 <textarea 
                   rows={5} 
                   required
                   value={formData.message}
                   onChange={e => setFormData({...formData, message: e.target.value})}
                   className="w-full bg-darker/50 inset-shadow border border-slate-700/50 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600 resize-none" 
                   placeholder="Tell me about your project..."
                 ></textarea>
              </div>
              <button disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl btn-3d hover:brightness-110 disabled:opacity-50 disabled:shadow-none">
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}