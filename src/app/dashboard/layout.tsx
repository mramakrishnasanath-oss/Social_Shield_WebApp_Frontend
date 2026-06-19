'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  Shield, 
  LayoutDashboard, 
  MessageSquare, 
  Layers, 
  Search, 
  BarChart3, 
  Settings, 
  LogOut, 
  User as UserIcon,
  Bell,
  Menu,
  X,
  AlertOctagon
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth() as any;
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-neon-blue border-t-transparent animate-spin" />
        <p className="text-slate-400 font-mono text-sm tracking-wider">Verifying Security Session...</p>
      </div>
    );
  }

  const navItems = [
    {
      name: 'Overview',
      path: '/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />
    },
    {
      name: 'Text Scam Scanner',
      path: '/dashboard/scans/text',
      icon: <MessageSquare className="w-4 h-4" />
    },
    {
      name: 'Deepfake Detector',
      path: '/dashboard/scans/image',
      icon: <Layers className="w-4 h-4" />
    },
    {
      name: 'URL Phishing Analyst',
      path: '/dashboard/scans/url',
      icon: <Search className="w-4 h-4" />
    },
    {
      name: 'Fraud Intelligence',
      path: '/dashboard/intelligence',
      icon: <BarChart3 className="w-4 h-4" />
    }
  ];

  // Admin section link
  const showAdminLink = user.role === 'admin' || user.role === 'analyst';

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    router.push(path);
  };

  const getRoleColor = (role: string) => {
    if (role === 'admin') return 'bg-purple-950/60 border border-purple-500/30 text-neon-purple';
    if (role === 'analyst') return 'bg-blue-950/60 border border-blue-500/30 text-neon-blue';
    return 'bg-slate-900 border border-slate-800 text-slate-400';
  };

  return (
    <div className="min-h-screen bg-[#020208] flex flex-col md:flex-row relative">
      
      {/* MOBILE HEADER */}
      <div className="md:hidden w-full bg-slate-950/90 border-b border-slate-900 px-6 py-4 flex items-center justify-between z-40">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-neon-blue" />
          <span className="font-mono font-bold tracking-wider text-sm neon-text-blue">SOCIALSHIELD</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
          >
            <Bell className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* SIDEBAR SIDE NAVIGATION */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-slate-950/95 border-r border-slate-900 p-6 flex flex-col justify-between z-30 transition-transform duration-300 md:translate-x-0 md:static
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="space-y-8">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-2">
            <Shield className="w-6 h-6 text-neon-blue" />
            <span className="font-mono font-bold tracking-wider text-base neon-text-blue">SOCIALSHIELD</span>
          </div>

          {/* User Card */}
          <div className="p-4 bg-slate-900/60 border border-slate-900 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-neon-blue">
                <UserIcon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-xs text-slate-200 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 truncate mb-1.5">{user.email}</p>
                <span className={`inline-block text-[9px] font-bold font-mono py-0.5 px-2 rounded uppercase ${getRoleColor(user.role)}`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <p className="text-[10px] text-slate-550 font-mono font-bold uppercase tracking-wider pl-3 mb-2">Forensics Modules</p>
            {navItems.map((item, idx) => {
              const active = pathname === item.path;
              return (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(item.path)}
                  className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? 'bg-neon-blue/10 border border-neon-blue/20 text-neon-blue font-bold shadow-[0_0_15px_rgba(0,240,255,0.02)]' 
                      : 'text-slate-400 hover:text-slate-250 hover:bg-slate-900/50 border border-transparent'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              );
            })}

            {showAdminLink && (
              <>
                <p className="text-[10px] text-slate-550 font-mono font-bold uppercase tracking-wider pl-3 mt-6 mb-2">Administration</p>
                <button
                  onClick={() => handleLinkClick('/dashboard/admin')}
                  className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    pathname === '/dashboard/admin'
                      ? 'bg-neon-purple/10 border border-neon-purple/20 text-neon-purple font-bold'
                      : 'text-slate-400 hover:text-slate-250 hover:bg-slate-900/50 border border-transparent'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  Admin Dashboard
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Logout Section */}
        <div className="pt-6 border-t border-slate-900">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/20 border border-transparent transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout Session
          </button>
        </div>
      </aside>

      {/* DASHBOARD NOTIFICATIONS DRAWER POPUP */}
      {showNotifications && (
        <div className="absolute top-16 right-6 w-80 glass-panel-glow border border-slate-800 rounded-2xl p-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
            <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-neon-blue animate-bounce" /> Alerts feed
            </span>
            <button 
              onClick={() => setShowNotifications(false)} 
              className="text-[10px] text-slate-500 hover:text-slate-350"
            >
              Clear
            </button>
          </div>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            <div className="p-2.5 bg-slate-950 border border-red-900/25 rounded-lg">
              <p className="text-[11px] font-bold text-red-400 flex items-center gap-1">
                <AlertOctagon className="w-3 h-3" /> Scam URL Detected
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">Phishing link 'secure-paypal.xyz' scanned and flagged.</p>
            </div>
            <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-lg">
              <p className="text-[11px] font-bold text-slate-300">System Model Update</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Scam classification model vector weights refreshed.</p>
            </div>
          </div>
        </div>
      )}

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto w-full">
        {/* Overlay backdrop for mobile side navigation */}
        {mobileOpen && (
          <div 
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 z-20 md:hidden"
          />
        )}
        
        {children}
      </main>

    </div>
  );
}
