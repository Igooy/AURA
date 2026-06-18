/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowUp, Mail, ShieldAlert, Cpu } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export default function Footer({ onBackToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="relative bg-obsidian-950 border-t border-white/5 pt-20 pb-12 overflow-hidden select-none">
      
      {/* Tiny Background Glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-indigo-900/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Upper Column Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Signature Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={onBackToTop}>
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-violet-500 p-[1px]">
                <div className="w-full h-full rounded-full bg-obsidian-950 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <span className="font-display text-base font-bold tracking-widest text-white">
                A U R A
              </span>
            </div>
            <p className="max-w-sm text-neutral-400 text-xs font-light leading-relaxed tracking-wide">
              The world's premium sensory-conduction hardware ecosystem aligning circadian parameters, acoustic frequencies, and ambient light.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-[10px] font-mono text-neutral-500 tracking-wider flex items-center space-x-1.5 uppercase">
                <Cpu style={{ width: '10px', height: '10px' }} />
                <span>Node 3000 Global</span>
              </span>
            </div>
          </div>

          {/* Quick Nav Columns */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-300 font-bold">Research Sections</p>
            <ul className="space-y-2.5">
              <li>
                <a href="#hero-section" className="text-xs text-neutral-400 hover:text-white transition-colors font-light">
                  Hardware Ecosystem
                </a>
              </li>
              <li>
                <a href="#products-section" className="text-xs text-neutral-400 hover:text-white transition-colors font-light">
                  Sensory Wearable Pods
                </a>
              </li>
              <li>
                <a href="#scanner-section" className="text-xs text-neutral-400 hover:text-white transition-colors font-light">
                  Synapse Calibrations
                </a>
              </li>
              <li>
                <a href="#soundscape-section" className="text-xs text-neutral-400 hover:text-white transition-colors font-light">
                  Acoustic Synthesizer
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-300 font-bold">Somatic Inquiry</p>
            <div className="flex flex-col space-y-3">
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Subscribe to our quarterly tactile catalog to discover upcoming bio-optic and somatic wave developments.
              </p>
              <div className="relative flex items-center w-full max-w-sm">
                <input
                  type="email"
                  placeholder="enter email signature..."
                  className="w-full bg-white/5 border border-white/5 focus:border-white/10 rounded-xl px-4 py-3 text-xs placeholder-neutral-500 text-white font-mono focus:outline-none transition-all pr-12 text-left"
                />
                <button className="absolute right-1.5 p-2 rounded-lg bg-white text-obsidian-950 font-bold hover:bg-neutral-100 transition-all">
                  <Mail className="w-3 h-3 text-obsidian-950" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Lower System Metas and legal columns */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-6 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
            <span>&copy; {currentYear} AURA Wear, Inc.</span>
            <span>Made in Studio</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToTop}
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-neutral-400 hover:text-white transition-all flex items-center justify-center cursor-pointer active:scale-95"
              title="Return to topmost node"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
