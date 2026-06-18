/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AuraResponse, ScanProfile } from '../types';
import { Sparkles, Sliders, Shield, Brain, Heart, Loader2, ArrowRight, RotateCcw, Zap } from 'lucide-react';

interface AuraScannerProps {
  onAuraDetected: (aura: AuraResponse) => void;
}

export default function AuraScanner({ onAuraDetected }: AuraScannerProps) {
  // Slider states ranging from 0 to 100
  const [profile, setProfile] = useState<ScanProfile>({
    vibe: 50,
    intellect: 50,
    entropy: 50,
    rhythm: 50,
  });

  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState('');
  const [result, setResult] = useState<AuraResponse | null>(null);

  const handleSliderChange = (param: keyof ScanProfile, value: number) => {
    setProfile((prev) => ({ ...prev, [param]: value }));
  };

  const runScanningSimulation = async () => {
    setLoading(true);
    setResult(null);

    const stages = [
      'Establishing sensory link...',
      'Mapping neural synapses...',
      'Reading thermal heart frequencies...',
      'Calibrating somatic wavelengths...',
      'Synthesizing bio-aura spectrum...',
    ];

    // Staggered simulation stages for delightful suspense
    for (let i = 0; i < stages.length; i++) {
      setStage(stages[i]);
      await new Promise((resolve) => setTimeout(resolve, 850));
    }

    try {
      const response = await fetch('/api/generate-aura', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data: AuraResponse = await response.json();
      setResult(data);
      onAuraDetected(data); // Propagate up to central state so Soundscape can synchronize frequency!
    } catch (error) {
      console.error('Aura scanner failed:', error);
    } finally {
      setLoading(false);
      setStage('');
    }
  };

  const handleReset = () => {
    setResult(null);
    setProfile({ vibe: 50, intellect: 50, entropy: 50, rhythm: 50 });
  };

  return (
    <section id="scanner-section" className="relative py-32 bg-obsidian-950 border-b border-white/5 overflow-hidden">
      
      {/* Background visual components */}
      <div className="absolute top-[30%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-violet-950/10 blur-[180px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-cyan-950/10 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
            <Sparkles style={{ width: '10px', height: '10px' }} />
            <span>AI Neuro-Diagnosis Module</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-none">
            Calibrate Your Inner<br />
            <span className="italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400">
              synesthetic resonance
            </span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
            Adjust the sensory sliders to represent your current emotional wavelength. Our system communicates with Gemini models server-side to compose a tailored synesthetic profile.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sliders Control Panel */}
          <div className="lg:col-span-6 space-y-8 p-8 md:p-10 rounded-[2rem] glass-card shadow-2xl relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent pointer-events-none" />

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2.5">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span className="font-display font-light text-sm text-white">Somatic Calibration Panel</span>
              </div>
              <span className="font-mono text-[10px] text-neutral-500 uppercase">Input Node [v1.0]</span>
            </div>

            {/* Slider 1: Vibe */}
            <div className="space-y-3 relative group">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-neutral-300">Aesthetic Vibe</span>
                <span className="font-mono text-[10px] text-cyan-400">{profile.vibe}%</span>
              </div>
              <input
                type="range"
                value={profile.vibe}
                onChange={(e) => handleSliderChange('vibe', parseInt(e.target.value))}
                min="0"
                max="100"
                disabled={loading || !!result}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                <span>Ethereal / Light</span>
                <span>Mystic / Cryptic</span>
              </div>
            </div>

            {/* Slider 2: Intellect */}
            <div className="space-y-3 relative group">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-neutral-300">Neural Orientation</span>
                <span className="font-mono text-[10px] text-indigo-400">{profile.intellect}%</span>
              </div>
              <input
                type="range"
                value={profile.intellect}
                onChange={(e) => handleSliderChange('intellect', parseInt(e.target.value))}
                min="0"
                max="100"
                disabled={loading || !!result}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                <span>Structured / Logical</span>
                <span>Creative / Abstract</span>
              </div>
            </div>

            {/* Slider 3: Entropy */}
            <div className="space-y-3 relative group">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-neutral-300">Entropy Balance</span>
                <span className="font-mono text-[10px] text-violet-400">{profile.entropy}%</span>
              </div>
              <input
                type="range"
                value={profile.entropy}
                onChange={(e) => handleSliderChange('entropy', parseInt(e.target.value))}
                min="0"
                max="100"
                disabled={loading || !!result}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                <span>Tranquil / Ordered</span>
                <span>Turbulent / Evolving</span>
              </div>
            </div>

            {/* Slider 4: Rhythm */}
            <div className="space-y-3 relative group">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-neutral-300">Temporal Rhythm</span>
                <span className="font-mono text-[10px] text-pink-400">{profile.rhythm}%</span>
              </div>
              <input
                type="range"
                value={profile.rhythm}
                onChange={(e) => handleSliderChange('rhythm', parseInt(e.target.value))}
                min="0"
                max="100"
                disabled={loading || !!result}
                className="opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                <span>Slow / Atmospheric</span>
                <span>Rapid / Pulsing</span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4">
              {!result ? (
                <button
                  disabled={loading}
                  onClick={runScanningSimulation}
                  className="w-full py-4.5 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 font-bold text-xs text-white tracking-widest uppercase hover:opacity-95 disabled:opacity-40 transition-all flex items-center justify-center space-x-3 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span className="normal-case tracking-wider text-neutral-100">{stage}</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-white" />
                      <span>ACTIVATE SYNAPSE SCANNER</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="w-full py-4.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-xs tracking-widest uppercase border border-white/10 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET ANALYSIS ENGINE</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Results Display and Visual Aura Blob */}
          <div className="lg:col-span-6 h-full flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 rounded-[2rem] border border-dashed border-white/10 text-center space-y-4"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <Sliders className="w-8 h-8 opacity-65" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-[8px] font-mono text-cyan-400 animate-pulse">!</div>
                  </div>
                  <div className="space-y-1.5 max-w-sm">
                    <h3 className="font-display font-light text-base text-white">Diagnostics Offline</h3>
                    <p className="text-neutral-500 text-xs leading-relaxed font-light">
                      Please adjust the somatic sliders to your spiritual wavelength and strike the scanner trigger. The synthesized wave profiles are loaded directly.
                    </p>
                  </div>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center space-y-8"
                >
                  {/* Dynamic Abstract Calibration Animation */}
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-indigo-500/10 border-t-indigo-400/80 animate-spin" />
                    <div className="absolute inset-4 rounded-full border border-cyan-500/5 border-b-cyan-400/60 animate-spin [animation-duration:3s]" />
                    <div className="absolute inset-8 rounded-full border border-dashed border-neutral-500/15 animate-ping [animation-duration:2s]" />
                    <Sliders className="w-7 h-7 text-white opacity-40 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[#94A3B8]">Mapping Somatic Wavelength</p>
                    <p className="font-display font-medium text-sm text-indigo-300 animate-pulse">{stage}</p>
                  </div>
                </motion.div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {/* Result Card */}
                  <div className="p-8 rounded-2xl liquid-glass border border-white/10 shadow-2xl relative overflow-hidden">
                    
                    {/* Real Color Aura Wave (Liquid Aura Circle) */}
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-6 pb-6 border-b border-white/5">
                      
                      {/* Interactive glowing visual wave representation */}
                      <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center rounded-full overflow-visible">
                        <div
                          className="absolute w-28 h-28 rounded-full blur-[24px] opacity-80 animate-pulse"
                          style={{
                            background: `linear-gradient(135deg, ${result.colors[0]} 0%, ${result.colors[1]} 50%, ${result.colors[2]} 100%)`
                          }}
                        />
                        <div
                          className="w-24 h-24 rounded-full relative z-10 animate-aurora-slow border border-white/10 flex items-center justify-center shadow-lg"
                          style={{
                            background: `linear-gradient(135deg, ${result.colors[0]} 0%, ${result.colors[1]} 50%, ${result.colors[2]} 100%)`
                          }}
                        >
                          <span className="font-mono text-xs font-black tracking-widest text-white drop-shadow-md">
                            {result.energyCode}
                          </span>
                        </div>
                      </div>

                      {/* Header Specs */}
                      <div className="text-center md:text-left space-y-2">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[9px] text-[#A1A1AA] uppercase tracking-wider">
                            Resonance Alignment: {result.resonanceMetric}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 font-mono text-[9px] text-emerald-400">
                            FSC: {result.soundFrequency} Hz
                          </span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-white tracking-tight leading-none">
                          {result.name}
                        </h3>
                        <p className="font-display italic text-xs text-indigo-400 font-semibold">{result.title}</p>
                      </div>
                    </div>

                    {/* Poetic Description */}
                    <div className="space-y-4">
                      <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
                        {result.description}
                      </p>

                      {/* Insights List */}
                      <div className="pt-4 border-t border-white/5 space-y-3">
                        <p className="font-mono text-[8px] uppercase tracking-widest text-[#71717A] font-bold">Mindfulness Activations</p>
                        {result.insights.map((insight, idx) => (
                          <div key={idx} className="flex items-start space-x-3 text-xs text-neutral-400">
                            <span className="font-mono text-[10px] text-indigo-400 mt-0.5">0{idx + 1}.</span>
                            <p className="font-light leading-relaxed">{insight}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Synced with Audio Indicator */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/15 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping" />
                      <div>
                        <p className="text-[10px] font-mono tracking-widest text-[#94A3B8] uppercase">Neural Frequency Integrated</p>
                        <p className="text-xs text-white mt-0.5 font-medium">Auto-tuned Synthesizer: {result.soundFrequency} Hz</p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-indigo-300 uppercase tracking-wider flex items-center space-x-1.5">
                      <span>SYNCED</span>
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
