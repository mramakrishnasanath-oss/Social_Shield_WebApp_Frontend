'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Shield, 
  Search, 
  Lock, 
  Activity, 
  Database, 
  Layers, 
  Cpu, 
  MessageSquare, 
  ExternalLink,
  ChevronDown,
  Mail,
  Zap,
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export default function LandingPage() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMsg) {
      setContactSubmitted(true);
      setTimeout(() => {
        setContactSubmitted(false);
        setContactName('');
        setContactEmail('');
        setContactMsg('');
      }, 4000);
    }
  };

  const stats = [
    { label: 'Scams Intercepted', value: '428K+' },
    { label: 'Deepfakes Flagged', value: '98.4%' },
    { label: 'Scan Latency', value: '42ms' },
    { label: 'Corporate Partners', value: '180+' }
  ];

  const features = [
    {
      icon: <MessageSquare className="w-6 h-6 text-neon-blue" />,
      title: "Text Scam Detection",
      desc: "Uses natural language processing (NLP) to inspect chats for phishing, urgency triggers, and social engineering tricks."
    },
    {
      icon: <Layers className="w-6 h-6 text-neon-purple" />,
      title: "Image Deepfake Analysis",
      desc: "Leverages 2D Discrete Fourier Transforms (DFT) to isolate pixel grid anomalies, identifying generative AI artifacts."
    },
    {
      icon: <Search className="w-6 h-6 text-emerald-400" />,
      title: "Phishing URL Inspector",
      desc: "Runs heuristic pattern matching on domains, protocols, subdomains, and blacklists to detect spoofed web destinations."
    },
    {
      icon: <Cpu className="w-6 h-6 text-yellow-400" />,
      title: "AI Risk Scoring Engine",
      desc: "Aggregates scan outputs into a cohesive 0-100 score, providing immediate recommendations and threat details."
    }
  ];

  const workflow = [
    { step: "01", title: "Content Input", desc: "Input text copy, paste suspicious links, or upload profile images directly to the secure portal." },
    { step: "02", title: "AI Analysis", desc: "Our NLP text models and CV2 Fourier transform engines scan for structural anomalies." },
    { step: "03", title: "Threat Report", desc: "Get an immediate threat rating (Safe, Suspicious, Dangerous) alongside remediation guidelines." }
  ];

  const techStack = [
    { name: "React / Next.js", category: "Frontend Core" },
    { name: "TypeScript", category: "Type-Safe Logic" },
    { name: "Tailwind CSS", category: "Glassmorphic Styling" },
    { name: "Flask (Python)", category: "High Performance API" },
    { name: "MongoDB Atlas", category: "Secure Threat DB" },
    { name: "OpenCV & NumPy", category: "Digital Signal & image CV" }
  ];

  const FAQs = [
    {
      q: "How does SocialShield identify AI-generated Deepfakes?",
      a: "Generative models (GANs/Diffusion) leave periodic, checkerboard-like patterns when upscaling images. OpenCV applies a 2D Fourier Transform to analyze the power spectrum of high-frequency noise, which reveals these artificial noise profiles."
    },
    {
      q: "Is my personal scan history private?",
      a: "Yes. All scan logs are fully encrypted and tied strictly to your registered profile using JWT authentication. We never share scanned messages or images with third parties."
    },
    {
      q: "What does the 0-100 Fraud Score represent?",
      a: "0-30 signifies a Safe classification (standard communication). 31-70 signifies Suspicious (exercise caution). 71-100 indicates a High Risk threat. Every score is followed by specific, actionable security actions."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-slate-100 selection:bg-neon-blue selection:text-black">
      
      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-900 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-neon-blue" />
          <span className="font-mono font-bold tracking-wider text-lg neon-text-blue">SOCIALSHIELD</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <a href="#features" className="hover:text-neon-blue transition-colors">Features</a>
          <a href="#technology" className="hover:text-neon-blue transition-colors">Technology</a>
          <a href="#workflow" className="hover:text-neon-blue transition-colors">Workflow</a>
          <a href="#faq" className="hover:text-neon-blue transition-colors">FAQ</a>
          <a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-slate-350 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link 
            href="/register" 
            className="text-xs bg-slate-900 border border-slate-800 text-neon-blue hover:bg-neon-blue/10 font-mono font-bold py-2 px-4 rounded-xl transition-all"
          >
            Launch Console
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Decorative Grid */}
        <div className="absolute top-0 left-0 w-full h-full cyber-grid opacity-30 -z-10 pointer-events-none" />
        
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-xs font-semibold text-neon-blue">
            <Zap className="w-3.5 h-3.5" /> Next-Generation Social Media Cybersecurity
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
            Real-Time Multi-Modal Fraud Intelligence Framework
          </h1>
          
          <p className="text-slate-400 text-base max-w-lg">
            SocialShield deploys advanced NLP text classification and CV2 Fourier spectral analysis to neutralize deepfakes, digital scams, and phishing threats before they compromise your ecosystem.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link 
              href="/register" 
              className="bg-gradient-to-r from-neon-blue to-blue-600 hover:from-neon-blue hover:to-blue-500 text-black font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-cyan-500/10 flex items-center gap-2"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/login" 
              className="glass-panel text-slate-300 hover:text-white font-semibold py-3 px-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-1"
            >
              Demo Sandbox
            </Link>
          </div>
        </div>

        {/* HERO SHIELD ANIMATION */}
        <div className="flex justify-center items-center relative">
          
          {/* Glowing Radial Behind Shield */}
          <div className="absolute w-72 h-72 bg-neon-blue/10 rounded-full blur-3xl" />
          <div className="absolute w-60 h-60 bg-neon-purple/5 rounded-full blur-3xl" />

          {/* Animated SVG Outer Orbit */}
          <div className="w-80 h-80 rounded-full border border-dashed border-neon-blue/20 flex items-center justify-center animate-[spin_40s_linear_infinite] relative">
            <div className="absolute w-3 h-3 bg-neon-blue rounded-full -top-1.5 shadow-[0_0_10px_#00f0ff]" />
            <div className="absolute w-2 h-2 bg-neon-purple rounded-full -bottom-1 shadow-[0_0_10px_#bd00ff]" />
            
            {/* Inner Orbit */}
            <div className="w-60 h-60 rounded-full border border-dashed border-neon-purple/20 flex items-center justify-center animate-[spin_20s_linear_infinite_reverse]">
              <div className="absolute w-2 h-2 bg-neon-blue rounded-full -right-1" />
            </div>
          </div>

          {/* The Shield itself */}
          <div className="absolute p-8 glass-panel-glow border border-neon-blue/25 rounded-3xl flex items-center justify-center w-40 h-40 shadow-2xl hover:scale-105 transition-transform duration-500">
            <Shield className="w-20 h-20 text-neon-blue animate-[cyber-pulse_4s_ease-in-out_infinite]" />
            {/* Inner Lock indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-slate-950/80 border border-slate-850 flex items-center justify-center">
                <Lock className="w-4 h-4 text-neon-purple" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-slate-950/50 border-y border-slate-900 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <p className="text-3xl font-extrabold text-neon-blue tracking-tight font-mono">{stat.value}</p>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-xs text-neon-purple font-mono font-bold uppercase tracking-widest">Platform Core</h2>
          <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Multi-Modal Fraud Protection
          </h3>
          <p className="text-slate-400 text-sm">
            Deploy specialized cybersecurity agents optimized to identify specific digital scam patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div key={idx} className="p-6 glass-panel rounded-2xl border border-slate-900 hover:border-slate-800 transition-all group hover:scale-[1.02]">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl w-fit mb-4 group-hover:neon-border-blue transition-all">
                {feat.icon}
              </div>
              <h4 className="font-bold text-slate-200 mb-2">{feat.title}</h4>
              <p className="text-slate-400 text-xs leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="workflow" className="py-20 bg-slate-950/20 px-6 border-y border-slate-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-xs text-neon-blue font-mono font-bold uppercase tracking-widest">Workflow</h2>
            <h3 className="text-3xl font-bold text-slate-200">How Detection Works</h3>
            <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
              SocialShield leverages a sandboxed evaluation lifecycle that receives suspicious data, runs digital forensics, and returns remediation recommendations instantly.
            </p>
            <div className="space-y-6 pt-4">
              {workflow.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="text-sm font-mono text-neon-purple font-extrabold bg-slate-900 border border-slate-800 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">{item.title}</h4>
                    <p className="text-slate-400 text-xs mt-1 max-w-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 glass-panel-glow border border-slate-850 rounded-3xl relative">
            <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <span className="text-xs font-mono text-slate-500">socialshield-analyzer.sh</span>
            </div>
            <pre className="text-xs font-mono text-cyan-400 leading-relaxed overflow-x-auto max-w-full">
{`# Initializing NLP & Fourier Spectrals...
$ socialshield --analyze-text --input "URGENT wallet verify"
[SUCCESS] NLP Engine score calculated: 89%
[STATUS] Urgent token coercion identified.

$ socialshield --analyze-dft --img profile_face.jpg
[SUCCESS] OpenCV magnitude spectrum checked.
[ALERT] Periodic pixel frequency ratio: 0.68
[ALERT] Generative GAN checkerboard detected.

$ socialshield --generate-score
[OVERALL] Score: 91 / 100 - HIGH RISK THREAT
[ACTION] Recommendation: Immediately purge profile.`}
            </pre>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="technology" className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-xs text-neon-blue font-mono font-bold uppercase tracking-widest">Stack Blueprint</h2>
          <h3 className="text-3xl font-bold text-slate-200">Framework Technologies</h3>
          <p className="text-slate-400 text-sm">
            SocialShield combines modern React components with statistical digital signal processing algorithms.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((tech, idx) => (
            <div key={idx} className="p-4 bg-slate-950/60 border border-slate-900 hover:border-slate-800 rounded-xl text-center space-y-1">
              <p className="text-sm font-bold text-slate-200">{tech.name}</p>
              <p className="text-[10px] text-slate-500 font-mono font-semibold uppercase">{tech.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-slate-950/20 px-6 border-t border-slate-950">
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-xs text-neon-purple font-mono font-bold uppercase tracking-widest">Information Desk</h2>
            <h3 className="text-3xl font-bold text-slate-200">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {FAQs.map((faq, idx) => (
              <div 
                key={idx} 
                className="glass-panel border border-slate-900 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4 px-6 flex items-center justify-between text-left text-sm font-bold text-slate-200 hover:text-white"
                >
                  <span className="flex items-center gap-2"><HelpCircle className="w-4 h-4 text-neon-blue shrink-0" /> {faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${faqOpen === idx ? 'rotate-185' : ''}`} />
                </button>
                {faqOpen === idx && (
                  <div className="py-4 px-6 border-t border-slate-900 text-xs text-slate-400 leading-relaxed bg-black/30">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 max-w-xl mx-auto space-y-8 relative">
        <div className="text-center space-y-3">
          <h2 className="text-xs text-neon-blue font-mono font-bold uppercase tracking-widest">Connect</h2>
          <h3 className="text-3xl font-bold text-slate-200">Inquire Information</h3>
          <p className="text-slate-400 text-sm">
            Contact our cybersecurity research group for partnership integrations.
          </p>
        </div>

        <div className="glass-panel-glow border border-slate-850 p-8 rounded-2xl">
          {contactSubmitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mx-auto text-emerald-400">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-250">Inquiry Logged</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                Thank you. Your request was securely logged in our intelligence directory.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-350 text-xs font-mono uppercase font-bold mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 px-3 text-slate-200 text-xs focus:outline-none focus:border-neon-blue"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-slate-350 text-xs font-mono uppercase font-bold mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="john@corporation.com"
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 px-3 text-slate-200 text-xs focus:outline-none focus:border-neon-blue"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-slate-350 text-xs font-mono uppercase font-bold mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Enter inquiry details..."
                  className="w-full bg-slate-950/80 border border-slate-850 rounded-xl py-2 px-3 text-slate-200 text-xs focus:outline-none focus:border-neon-blue"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 border border-slate-800 text-neon-blue hover:bg-neon-blue/10 py-2.5 rounded-xl font-bold font-mono text-xs transition-colors flex items-center justify-center gap-1"
              >
                <Mail className="w-3.5 h-3.5" /> Dispatch Inquiry
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 py-10 text-center text-xs text-slate-500 px-6">
        <p>© 2026 SocialShield. All rights reserved. Real-time Multi-Modal Fraud Intelligence Framework.</p>
        <p className="mt-2 text-[10px] text-slate-600 font-mono">Designed for digital media authenticity audit operations.</p>
      </footer>
    </div>
  );
}
