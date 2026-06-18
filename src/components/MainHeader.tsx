/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, Radio, Cpu, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavClick: (section: string) => void;
  activeSection: string;
}

export default function MainHeader({ onNavClick, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Ecosystem', icon: Cpu },
    { id: 'products', label: 'Sensory Wear', icon: Smartphone },
    { id: 'scanner', label: 'Aura Sync', icon: Sparkles },
    { id: 'soundscape', label: 'Soundscape', icon: Radio },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setMenuOpen(false);
  };

  return (
    <motion.header
      id="main-header"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 md:left-16 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-obsidian-950/70 backdrop-blur-md border-b border-white/5 magnet-shadow'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => handleItemClick('hero')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-violet-500 p-[1.5px] overflow-hidden group-hover:rotate-180 transition-all duration-700">
            <div className="w-full h-full rounded-full bg-obsidian-950 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <span className="font-display text-lg font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 group-hover:text-white transition-colors">
            A U R A
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 p-1 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="relative px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-colors flex items-center space-x-2"
                style={{
                  color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.6)',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBG"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white/10 rounded-full"
                    style={{ border: '1px solid rgba(255, 255, 255, 0.05)' }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 transition-transform ${isActive ? 'rotate-12 scale-110' : 'opacity-70'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Live Pulse Indicator / Action Button */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono font-medium tracking-wider text-emerald-400 uppercase">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Engaged</span>
          </div>
          <button
            onClick={() => handleItemClick('scanner')}
            className="px-5 py-2 rounded-full bg-white text-obsidian-950 text-xs font-semibold tracking-wide hover:bg-white/90 active:scale-95 transition-all shadow-lg shadow-white/5 active:shadow-none"
          >
            Aura Scanner
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10"
        >
          <div className="w-5 h-4 flex flex-col justify-between items-end">
            <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`w-3 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute top-full left-0 w-full bg-obsidian-900 border-b border-white/5 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`flex items-center space-x-3 p-3 rounded-xl transition-all text-sm font-medium ${
                      isActive
                        ? 'bg-white/10 text-white border-l-2 border-indigo-500 pl-4'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <div className="pt-4 border-t border-white/5 flex flex-col space-y-3">
                <div className="flex items-center justify-between px-3">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">SYSTEMS</span>
                  <div className="flex items-center space-x-2 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono tracking-wider text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>ONLINE</span>
                  </div>
                </div>
                <button
                  onClick={() => handleItemClick('scanner')}
                  className="w-full py-3 rounded-xl bg-white text-obsidian-950 font-bold text-xs tracking-wider"
                >
                  ACTIVATE AURA SYNC
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
