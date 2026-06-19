'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Shield, User, Mail, Lock, AlertTriangle, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const { register } = useAuth() as any;
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [localError, setLocalError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    
    if (!name || !email || !password) {
      setLocalError('All fields are required.');
      return;
    }

    if (password.length < 8) {
      setLocalError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password, role });
    } catch (err: any) {
      setLocalError(err.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 cyber-grid relative">
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <Shield className="w-8 h-8 text-neon-blue" />
        <span className="text-xl font-bold tracking-wider neon-text-blue font-mono">SOCIALSHIELD</span>
      </div>

      <div className="w-full max-w-md glass-panel-glow rounded-2xl p-8 border border-slate-800 relative z-10 overflow-hidden">
        {/* Glow effects */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl" />

        <div className="text-center mb-6 relative z-10">
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Create Security Profile
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Sign up for real-time fraud monitoring
          </p>
        </div>

        {localError && (
          <div className="mb-5 p-3 rounded-lg bg-red-950/50 border border-red-500/30 flex items-start gap-2 text-red-200 text-sm relative z-10">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{localError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Alex Mercer"
                className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="alex@socialshield.ai"
                className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
              Access Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                placeholder="At least 8 characters"
                className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
              Assigned Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 px-3 text-slate-200 focus:outline-none focus:border-neon-blue text-sm transition-all"
            >
              <option value="user">User (Standard Scans)</option>
              <option value="analyst">Security Analyst (Threat Feed Access)</option>
              <option value="admin">System Administrator (Full Controls)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-neon-purple hover:to-purple-500 text-white font-semibold text-sm py-3 rounded-xl transition-all shadow-lg hover:shadow-purple-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-2"
          >
            {loading ? 'Creating Profile...' : 'Register Profile'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-sm relative z-10">
          <span className="text-slate-500">Already registered? </span>
          <Link href="/login" className="text-neon-blue hover:underline font-semibold">
            Log In
          </Link>
        </div>
      </div>
    </main>
  );
}
