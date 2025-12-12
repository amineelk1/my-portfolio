import React, { useState } from 'react';
import { Icon } from '../components/Icons';
import { db } from '../services/db';

export default function Login({ onLogin, onCancel }: { onLogin: () => void, onCancel: () => void }) {
  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Strict Email Regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Client-side Validation
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      setLoading(false);
      return;
    }

    try {
      // Call secure auth method
      const result = await db.authenticate(email, password);
      
      if (result.success) {
        onLogin();
      } else {
        setError(result.error || 'Authentication failed');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(`Secure reset link sent to ${email}`);
      // Security practice: Clear email from state after action
      setTimeout(() => {
        setView('login');
        setSuccessMsg('');
      }, 3000);
    }, 1500);
  };

  if (view === 'forgot') {
    return (
      <div className="min-h-screen bg-darker flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-card p-8 rounded-2xl border border-slate-800 shadow-2xl animate-fade-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Lock" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white">Reset Password</h2>
            <p className="text-slate-400">Enter your email to receive a secure reset link</p>
          </div>

          {successMsg && (
            <div className="mb-6 p-3 bg-green-500/10 border border-green-500/50 text-green-500 rounded text-sm text-center font-medium">
              {successMsg}
            </div>
          )}

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 text-red-500 rounded text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleForgotPassword} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
              <div className="relative">
                <Icon name="Mail" className="absolute left-3 top-3.5 text-slate-500" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full bg-darker border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="admin@elkrimi.com"
                />
              </div>
            </div>

            <button disabled={loading} type="submit" className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-sky-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            
            <button type="button" onClick={() => setView('login')} className="w-full py-3 text-slate-400 hover:text-white transition-colors text-sm">
              Back to Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-darker flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card p-8 rounded-2xl border border-slate-800 shadow-2xl animate-fade-in relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.8)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20 pointer-events-none"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
            <Icon name="User" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white">Admin Access</h2>
          <p className="text-slate-400">Secure Dashboard Login</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-lg text-sm text-center flex items-center justify-center gap-2">
            <Icon name="X" size={16} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
            <div className="relative">
              <Icon name="Mail" className="absolute left-3 top-3.5 text-slate-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full bg-darker border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="admin"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Password</label>
            <div className="relative">
              <Icon name="Lock" className="absolute left-3 top-3.5 text-slate-500" size={18} />
              <input 
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full bg-darker border border-slate-700 rounded-lg pl-10 pr-12 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                placeholder="password"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-slate-500 hover:text-white transition-colors p-1"
                aria-label="Toggle password visibility"
              >
                <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${rememberMe ? 'bg-primary border-primary' : 'border-slate-600 group-hover:border-slate-400'}`}>
                {rememberMe && <Icon name="CheckSquare" size={12} className="text-white" />}
              </div>
              <input type="checkbox" className="hidden" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
              <span className="text-sm text-slate-400 group-hover:text-slate-300">Remember me</span>
            </label>
            
            <button type="button" onClick={() => setView('forgot')} className="text-sm text-primary hover:text-sky-400 transition-colors">
              Forgot Password?
            </button>
          </div>
          
          <button disabled={loading} type="submit" className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-sky-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20">
            {loading ? 'Verifying...' : 'Login to Dashboard'}
          </button>
          
          <button type="button" onClick={onCancel} className="w-full py-3 text-slate-400 hover:text-white transition-colors text-sm">
            Return to Portfolio
          </button>
        </form>
      </div>
    </div>
  );
}