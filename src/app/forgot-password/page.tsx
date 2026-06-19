'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Shield, Mail, AlertTriangle, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [tokenInfo, setTokenInfo] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setTokenInfo('');
    setLoading(true);

    try {
      const res = await api.forgotPassword(email);
      setSuccessMsg('Reset token successfully generated in sandbox!');
      setTokenInfo(res.reset_token);
    } catch (err: any) {
      setErrorMsg(err.message || 'No profile found with that email.');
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
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />

        <div className="mb-6 relative z-10">
          <Link href="/login" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 mb-4 transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back to Login
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Recover Access
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Request an access reset token for your profile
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
            <div>
              <p>{successMsg}</p>
            </div>
          </div>
        )}

        {tokenInfo && (
          <div className="mb-6 p-4 bg-slate-950 border border-neon-blue/30 rounded-xl relative z-10">
            <p className="text-xs text-slate-400 mb-2 uppercase tracking-wide font-mono font-bold">
              [SANDBOX MODE] Simulated Verification Link
            </p>
            <p className="text-xs text-slate-300 break-all font-mono bg-black/60 p-2 rounded border border-slate-900 mb-3 select-all">
              {tokenInfo}
            </p>
            <Link
              href={`/reset-password?token=${tokenInfo}`}
              className="text-xs text-black bg-neon-blue hover:bg-neon-blue/80 font-bold py-1.5 px-3 rounded inline-flex items-center gap-1 transition-all"
            >
              Go to Reset Form <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        )}

        {!tokenInfo && (
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-2 font-mono uppercase tracking-wider">
                Account Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  placeholder="user@socialshield.ai"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue text-sm transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-neon-blue to-blue-600 hover:from-neon-blue hover:to-blue-500 text-black font-semibold text-sm py-3 rounded-xl transition-all shadow-lg hover:shadow-cyan-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              {loading ? 'Generating Link...' : 'Send Recovery Token'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
