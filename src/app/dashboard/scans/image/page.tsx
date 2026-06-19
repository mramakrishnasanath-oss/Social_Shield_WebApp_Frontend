'use client';

import React, { useState, useRef } from 'react';
import { api } from '@/lib/api';
import { 
  Layers, 
  Upload, 
  ShieldCheck, 
  ShieldAlert, 
  AlertTriangle,
  RotateCcw,
  Camera,
  LineChart,
  Grid
} from 'lucide-react';

export default function DeepfakeDetector() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [scanningAnim, setScanningAnim] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setErrorMsg('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setErrorMsg('');
    }
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setLoading(true);
    setScanningAnim(true);
    setErrorMsg('');
    setResult(null);

    // Simulate scanning laser animation for 2.5 seconds first for visual premium feel
    setTimeout(async () => {
      try {
        const res = await api.scanImage(selectedFile);
        setResult(res);
      } catch (err: any) {
        setErrorMsg(err.message || 'Image processing failed. Please use JPG/PNG formats.');
      } finally {
        setLoading(false);
        setScanningAnim(false);
      }
    }, 2500);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setErrorMsg('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-100 flex items-center gap-2">
          <Layers className="w-6 h-6 text-neon-purple" /> CNN Deepfake Image Scanner
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Scans profiles or uploaded media for GAN upscaling anomalies, pixel grid patterns, and frequency residues via Fourier DFT analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Upload Panel */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel border border-slate-900 rounded-2xl p-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
              <span className="text-xs font-mono font-bold text-slate-500 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-neon-purple" /> forensic_media_loader
              </span>
              {(previewUrl || result) && (
                <button 
                  onClick={handleReset}
                  className="text-[10px] text-slate-500 hover:text-slate-355 flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> Load New Media
                </button>
              )}
            </div>

            {!previewUrl ? (
              <div 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-850 hover:border-neon-purple/45 rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 bg-slate-950/20"
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl w-fit mx-auto text-slate-500 mb-4">
                  <Upload className="w-6 h-6" />
                </div>
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wide">
                  Select Profile/Post Image
                </h3>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto mt-2 leading-relaxed">
                  Drag and drop file here, or click to explore local systems. (Supports JPG, PNG up to 16MB)
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Visual Laser Scanning Animation */}
                <div className="relative aspect-video max-h-80 w-full bg-black rounded-xl overflow-hidden border border-slate-850 flex items-center justify-center">
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    className="max-h-full max-w-full object-contain"
                  />
                  
                  {/* Laser Grid Line */}
                  {scanningAnim && (
                    <div className="absolute inset-x-0 h-1 bg-neon-purple shadow-[0_0_15px_#bd00ff] animate-[bounce_2s_infinite] z-20" />
                  )}
                  {/* Green scanning screen overlay */}
                  {scanningAnim && (
                    <div className="absolute inset-0 bg-purple-950/10 pointer-events-none z-10 animate-pulse" />
                  )}
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-400 font-mono flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> {errorMsg}
                  </p>
                )}

                {!result && (
                  <button
                    onClick={handleScan}
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-neon-purple to-purple-600 hover:from-neon-purple hover:to-purple-500 text-white font-semibold font-mono text-xs py-3 rounded-xl transition-all shadow-lg hover:shadow-purple-500/20 active:scale-95 disabled:opacity-50"
                  >
                    {loading ? 'RUNNING FOURIER FORENSICS...' : 'EXECUTE CNN CLASSIFICATION'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scan Results Output */}
        <div className="lg:col-span-2">
          {result ? (
            <div className="glass-panel-glow border border-slate-800 rounded-2xl p-6 space-y-6 relative overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
              
              <div className="text-center space-y-3">
                <span className="text-[10px] text-slate-500 font-bold font-mono uppercase tracking-wider block">
                  Authenticity Diagnostic
                </span>
                
                {/* Gauge */}
                <div className="relative inline-flex items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="50" className="stroke-slate-900 fill-none" strokeWidth="8" />
                    <circle 
                      cx="64" 
                      cy="64" 
                      r="50" 
                      className={`fill-none transition-all duration-1000 ${result.classification === 'Fake' ? 'stroke-red-500' : 'stroke-emerald-500'}`} 
                      strokeWidth="8" 
                      strokeDasharray={2 * Math.PI * 50}
                      strokeDashoffset={2 * Math.PI * 50 * (1 - result.confidence / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-2xl font-extrabold font-mono text-slate-200">{result.confidence}%</span>
                    <span className="text-[9px] text-slate-500 uppercase font-mono font-semibold">Confidence</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-2">
                  {result.classification === 'Fake' ? (
                    <>
                      <ShieldAlert className="w-6 h-6 text-red-500" />
                      <span className="text-sm font-extrabold font-mono text-red-400 uppercase tracking-wide">
                        AI GENERATED CONTENT
                      </span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-6 h-6 text-emerald-500" />
                      <span className="text-sm font-extrabold font-mono text-emerald-400 uppercase tracking-wide">
                        ORGANIC PHOTO (REAL)
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Technical Description */}
              <div className="space-y-2 border-t border-slate-900 pt-4">
                <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">CNN Forensics Summary</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{result.explanation}</p>
              </div>

              {/* Spectral metrics */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-900 pt-4 font-mono text-[10px]">
                <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
                  <span className="text-slate-500 uppercase block flex items-center gap-1"><Grid className="w-3.5 h-3.5" /> Spectral Ratio</span>
                  <span className="text-slate-200 font-bold text-xs">{result.details?.spectral_ratio}</span>
                </div>
                <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-xl space-y-1">
                  <span className="text-slate-500 uppercase block flex items-center gap-1"><LineChart className="w-3.5 h-3.5" /> Edge Gradient</span>
                  <span className="text-slate-200 font-bold text-xs">{result.details?.gradient_variance}</span>
                </div>
              </div>

              {/* Safety Recommendations */}
              {result.recommendations?.length > 0 && (
                <div className="space-y-2 border-t border-slate-900 pt-4">
                  <h3 className="text-xs font-bold text-slate-350 font-mono uppercase">Incident Directives</h3>
                  <ul className="space-y-1.5">
                    {result.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="text-[11px] text-slate-400 flex items-start gap-1.5 font-sans">
                        <span className="text-neon-purple font-bold shrink-0 mt-0.5">•</span>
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
                <Layers className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase">Awaiting Media Loading</h3>
                <p className="text-[11px] text-slate-555 max-w-xs leading-relaxed font-sans">
                  Select a social media profile image or post, and execute CNN classification to inspect pixel distributions.
                </p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
