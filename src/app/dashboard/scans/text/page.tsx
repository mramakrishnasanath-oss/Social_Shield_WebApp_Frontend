'use client';

import React, { useState } from 'react';
import { api } from '@/lib/api';
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion, 
  Terminal,
  Activity,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export default function TextScamScanner() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const res = await api.scanText(text);
      setResult(res);
    } catch (err: any) {
      setErrorMsg(err.message || 'Scan failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setText('');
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

  const getRiskIcon = (level: string) => {
    if (level === 'High Risk') return <ShieldAlert className="w-6 h-6 text-red-500" />;
    if (level === 'Suspicious') return <ShieldQuestion className="w-6 h-6 text-yellow-500" />;
    return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-neon-blue" /> NLP Scam Analyzer
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Inspect message body text for coercion, urgency lures, spoofed domains, and digital fraud signatures.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Input Console */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel border border-slate-900 rounded-2xl p-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-slate-500 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-neon-blue" /> analysis_payload.json
              </span>
              <button 
                onClick={handleReset}
                className="text-[10px] text-slate-500 hover:text-slate-350 flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Clear Console
              </button>
            </div>

            <form onSubmit={handleScan} className="space-y-4">
              <div>
                <textarea
                  rows={8}
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all resize-none"
                  placeholder="Paste message contents here... (e.g. URGENT: Your bank account is locked! Click link immediately to verify profile details: http://bank-update.xyz)"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  required
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-red-400 font-mono flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !text.trim()}
                className="w-full bg-gradient-to-r from-neon-blue to-blue-600 hover:from-neon-blue hover:to-blue-500 text-black font-semibold font-mono text-xs py-3 rounded-xl transition-all shadow-lg hover:shadow-cyan-500/20 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    Executing NLP FORENSICS...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    DISPATCH SCAN COMMAND
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Scan Results Output */}
        <div className="lg:col-span-2">
          {result ? (
            <div className="glass-panel-glow border border-slate-800 rounded-2xl p-6 space-y-6 relative overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
              
              <div className="text-center space-y-3">
                <span className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider block">
                  Scam Classifier Output
                </span>
                
                {/* Score Gauge */}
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
                    <span className="text-[9px] text-slate-500 uppercase font-mono font-semibold">Risk Rating</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-2">
                  {getRiskIcon(result.risk_level)}
                  <span className={`text-sm font-extrabold font-mono uppercase tracking-wide ${getTextColor(result.score)}`}>
                    {result.risk_level}
                  </span>
                </div>
              </div>

              {/* Technical Description */}
              <div className="space-y-2 border-t border-slate-900 pt-4">
                <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">AI Narrative explanation</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{result.explanation}</p>
              </div>

              {/* NLP extracted keywords */}
              {result.details?.scam_keywords?.length > 0 && (
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">Violations Triggered</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.details.scam_keywords.map((kw: string, idx: number) => (
                      <span key={idx} className="py-1 px-2.5 bg-red-950/30 border border-red-500/20 text-red-400 font-mono text-[9px] font-bold rounded uppercase">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Safety Recommendations */}
              {result.recommendations?.length > 0 && (
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">Recommended Countermeasures</h3>
                  <ul className="space-y-1.5">
                    {result.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="text-[11px] text-slate-400 flex items-start gap-1.5 font-sans">
                        <span className="text-neon-blue font-bold shrink-0 mt-0.5">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          ) : (
            <div className="h-full glass-panel border border-slate-900 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
              <div className="p-4 rounded-full bg-slate-950 border border-slate-900 text-slate-650">
                <Terminal className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase">Awaiting Scanning Command</h3>
                <p className="text-[11px] text-slate-550 max-w-xs leading-relaxed font-sans">
                  Input copy in the console and hit dispatch. Safety analysis metrics will compile here in real-time.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
