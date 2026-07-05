import React, { useState, useRef, useEffect } from 'react';
import { PROJECTS } from '../data';
import { 
  Rotate3d, 
  Layers, 
  Smartphone, 
  Stethoscope, 
  BookOpen, 
  CloudSun, 
  ShieldAlert, 
  Maximize2, 
  ChevronRight, 
  Sparkles,
  MousePointerClick
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  overview?: string;
  objective?: string;
  features?: string[];
  designProcess?: string[];
  challenges?: string[];
  outcome?: string;
  workflow?: string[];
}

export default function ThreeDProjectHologram() {
  const [selectedProjIndex, setSelectedProjIndex] = useState<number>(0);
  const [rotationY, setRotationY] = useState<number>(-20);
  const [rotationX, setRotationX] = useState<number>(15);
  const [perspective, setPerspective] = useState<number>(1000);
  const [isAutoSpin, setIsAutoSpin] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'deck' | 'carousel' | 'bento'>('deck');
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto spin effect when idle
  useEffect(() => {
    if (!isAutoSpin) return;
    const interval = setInterval(() => {
      setRotationY((prevY) => (prevY + 0.4) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [isAutoSpin]);

  // Interactive mouse move tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isAutoSpin) return;
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Convert mouse offsets to degrees of rotation (capped)
    const factorX = 40 / (rect.height / 2);
    const factorY = 40 / (rect.width / 2);
    
    setRotationX(-y * factorX);
    setRotationY(x * factorY);
  };

  const handleMouseLeave = () => {
    if (!isAutoSpin) {
      // Return to a nice default angle
      setRotationX(15);
      setRotationY(-20);
    }
  };

  // Icon selector based on category
  const getProjectIcon = (cat: string) => {
    switch (cat) {
      case 'mobile': return <Smartphone className="text-[var(--color-coral)]" size={18} />;
      case 'design': return <Stethoscope className="text-[var(--color-teal)]" size={18} />;
      case 'frontend': return <BookOpen className="text-[var(--color-gold)]" size={18} />;
      case 'ml': return <ShieldAlert className="text-red-500" size={18} />;
      default: return <Layers className="text-slate-400" size={18} />;
    }
  };

  const activeProj: Project = PROJECTS[selectedProjIndex];

  return (
    <div className="bg-[var(--bg-panel)] border border-[var(--card-border)] rounded-sm p-6 relative overflow-hidden transition-all duration-500 hover:border-[var(--color-coral)]/30">
      
      {/* 3D background grid effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.04),transparent_70%)] pointer-events-none" />
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" 
        style={{ perspective: '500px', transform: 'rotateX(60deg) translateY(-200px)' }}
      />

      {/* Title & Controller Ribbon */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-[var(--line)] pb-5 mb-8 relative z-20">
        <div>
          <span className="eyebrow inline-flex items-center gap-1.5">
            <Rotate3d size={12} className="animate-spin-slow text-[var(--color-coral)]" />
            <span>STUDIO ADDITION — 3D PERSPECTIVE ENVIRONMENT</span>
          </span>
          <h3 className="text-2xl text-[var(--text)] font-extrabold tracking-tight">
            Holographic Project Deck
          </h3>
          <p className="text-xs text-[var(--text-dim)] mt-1 max-w-xl font-sans">
            Explore Divya's creations mapped onto a dimensional space. Click tabs to project, drag/hover or adjust controls to rotate, and click inside the 3D grid cards.
          </p>
        </div>

        {/* Controllers */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Preset Buttons */}
          <div className="flex bg-[var(--bg)] border border-[var(--card-border)] rounded-sm p-1 gap-1 text-[9px] font-mono font-bold uppercase">
            {(['deck', 'carousel', 'bento'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setViewMode(mode);
                  setIsAutoSpin(mode === 'carousel');
                  if (mode === 'deck') { setRotationX(15); setRotationY(-20); }
                  if (mode === 'bento') { setRotationX(0); setRotationY(0); }
                }}
                className={`px-2 py-1 rounded-xs transition-colors cursor-pointer ${viewMode === mode ? 'bg-[var(--color-coral)] text-white' : 'text-[var(--text-dim)] hover:text-[var(--text)]'}`}
              >
                {mode} VIEW
              </button>
            ))}
          </div>

          {/* Auto Spin Toggle */}
          <button
            onClick={() => setIsAutoSpin(!isAutoSpin)}
            className={`px-3 py-1.5 border border-[var(--card-border)] text-[9px] font-mono font-bold tracking-wider rounded-sm flex items-center gap-1.5 transition-all cursor-pointer ${isAutoSpin ? 'bg-[var(--color-teal)]/15 border-[var(--color-teal)] text-[var(--color-teal)]' : 'bg-[var(--bg)] text-[var(--text-dim)] hover:text-[var(--text)]'}`}
          >
            <Sparkles size={11} className={isAutoSpin ? 'animate-pulse' : ''} />
            <span>AUTO-SPIN: {isAutoSpin ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start relative z-20">
        
        {/* LEFT COLUMN: THE 3D CANVAS */}
        <div className="flex flex-col gap-4">
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full aspect-[4/3] md:aspect-[16/10] bg-[var(--bg)] border border-[var(--card-border)] rounded-sm flex items-center justify-center overflow-hidden relative cursor-grab active:cursor-grabbing group select-none shadow-inner"
            style={{ perspective: `${perspective}px` }}
          >
            {/* Ambient Scanline Grid overlay */}
            <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-20" />
            <div className="absolute top-3 left-4 font-mono text-[9px] text-gray-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-coral)] animate-ping" />
              <span>PROJECTION: {viewMode.toUpperCase()} | RX: {Math.round(rotationX)}° RY: {Math.round(rotationY)}°</span>
            </div>

            {/* Instruction tooltip when auto-spin is on */}
            {isAutoSpin && (
              <div className="absolute bottom-4 right-4 bg-slate-900/80 border border-slate-700 rounded-sm px-2.5 py-1 text-[8px] font-mono text-slate-300 pointer-events-none flex items-center gap-1.5">
                <MousePointerClick size={10} className="text-[var(--color-coral)]" />
                <span>TOGGLE AUTO-SPIN OFF TO DRAG ROTATE</span>
              </div>
            )}

            {/* THE 3D CARD WRAPPER */}
            <div 
              className="relative w-full max-w-[340px] md:max-w-[440px] transition-transform duration-200 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
              }}
            >
              {/* DECK VIEW: Overlaying stacked Cards with 3D offset */}
              {viewMode === 'deck' && (
                <div className="relative aspect-[1.6] w-full" style={{ transformStyle: 'preserve-3d' }}>
                  {PROJECTS.map((proj, idx) => {
                    const isSelected = selectedProjIndex === idx;
                    const offsetZ = isSelected ? 40 : (idx - selectedProjIndex) * -20;
                    const translateY = isSelected ? -20 : (idx - selectedProjIndex) * 10;
                    const opacity = isSelected ? 1 : Math.max(0.15, 1 - Math.abs(idx - selectedProjIndex) * 0.3);
                    const pointerEvents = isSelected ? 'auto' : 'none';

                    return (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedProjIndex(idx)}
                        className={`absolute inset-0 bg-[var(--card-bg)] border rounded-sm p-5 md:p-6 transition-all duration-500 flex flex-col justify-between shadow-2xl ${isSelected ? 'border-[var(--color-coral)] shadow-[var(--color-coral)]/15' : 'border-[var(--card-border)] hover:border-[var(--color-teal)]/45'}`}
                        style={{
                          transform: `translateZ(${offsetZ}px) translateY(${translateY}px)`,
                          opacity: opacity,
                          pointerEvents: pointerEvents,
                          transformStyle: 'preserve-3d',
                          cursor: 'pointer'
                        }}
                      >
                        {/* 3D Depth Level Layer 1: Header */}
                        <div className="flex justify-between items-start" style={{ transform: 'translateZ(15px)', transformStyle: 'preserve-3d' }}>
                          <div className="flex items-center gap-2">
                            {getProjectIcon(proj.category)}
                            <span className="font-mono text-[9px] text-[var(--text-dim)] font-bold tracking-widest uppercase">{proj.category} build</span>
                          </div>
                          <span className="font-mono text-[10px] text-gray-500 font-bold">0{idx + 1}</span>
                        </div>

                        {/* 3D Depth Level Layer 2: Core info */}
                        <div className="my-3" style={{ transform: 'translateZ(25px)', transformStyle: 'preserve-3d' }}>
                          <h4 className="text-base md:text-lg text-[var(--text)] font-extrabold tracking-tight uppercase mb-1">{proj.title}</h4>
                          <p className="text-[10px] md:text-xs text-[var(--text-dim)] leading-relaxed line-clamp-2">{proj.description}</p>
                        </div>

                        {/* 3D Depth Level Layer 3: Tags */}
                        <div className="flex flex-wrap gap-1 border-t border-[var(--line)] pt-3" style={{ transform: 'translateZ(10px)' }}>
                          {proj.tags.map(t => (
                            <span key={t} className="text-[8px] font-mono border border-[var(--card-border)] bg-[var(--bg)] px-1.5 py-0.5 text-gray-400 uppercase rounded-2xs">{t}</span>
                          ))}
                        </div>

                        {/* Scanline glow effect only on active card */}
                        {isSelected && (
                          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-coral)]/5 via-transparent to-transparent pointer-events-none rounded-sm" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CAROUSEL VIEW: Ring arrangement */}
              {viewMode === 'carousel' && (
                <div className="relative aspect-[1.6] w-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
                  {PROJECTS.map((proj, idx) => {
                    const total = PROJECTS.length;
                    const angle = (idx * (360 / total));
                    const radius = 220; // radial distance
                    const isSelected = selectedProjIndex === idx;

                    return (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedProjIndex(idx)}
                        className={`absolute w-[240px] md:w-[280px] bg-[var(--card-bg)] border rounded-sm p-4 text-left transition-all duration-300 ${isSelected ? 'border-[var(--color-coral)] scale-110 ring-1 ring-[var(--color-coral)]/20' : 'border-[var(--card-border)] opacity-40 hover:opacity-80'}`}
                        style={{
                          transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                          transformStyle: 'preserve-3d',
                          cursor: 'pointer'
                        }}
                      >
                        <div className="flex justify-between items-center mb-2" style={{ transform: 'translateZ(10px)' }}>
                          <span className="font-mono text-[8px] text-[var(--text-dim)] font-bold tracking-widest uppercase">{proj.category}</span>
                          {getProjectIcon(proj.category)}
                        </div>
                        <h4 className="text-xs md:text-sm text-[var(--text)] font-extrabold tracking-tight uppercase truncate">{proj.title}</h4>
                        <p className="text-[9px] md:text-[10px] text-[var(--text-dim)] leading-relaxed line-clamp-1 mt-1 mb-2">{proj.description}</p>
                        <div className="flex flex-wrap gap-1 text-[8px] font-mono text-gray-500">
                          {proj.tags.slice(0, 2).map(t => <span key={t}>#{t}</span>)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* BENTO VIEW: Flat 2D layout in 3D projection space */}
              {viewMode === 'bento' && (
                <div className="grid grid-cols-2 gap-3" style={{ transformStyle: 'preserve-3d' }}>
                  {PROJECTS.map((proj, idx) => {
                    const isSelected = selectedProjIndex === idx;
                    return (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedProjIndex(idx)}
                        className={`bg-[var(--card-bg)] border p-3.5 rounded-sm text-left transition-all duration-300 cursor-pointer ${isSelected ? 'border-[var(--color-coral)] bg-[var(--color-coral)]/5 ring-1 ring-[var(--color-coral)]/10 translate-y-[-4px]' : 'border-[var(--card-border)] hover:border-[var(--color-teal)]/30'}`}
                        style={{
                          transform: isSelected ? 'translateZ(15px)' : 'translateZ(0px)',
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-mono text-[8px] text-[var(--text-dim)] font-bold">{proj.category.toUpperCase()}</span>
                          {getProjectIcon(proj.category)}
                        </div>
                        <h4 className="text-xs font-bold text-[var(--text)] uppercase truncate">{proj.title}</h4>
                        <p className="text-[9px] text-[var(--text-dim)] line-clamp-2 mt-1">{proj.description}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Perspective adjust sliders */}
          <div className="flex flex-wrap items-center gap-4 bg-[var(--bg)] border border-[var(--card-border)] rounded-sm p-3.5 text-[10px] font-mono text-[var(--text-dim)] relative z-20">
            <span className="font-bold text-[var(--text)] shrink-0">MANUAL SLIDERS:</span>
            
            <div className="flex items-center gap-2 flex-1 min-w-[120px]">
              <span>RX:</span>
              <input 
                type="range" 
                min="-60" 
                max="60" 
                value={Math.round(rotationX)}
                onChange={(e) => { setIsAutoSpin(false); setRotationX(Number(e.target.value)); }}
                className="w-full accent-[var(--color-coral)] h-1 bg-[var(--card-border)] rounded-sm appearance-none"
              />
            </div>

            <div className="flex items-center gap-2 flex-1 min-w-[120px]">
              <span>RY:</span>
              <input 
                type="range" 
                min="-180" 
                max="180" 
                value={Math.round(rotationY)}
                onChange={(e) => { setIsAutoSpin(false); setRotationY(Number(e.target.value)); }}
                className="w-full accent-[var(--color-coral)] h-1 bg-[var(--card-border)] rounded-sm appearance-none"
              />
            </div>

            <div className="flex items-center gap-2 flex-1 min-w-[120px]">
              <span>ZOOM:</span>
              <input 
                type="range" 
                min="600" 
                max="1800" 
                value={perspective}
                onChange={(e) => setPerspective(Number(e.target.value))}
                className="w-full accent-[var(--color-teal)] h-1 bg-[var(--card-border)] rounded-sm appearance-none"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DATA READOUT PANEL */}
        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-sm p-5 md:p-6 flex flex-col justify-between h-full min-h-[420px] relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[var(--color-coral)]/5 to-transparent pointer-events-none" />
          
          <div>
            {/* Header metadata */}
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4 font-mono text-[9px] text-[var(--text-dim)]">
              <span>HOLOMETRY SOURCE FILE</span>
              <span className="text-[var(--color-teal)] font-bold">PROJECT_0{selectedProjIndex + 1}.LOG</span>
            </div>

            {/* Title / Description */}
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-[var(--bg)] border border-[var(--card-border)] rounded-sm mt-1 shrink-0">
                {getProjectIcon(activeProj.category)}
              </div>
              <div>
                <h4 className="text-lg text-[var(--text)] font-extrabold tracking-tight uppercase leading-tight">{activeProj.title}</h4>
                <span className="font-mono text-[9px] text-[var(--color-coral)] font-bold uppercase tracking-wider">{activeProj.category} platform release</span>
              </div>
            </div>

            <p className="font-sans text-xs text-[var(--text-dim)] leading-relaxed mb-4 border-l-2 border-[var(--color-teal)]/25 pl-3">
              {activeProj.overview || activeProj.description}
            </p>

            {/* Dynamic project info tabs / specs */}
            <div className="space-y-3.5 my-5 text-xs">
              {activeProj.objective && (
                <div>
                  <span className="font-mono text-[8.5px] font-bold text-gray-500 uppercase tracking-widest block mb-0.5">OBJECTIVE DESIGN METRIC</span>
                  <p className="text-[11px] text-[var(--text)] leading-relaxed font-sans">{activeProj.objective}</p>
                </div>
              )}

              {activeProj.features && (
                <div>
                  <span className="font-mono text-[8.5px] font-bold text-gray-500 uppercase tracking-widest block mb-1">KEY FEATURES ({activeProj.features.length})</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {activeProj.features.slice(0, 6).map((f, i) => (
                      <div key={i} className="flex items-start gap-1 text-[10px] text-[var(--text-dim)]">
                        <span className="text-[var(--color-teal)] font-bold shrink-0">&raquo;</span>
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProj.designProcess && (
                <div>
                  <span className="font-mono text-[8.5px] font-bold text-gray-500 uppercase tracking-widest block mb-1">DESIGN THINKING PROCESS</span>
                  <div className="flex flex-wrap items-center gap-1 font-mono text-[9px] text-[var(--text-dim)]">
                    {activeProj.designProcess.map((step, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <span className="bg-[var(--bg)] border border-[var(--card-border)] px-1.5 py-0.5 rounded-sm">{step}</span>
                        {i < activeProj.designProcess!.length - 1 && <ChevronRight size={10} className="text-gray-600" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProj.workflow && (
                <div>
                  <span className="font-mono text-[8.5px] font-bold text-gray-500 uppercase tracking-widest block mb-1">ML ALGORITHM WORKFLOW</span>
                  <div className="flex flex-wrap items-center gap-1 font-mono text-[9px] text-[var(--text-dim)]">
                    {activeProj.workflow.map((step, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <span className="bg-red-500/5 border border-red-500/15 text-red-500 px-1.5 py-0.5 rounded-sm">{step}</span>
                        {i < activeProj.workflow!.length - 1 && <ChevronRight size={10} className="text-gray-600" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProj.challenges && (
                <div>
                  <span className="font-mono text-[8.5px] font-bold text-gray-500 uppercase tracking-widest block mb-1">CHALLENGES SOLVED</span>
                  <p className="text-[10px] text-[var(--text-dim)] leading-relaxed italic">&quot;{activeProj.challenges[0]}&quot;</p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom active navigator */}
          <div className="flex justify-between items-center border-t border-[var(--line)] pt-4 mt-6">
            <span className="font-mono text-[9px] text-gray-500">ACTIVE COMPONENT</span>
            <div className="flex gap-1">
              {PROJECTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedProjIndex(idx)}
                  className={`w-4 h-1.5 rounded-3xs cursor-pointer transition-all duration-300 ${idx === selectedProjIndex ? 'bg-[var(--color-coral)] w-8' : 'bg-[var(--card-border)] hover:bg-[var(--text-dim)]'}`}
                  aria-label={`Go to project ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
