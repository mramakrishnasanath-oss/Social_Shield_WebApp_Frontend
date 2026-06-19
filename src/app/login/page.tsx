'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Shield, Lock, Mail, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

function LoginContent() {
  const { login, error, loading } = useAuth() as any;
  const searchParams = useSearchParams();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (searchParams.get('registered') === 'true') {
      setSuccessMsg('Registration successful! Please log in.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setSuccessMsg('');

    if (!email || !password) {
      setLocalError('Please enter both email and password.');
      return;
    }

    try {
      await login({ email, password });
    } catch (err: any) {
      setLocalError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  // Quick credentials for ease of evaluation
  const handleQuickLogin = async (role: string) => {
    let emailCred = '';
    let passCred = '';

    if (role === 'admin') {
      emailCred = 'admin@socialshield.ai';
      passCred = 'AdminSecure2026!';
    } else if (role === 'analyst') {
      emailCred = 'analyst@socialshield.ai';
      passCred = 'AnalystSecure2026!';
    } else {
      emailCred = 'user@socialshield.ai';
      passCred = 'UserSecure2026!';
    }

    setEmail(emailCred);
    setPassword(passCred);

    try {
      await login({ email: emailCred, password: passCred });
    } catch (err: any) {
      setLocalError(err.message || 'Quick login failed.');
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 cyber-grid relative">
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <Shield className="w-8 h-8 text-neon-blue" />
        <span className="text-xl font-bold tracking-wider neon-text-blue font-mono">SOCIALSHIELD</span>
      </div>

      <div className="w-full max-w-md glass-panel-glow rounded-2xl p-8 border border-slate-800 relative z-10 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />

        <div className="text-center mb-8 relative z-10">
          <div className="inline-flex p-3 rounded-xl bg-slate-900 border border-slate-800 mb-3">
            <Lock className="w-6 h-6 text-neon-blue" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Secure Portal Login
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Access your AI Fraud Intelligence environment
          </p>
        </div>

        {/* Status Alerts */}
        {localError && (
          <div className="mb-6 p-3 rounded-lg bg-red-950/50 border border-red-500/30 flex items-start gap-2 text-red-200 text-sm">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{localError}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-6 p-3 rounded-lg bg-emerald-950/50 border border-emerald-500/30 flex items-start gap-2 text-emerald-200 text-sm">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-2 font-mono uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="analyst@socialshield.ai"
                className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-slate-300 text-xs font-semibold font-mono uppercase tracking-wider">
                Access Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-neon-blue hover:text-neon-blue/80 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-neon-blue to-blue-600 hover:from-neon-blue hover:to-blue-500 text-black font-semibold text-sm py-3 rounded-xl transition-all shadow-lg hover:shadow-cyan-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {loading ? 'Authenticating...' : 'Enter Dashboard'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-sm relative z-10">
          <span className="text-slate-500">Need a secure profile? </span>
          <Link href="/register" className="text-neon-purple hover:underline font-semibold">
            Create Profile
          </Link>
        </div>

        {/* Quick Credentials Panel */}
        <div className="mt-8 pt-6 border-t border-slate-900 relative z-10">
          <p className="text-center text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">
            Quick Sandbox Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickLogin('user')}
              className="py-1.5 px-2 bg-slate-950/50 hover:bg-slate-900 border border-slate-800 rounded-lg text-[11px] font-semibold text-slate-300 transition-colors"
            >
              Demo User
            </button>
            <button
              onClick={() => handleQuickLogin('analyst')}
              className="py-1.5 px-2 bg-slate-950/50 hover:bg-slate-900 border border-blue-900/40 rounded-lg text-[11px] font-semibold text-neon-blue transition-colors"
            >
              Analyst
            </button>
            <button
              onClick={() => handleQuickLogin('admin')}
              className="py-1.5 px-2 bg-slate-950/50 hover:bg-slate-900 border border-purple-900/40 rounded-lg text-[11px] font-semibold text-neon-purple transition-colors"
            >
              System Admin
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#020208] flex flex-col items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-neon-blue border-t-transparent animate-spin" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
