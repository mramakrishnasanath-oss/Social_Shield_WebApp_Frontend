'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { 
  ShieldAlert, 
  Settings, 
  Activity, 
  Users, 
  Trash2, 
  ShieldCheck, 
  CheckCircle,
  HelpCircle,
  Cpu,
  Database,
  RefreshCcw,
  AlertTriangle
} from 'lucide-react';

interface UserItem {
  id: string;
  email: string;
  name: string;
  role: string;
  is_verified: boolean;
  created_at: string;
}

interface ThreatReport {
  id: string;
  reporter_email: string;
  type: string;
  description: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const { user } = useAuth() as any;
  const [users, setUsers] = useState<UserItem[]>([]);
  const [threats, setThreats] = useState<ThreatReport[]>([]);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchAdminData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const [usersRes, threatsRes, healthRes] = await Promise.all([
        api.adminGetUsers(),
        api.adminGetThreats(),
        api.adminGetSystemHealth()
      ]);
      setUsers(usersRes.users || []);
      setThreats(threatsRes.threats || []);
      setHealth(healthRes);
    } catch (err: any) {
      setErrorMsg(err.message || 'Access Denied: You do not possess administrator rights.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'analyst')) {
      fetchAdminData();
    } else {
      setLoading(false);
      setErrorMsg('Access Denied: Security role credentials invalid.');
    }
  }, [user]);

  const handleRoleToggle = async (userId: string, currentRole: string) => {
    setActionLoading(userId);
    const newRole = currentRole === 'admin' ? 'user' : (currentRole === 'user' ? 'analyst' : 'admin');
    try {
      await api.adminUpdateUser(userId, { role: newRole });
      await fetchAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to update role.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleVerifyToggle = async (userId: string, currentStatus: boolean) => {
    setActionLoading(userId);
    try {
      await api.adminUpdateUser(userId, { is_verified: !currentStatus });
      await fetchAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to toggle status.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (userId === user.id) {
      alert("Self-termination is not allowed.");
      return;
    }
    if (!confirm("Confirm termination of this profile?")) return;
    
    setActionLoading(userId);
    try {
      await api.adminDeleteUser(userId);
      await fetchAdminData();
    } catch (err: any) {
      alert(err.message || 'Deletion failed.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleThreatStatusUpdate = async (threatId: string, currentStatus: string) => {
    setActionLoading(threatId);
    const newStatus = currentStatus === 'pending' ? 'reviewed' : (currentStatus === 'reviewed' ? 'resolved' : 'pending');
    try {
      await api.adminUpdateThreatStatus(threatId, newStatus);
      await fetchAdminData();
    } catch (err: any) {
      alert(err.message || 'Failed to update threat status.');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-48 bg-slate-900 rounded-lg animate-pulse" />
        <div className="h-92 bg-slate-900 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 bg-red-950/40 border border-red-500/20 rounded-full w-fit text-red-400">
          <ShieldAlert className="w-10 h-10 animate-pulse" />
        </div>
        <h2 className="text-lg font-bold text-slate-300 font-mono uppercase">Access Restrictions Active</h2>
        <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-sans">{errorMsg}</p>
      </div>
    );
  }

  const systemMetrics = health?.metrics || {
    registered_users: 0,
    total_scans_processed: 0,
    api_latency_ms: 0,
    active_workers: 0,
    cpu_utilization_pct: 0,
    memory_utilization_pct: 0
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
            <Settings className="w-6 h-6 text-neon-purple" /> System Administration Console
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Global state variables, node health indices, registered profile trees, and reported threat rosters.
          </p>
        </div>
        <button 
          onClick={fetchAdminData}
          className="text-xs font-mono font-bold text-neon-purple bg-slate-950 hover:bg-slate-900 border border-slate-850 px-3 py-2 rounded-xl transition-colors flex items-center gap-1.5"
        >
          <RefreshCcw className="w-3.5 h-3.5" /> Reload Console
        </button>
      </div>

      {/* Health Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="glass-panel border border-slate-900 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-slate-900 rounded-xl text-neon-purple">
            <Activity className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Node Status</p>
          <p className="text-lg font-extrabold font-mono text-slate-200 mt-2">{health?.uptime_status || 'Operational'}</p>
          <p className="text-[9px] text-slate-550 font-mono mt-0.5">Platform: {health?.platform}</p>
        </div>

        <div className="glass-panel border border-slate-900 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-slate-900 rounded-xl text-neon-blue">
            <Database className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">Database Mode</p>
          <p className="text-xs font-extrabold font-mono text-slate-200 mt-2.5 truncate max-w-[170px]" title={health?.database_mode}>
            {health?.database_mode}
          </p>
          <p className="text-[9px] text-slate-550 font-mono mt-0.5">Scans Saved: {systemMetrics.total_scans_processed}</p>
        </div>

        <div className="glass-panel border border-slate-900 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-slate-900 rounded-xl text-emerald-400">
            <Cpu className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">CPU / Memory Load</p>
          <p className="text-lg font-extrabold font-mono text-slate-200 mt-2">
            {systemMetrics.cpu_utilization_pct}% / {systemMetrics.memory_utilization_pct}%
          </p>
          <p className="text-[9px] text-slate-550 font-mono mt-0.5">Workers Active: {systemMetrics.active_workers}</p>
        </div>

        <div className="glass-panel border border-slate-900 p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute right-4 top-4 p-2 bg-slate-950 border border-slate-900 rounded-xl text-yellow-400">
            <Activity className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider">API Latency</p>
          <p className="text-lg font-extrabold font-mono text-yellow-400 mt-2">{systemMetrics.api_latency_ms} ms</p>
          <p className="text-[9px] text-slate-550 font-mono mt-0.5">Active users: {systemMetrics.registered_users}</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* User Account Registry */}
        <div className="lg:col-span-2 glass-panel border border-slate-900 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-bold text-slate-350 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <Users className="w-4 h-4 text-neon-blue" /> Registered Profiles
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-900 text-slate-500 font-bold">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">Security Role</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-950/20">
                    <td className="py-3 font-semibold text-slate-200">{u.name}</td>
                    <td className="py-3 text-slate-450">{u.email}</td>
                    <td className="py-3">
                      <span className="text-[9px] font-bold bg-slate-900 border border-slate-800 text-slate-300 py-0.5 px-2 rounded uppercase">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`inline-block py-0.5 px-1.5 rounded text-[8px] font-bold ${u.is_verified ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/10' : 'bg-red-950/30 text-red-400 border border-red-500/10'}`}>
                        {u.is_verified ? 'VERIFIED' : 'UNVERIFIED'}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-2">
                      <button
                        onClick={() => handleRoleToggle(u.id, u.role)}
                        disabled={actionLoading !== null}
                        className="text-[9px] font-bold text-neon-blue bg-slate-900 hover:bg-slate-850 px-2 py-1 rounded border border-slate-800 transition-colors"
                      >
                        Role
                      </button>
                      <button
                        onClick={() => handleVerifyToggle(u.id, u.is_verified)}
                        disabled={actionLoading !== null}
                        className="text-[9px] font-bold text-neon-purple bg-slate-900 hover:bg-slate-850 px-2 py-1 rounded border border-slate-800 transition-colors"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        disabled={actionLoading !== null || u.id === user.id}
                        className="text-[9px] font-bold text-red-400 hover:text-red-300 inline-flex items-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reported Threat Feeds */}
        <div className="glass-panel border border-slate-900 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-bold text-slate-350 font-mono uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" /> Active Threat Feed
          </h2>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
            {threats.length === 0 ? (
              <p className="text-[11px] text-slate-500 font-mono text-center py-6">No threats currently reported.</p>
            ) : (
              threats.map((threat) => (
                <div key={threat.id} className="p-4 bg-slate-950/60 border border-slate-900 rounded-xl space-y-2 font-mono text-xs">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold py-0.5 px-2 bg-red-950/30 border border-red-500/20 text-red-400 rounded uppercase">
                      {threat.type}
                    </span>
                    <button
                      onClick={() => handleThreatStatusUpdate(threat.id, threat.status)}
                      disabled={actionLoading !== null}
                      className={`text-[8px] font-bold py-0.5 px-1.5 rounded border transition-colors ${
                        threat.status === 'resolved' 
                          ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20' 
                          : (threat.status === 'reviewed' 
                             ? 'bg-blue-950/30 text-blue-400 border-blue-500/20' 
                             : 'bg-yellow-950/30 text-yellow-400 border-yellow-500/20')
                      }`}
                    >
                      {threat.status.toUpperCase()}
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{threat.description}</p>
                  <p className="text-[9px] text-slate-600">Reporter: {threat.reporter_email}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
