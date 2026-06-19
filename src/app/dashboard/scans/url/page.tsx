'use client';

import React, { useState } from 'react';
import { api } from '@/lib/api';
import { 
  Globe, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion, 
  AlertTriangle,
  RotateCcw,
  Terminal,
  Activity,
  Link as LinkIcon
} from 'lucide-react';

export default function UrlPhishingInspector() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const res = await api.scanUrl(url);
      setResult(res);
    } catch (err: any) {
      setErrorMsg(err.message || 'URL inspection failed. Check format.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setErrorMsg('');
  };

  const getMeterColor = (score: number) => {
    if (score <= 30) return 'stroke-emerald-500';
    if (score <= 70) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  const getTextColor = (score: number) => {
    if (score <= 30) return 'text-emerald-400';
    if (score <= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskIcon = (status: string) => {
    if (status === 'Dangerous') return <ShieldAlert className="w-6 h-6 text-red-500" />;
    if (status === 'Suspicious') return <ShieldQuestion className="w-6 h-6 text-yellow-500" />;
    return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
          <Globe className="w-6 h-6 text-emerald-400" /> Phishing URL Inspector
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Parses host names for look-alike branding elements, nested directories, secure certificate protocols, and blacklisted domains.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Input Card */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel border border-slate-900 rounded-2xl p-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-slate-500 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" /> domain_resolving_stream
              </span>
              <button 
                onClick={handleReset}
                className="text-[10px] text-slate-500 hover:text-slate-355 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset Inspector
              </button>
            </div>

            <form onSubmit={handleScan} className="space-y-4">
              <div>
                <input
                  type="text"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl p-3.5 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                  placeholder="https://verify-account-paypal.xyz/update-passcode"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-red-400 font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-650 hover:from-emerald-400 hover:to-teal-555 text-black font-semibold font-mono text-xs py-3 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    RESOLVING HOST SIGNATURES...
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5" />
                    RUN PHISHING ASSESSMENT
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Output Card */}
        <div className="lg:col-span-2">
          {result ? (
            <div className="glass-panel-glow border border-slate-800 rounded-2xl p-6 space-y-6 relative overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
              
              <div className="text-center space-y-3">
                <span className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider block">
                  Domain Inspection Report
                </span>
                
                {/* Score */}
                <div className="relative inline-flex items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="50" className="stroke-slate-900 fill-none" strokeWidth="8" />
                    <circle 
                      cx="64" 
                      cy="64" 
                      r="50" 
                      className={`fill-none transition-all duration-1000 ${getMeterColor(result.score)}`} 
                      strokeWidth="8" 
                      strokeDasharray={2 * Math.PI * 50}
                      strokeDashoffset={2 * Math.PI * 50 * (1 - result.score / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold font-mono text-slate-200">{result.score}</span>
                    <span className="text-[9px] text-slate-500 uppercase font-mono font-semibold">Threat index</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-2">
                  {getRiskIcon(result.status)}
                  <span className={`text-sm font-extrabold font-mono uppercase tracking-wide ${getTextColor(result.score)}`}>
                    {result.status}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2 border-t border-slate-900 pt-4">
                <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">AI Threat assessment</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{result.explanation}</p>
              </div>

              {/* Flags list */}
              {result.details?.flags?.length > 0 && (
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">Flags Logged</h3>
                  <div className="space-y-2">
                    {result.details.flags.map((flag: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 p-2 bg-red-950/20 border border-red-500/10 rounded-lg text-[10px] font-mono text-red-400">
                        <LinkIcon className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{flag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {result.recommendations?.length > 0 && (
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">Safety Protocol</h3>
                  <ul className="space-y-1.5">
                    {result.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="text-[11px] text-slate-400 flex items-start gap-1.5 font-sans">
                        <span className="text-emerald-400 font-bold shrink-0 mt-0.5">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          ) : (
            <div className="h-full glass-panel border border-slate-900 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
              <div className="p-4 rounded-full bg-slate-950 border border-slate-900 text-slate-655">
                <Globe className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase">Awaiting URL Submission</h3>
                <p className="text-[11px] text-slate-555 max-w-xs leading-relaxed font-sans">
                  Input a suspicious link in the domain resolver console to run WHOIS checks and protocol inspections.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
