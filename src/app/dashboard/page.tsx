'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion, 
  Clock, 
  FileText, 
  Globe, 
  Image, 
  ExternalLink,
  ArrowRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import Link from 'next/link';

interface ScanItem {
  id: string;
  type: string;
  input: string;
  score: number;
  risk_level: string;
  explanation: string;
  created_at: string;
}

export default function UserDashboard() {
  const [scans, setScans] = useState<ScanItem[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [scansRes, analyticsRes] = await Promise.all([
          api.getScanHistory(),
          api.getAnalytics()
        ]);
        setScans(scansRes.scans || []);
        setAnalytics(analyticsRes);
      } catch (err: any) {
        setErrorMsg('Failed to load dashboard metrics. Reconnecting...');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getRiskIcon = (level: string) => {
    if (level === 'High Risk') return <ShieldAlert className="w-5 h-5 text-red-500" />;
    if (level === 'Suspicious') return <ShieldQuestion className="w-5 h-5 text-yellow-500" />;
    return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
  };

  const getRiskBadge = (level: string) => {
    if (level === 'High Risk') return 'bg-red-950/40 text-red-400 border border-red-500/20';
    if (level === 'Suspicious') return 'bg-yellow-950/40 text-yellow-400 border border-yellow-500/20';
    return 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20';
  };

  const getScanIcon = (type: string) => {
    if (type === 'text') return <FileText className="w-4 h-4 text-cyan-400" />;
    if (type === 'image') return <Image className="w-4 h-4 text-purple-400" />;
    return <Globe className="w-4 h-4 text-emerald-400" />;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-48 bg-slate-900 rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-slate-900 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-96 bg-slate-900 rounded-2xl animate-pulse" />
      </div>
    );
  }

  const summary = analytics?.summary || {
    total_scans: 0,
    high_risk: 0,
    suspicious: 0,
    safe: 0,
    system_risk_index: 0
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-100">Forensics Command Center</h1>
          <p className="text-slate-400 text-xs mt-1">Real-time digital fraud scanning and AI threat categorization.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-900">
          <Clock className="w-3.5 h-3.5 text-neon-blue" />
          <span className="text-slate-400">Sandbox API Status: </span>
          <span className="text-emerald-400 font-bold">Operational</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="glass-panel border border-slate-900 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-slate-900 rounded-xl text-cyan-400">
            <Globe className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Total Actions Scanned</p>
          <p className="text-3xl font-extrabold font-mono text-slate-200 mt-2">{summary.total_scans}</p>
        </div>

        <div className="glass-panel border border-red-900/20 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-red-950/20 rounded-xl text-red-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Critical Threat Alerts</p>
          <p className="text-3xl font-extrabold font-mono text-red-400 mt-2">{summary.high_risk}</p>
        </div>

        <div className="glass-panel border border-yellow-900/20 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-yellow-950/20 rounded-xl text-yellow-400">
            <ShieldQuestion className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Suspicious Detections</p>
          <p className="text-3xl font-extrabold font-mono text-yellow-400 mt-2">{summary.suspicious}</p>
        </div>

        <div className="glass-panel border border-blue-900/20 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-blue-950/20 rounded-xl text-neon-blue">
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Safety Index (0-100)</p>
          <p className="text-3xl font-extrabold font-mono text-neon-blue mt-2">
            {100 - summary.system_risk_index || 100}
          </p>
        </div>

      </div>

      {/* Main Grid: Scan History & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Scan History */}
        <div className="lg:col-span-2 glass-panel border border-slate-900 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">Recent Scan Logs</h2>
            <Link 
              href="/dashboard/intelligence"
              className="text-[10px] text-neon-blue font-mono font-bold hover:underline inline-flex items-center gap-1"
            >
              Analyze Trends <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {scans.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-xs text-slate-500 font-mono">No scans executed yet on this profile.</p>
              <div className="flex justify-center gap-3">
                <Link href="/dashboard/scans/text" className="text-[10px] bg-slate-950 hover:bg-slate-900 border border-slate-850 text-neon-blue py-1.5 px-3 rounded-lg font-mono">
                  Scan Text
                </Link>
                <Link href="/dashboard/scans/image" className="text-[10px] bg-slate-950 hover:bg-slate-900 border border-slate-850 text-neon-purple py-1.5 px-3 rounded-lg font-mono">
                  Scan Image
                </Link>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-900 text-slate-500 font-mono font-bold">
                    <th className="pb-3">Forensic Unit</th>
                    <th className="pb-3">Scanned Target</th>
                    <th className="pb-3">Risk Level</th>
                    <th className="pb-3">Threat Score</th>
                    <th className="pb-3 text-right">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60">
                  {scans.map((scan) => (
                    <tr key={scan.id} className="hover:bg-slate-950/20 transition-colors">
                      <td className="py-3 font-semibold text-slate-350">
                        <span className="flex items-center gap-1.5 capitalize">
                          {getScanIcon(scan.type)}
                          {scan.type}
                        </span>
                      </td>
                      <td className="py-3 text-slate-400 font-mono max-w-[180px] truncate">{scan.input}</td>
                      <td className="py-3">
                        <span className={`inline-block py-0.5 px-2 rounded font-bold font-mono text-[9px] uppercase ${getRiskBadge(scan.risk_level)}`}>
                          {scan.risk_level}
                        </span>
                      </td>
                      <td className="py-3 font-bold font-mono text-slate-300">{scan.score}</td>
                      <td className="py-3 text-right text-slate-500 font-mono">
                        {new Date(scan.created_at).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Security Recommendations Card */}
        <div className="glass-panel border border-slate-900 rounded-2xl p-6 space-y-6">
          <h2 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-neon-blue" /> Advisory Board
          </h2>

          <div className="space-y-4">
            <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-neon-purple font-mono uppercase">Multi-factor Authentication</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Ensure all external interfaces enforce FIDO2 or hardware token verifications to neutralize access spoofing.
              </p>
            </div>
            
            <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-neon-blue font-mono uppercase">Deepfake Awareness</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Be highly critical of abrupt requests for financial updates coming from video calls. Always establish side-channel confirmations.
              </p>
            </div>

            <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
              <h3 className="text-xs font-bold text-emerald-400 font-mono uppercase">SSL Spoof Checks</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Phishing campaigns often secure free certificates on short TLDs (.xyz, .click) to simulate locks. Look for spelling variations.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
