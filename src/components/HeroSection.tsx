/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, ArrowRight, CornerDownRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onDiagnoseClick: () => void;
}

export default function HeroSection({ onExploreClick, onDiagnoseClick }: HeroSectionProps) {
  // Mouse tracking system for interactive background ambient highlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 220, mass: 1 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x - 200); // offset to center the 400px glow
    mouseY.set(y - 200);
  };

  const handleMouseLeave = () => {
    // Return glow to center gently
    mouseX.set(window.innerWidth / 2 - 200);
    mouseY.set(window.innerHeight / 3 - 200);
  };

  return (
    <section
      id="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-32 pb-24 flex items-center justify-center overflow-hidden bg-obsidian-950 px-6 select-none"
    >
      {/* Background Huge Watermark Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-[0.03] select-none pointer-events-none w-full text-center">
        <h1 className="text-huge font-black italic tracking-tighter text-[#F5F5F0]">AURA</h1>
      </div>

      {/* Dynamic Cursor-Responsive Ambient Lighting Blob */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none z-10"
        style={{
          left: glowX,
          top: glowY,
        }}
      />

      {/* Decorative Synesthetic Orb */}
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-700/5 blur-[160px] pointer-events-none animate-aurora-slow" />
      <div className="absolute -top-40 right-10 w-[450px] h-[450px] rounded-full bg-cyan-700/5 blur-[140px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Editorial Text Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] uppercase tracking-[0.5em] text-violet-400 font-bold mb-2">
              Synesthetic Cognitive Wear Block V.I
            </p>
          </motion.div>

          <div className="space-y-4">
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-light leading-[0.9] tracking-tight mb-8 text-white">
              Unify Your <span className="font-semibold">Senses</span>.<br />
              <span className="italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400">
                tune your aura
              </span>
            </h1>
            <p className="max-w-xl text-neutral-400 text-sm sm:text-base font-light leading-relaxed tracking-wide">
              Welcome to the AURA ecosystem—the world's first collection of neuro-sensory wear compiling light frequencies, sound architecture, and tactile response into a unified biological design.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-4">
            <button
              onClick={onDiagnoseClick}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 text-white font-semibold text-xs tracking-wider uppercase hover:shadow-lg hover:shadow-indigo-500/10 active:scale-95 transition-all text-center"
            >
              Begin Aura Diagnosis
            </button>
            <button
              onClick={onExploreClick}
              className="glass-card px-8 py-4 rounded-full text-white font-semibold text-xs tracking-wider uppercase hover:bg-white hover:text-black transition-all flex items-center justify-center space-x-2"
            >
              <span>Explore Wearables</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Aesthetic parameters layout */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 w-full max-w-lg">
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <CornerDownRight className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Wavelength</span>
              </div>
              <p className="font-serif italic text-lg text-white">428–680 nm</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <CornerDownRight className="w-3.5 h-3.5 text-indigo-400" />
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Resonance</span>
              </div>
              <p className="font-serif italic text-lg text-white">Neural 1:1</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-1">
                <CornerDownRight className="w-3.5 h-3.5 text-violet-400" />
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">Synthesis</span>
              </div>
              <p className="font-serif italic text-lg text-white">Real-Time</p>
            </div>
          </div>
        </div>

        {/* Floating Liquid Glass Graphic Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center h-[350px] sm:h-[450px]">
          {/* Framed glass layout of generated luxury background artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full rounded-2xl overflow-hidden relative border border-white/10 p-[1.5px] shadow-2xl group"
          >
            <div className="absolute inset-0 bg-neutral-950/30 z-10 mix-blend-overlay group-hover:opacity-20 transition-opacity duration-700" />
            <img
              src="/src/assets/images/aura_hero_light_1781813055940.jpg"
              alt="Synesthetic liquid glass waves and ambient violet/cyan illumination"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-1000 scale-102 group-hover:scale-105"
            />
            
            {/* Overlay Glass Panel (Floating UI element trend) */}
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl liquid-glass border border-white/10 z-20 flex items-center justify-between pointer-events-auto shadow-xl">
              <div>
                <p className="text-[9px] font-mono tracking-widest text-[#B3BFC9] uppercase">Active Matrix</p>
                <p className="font-display font-extrabold text-sm text-white mt-1">SYNESTHETIC ENGINE LIVE</p>
              </div>
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-cyan-400/10 border border-cyan-400/30">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
