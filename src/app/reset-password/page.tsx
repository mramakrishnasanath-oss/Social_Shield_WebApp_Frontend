'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Shield, Lock, AlertTriangle, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const urlToken = searchParams.get('token');
    if (urlToken) {
      setToken(urlToken);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!token) {
      setErrorMsg('A verification token is required.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      await api.resetPassword({ token, password });
      setSuccessMsg('Your password has been successfully reset.');
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Reset failed. Token may be invalid or expired.');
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
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl" />

        <div className="mb-6 relative z-10">
          <Link href="/login" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 mb-4 transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back to Login
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Reset Password
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Establish a new access passcode for your profile
          </p>
        </div>

        {errorMsg && (
          <div className="mb-5 p-3 rounded-lg bg-red-950/50 border border-red-500/30 flex items-start gap-2 text-red-200 text-sm relative z-10">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3 rounded-lg bg-emerald-950/50 border border-emerald-500/30 flex items-start gap-2 text-emerald-200 text-sm relative z-10">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{successMsg} Redirecting you to login portal...</span>
          </div>
        )}

        {!successMsg && (
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
                Reset Token
              </label>
              <input
                type="text"
                placeholder="Sandbox token code"
                className="w-full bg-slate-950/85 border border-slate-850 rounded-xl py-2 px-4 text-slate-200 focus:outline-none focus:border-neon-blue text-sm transition-all font-mono"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1.5 font-mono uppercase tracking-wider">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-neon-purple hover:to-purple-500 text-white font-semibold text-sm py-3 rounded-xl transition-all shadow-lg hover:shadow-purple-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Updating Password...' : 'Save Password'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#020208] flex flex-col items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-neon-blue border-t-transparent animate-spin" />
      </div>
    }>
      <ResetPasswordContent />
    </Suspense>
  );
}
