'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { 
  BarChart3, 
  TrendingUp, 
  MapPin, 
  PieChart as PieIcon, 
  Activity, 
  Globe2, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';

export default function FraudIntelligence() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getAnalytics();
        setData(res);
      } catch (err: any) {
        setErrorMsg('Failed to load real-time intelligence feeds.');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-48 bg-slate-900 rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-80 bg-slate-900 rounded-2xl animate-pulse col-span-2" />
          <div className="h-80 bg-slate-900 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  const trends = data?.trends || [];
  const distribution = data?.distribution || [];
  const heatmap = data?.heatmap || [];
  const summary = data?.summary || { total_scans: 0, high_risk: 0, suspicious: 0, safe: 0, system_risk_index: 0 };

  const COLORS = ['#00f0ff', '#bd00ff', '#34d399'];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-neon-blue" /> Fraud Intelligence Hub
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Aggregated global attack trends, vector classifications, and security incident feeds.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-900">
          <Activity className="w-3.5 h-3.5 text-neon-purple animate-pulse" />
          <span className="text-slate-400">Attack Feed: </span>
          <span className="text-neon-blue font-bold">Synchronized</span>
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider">Scans Logged</span>
          <p className="text-xl font-bold font-mono text-slate-200">{summary.total_scans}</p>
        </div>
        <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider">Critical Blocked</span>
          <p className="text-xl font-bold font-mono text-red-400">{summary.high_risk}</p>
        </div>
        <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider">Suspect Warnings</span>
          <p className="text-xl font-bold font-mono text-yellow-400">{summary.suspicious}</p>
        </div>
        <div className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase font-mono tracking-wider">Avg Incident Index</span>
          <p className="text-xl font-bold font-mono text-neon-blue">{summary.system_risk_index}%</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Fraud Trends Over Time */}
        <div className="lg:col-span-2 glass-panel border border-slate-900 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-neon-blue" /> Historical Threat Trends
            </h2>
            <span className="text-[9px] font-bold font-mono py-0.5 px-2 bg-slate-900 border border-slate-800 text-slate-400 rounded">
              Monthly Aggregation
            </span>
          </div>

          <div className="h-72 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScams" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDeepfakes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bd00ff" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#bd00ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#475569" tickLine={false} />
                <YAxis stroke="#475569" tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020208', borderColor: '#1e293b', borderRadius: '12px' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'monospace' }}
                />
                <Area type="monotone" dataKey="scams" stroke="#00f0ff" strokeWidth={2} fillOpacity={1} fill="url(#colorScams)" name="Text Scams" />
                <Area type="monotone" dataKey="deepfakes" stroke="#bd00ff" strokeWidth={2} fillOpacity={1} fill="url(#colorDeepfakes)" name="Deepfakes" />
                <Area type="monotone" dataKey="phishing" stroke="#34d399" strokeWidth={2} fillOpacity={0} name="Phishing links" />
                <Legend wrapperStyle={{ paddingTop: '15px' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Distribution Pie */}
        <div className="glass-panel border border-slate-900 rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <PieIcon className="w-4 h-4 text-neon-purple" /> Threat Distribution
          </h2>

          <div className="h-72 w-full flex flex-col justify-between text-xs">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distribution.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020208', borderColor: '#1e293b', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Custom legends */}
            <div className="space-y-1.5 pb-2">
              {distribution.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx] }} />
                    {item.name}
                  </span>
                  <span className="font-bold text-slate-300 font-mono">{item.value} cases</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Second Row: Heatmaps & Threat Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Threat Region Heatmap */}
        <div className="lg:col-span-2 glass-panel border border-slate-900 rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-emerald-400" /> Geographic Threat Concentration
          </h2>

          <div className="space-y-3 font-mono text-xs">
            {heatmap.map((item: any, idx: number) => {
              // Calculate percent bar width
              const maxThreats = Math.max(...heatmap.map((h: any) => h.threats));
              const widthPct = (item.threats / maxThreats) * 100;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-450 flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-500" /> {item.region}</span>
                    <span className="font-bold text-neon-blue">{item.threats} attacks</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                    <div 
                      className="bg-gradient-to-r from-neon-blue to-neon-purple h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time Threat alert feed */}
        <div className="glass-panel border border-slate-900 rounded-2xl p-6 space-y-4">
          <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-orange-400 animate-spin" /> Live Incident Stream
          </h2>

          <div className="space-y-3 max-h-[190px] overflow-y-auto pr-1">
            <div className="p-2.5 bg-slate-950/80 border border-slate-900 rounded-lg space-y-0.5">
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>PHISHING FEED</span>
                <span>JUST NOW</span>
              </div>
              <p className="text-[10px] font-bold text-red-400">secure-update-meta.xyz</p>
              <p className="text-[10px] text-slate-450">Masked facebook login portal flagged by heuristics.</p>
            </div>
            
            <div className="p-2.5 bg-slate-950/80 border border-slate-900 rounded-lg space-y-0.5">
              <div className="flex justify-between text-[9px] font-mono text-slate-500">
                <span>DEEPFAKE CONTEXT</span>
                <span>4 MIN AGO</span>
              </div>
              <p className="text-[10px] font-bold text-purple-400">FaceSwap.GAN Profile</p>
              <p className="text-[10px] text-slate-450">Telltale noise artifacts identified in profile avatar.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
