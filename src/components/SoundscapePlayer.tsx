/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, Pause, RefreshCw, AudioLines, Radio, Info } from 'lucide-react';

interface SoundscapePlayerProps {
  activeFrequency: number;
}

export default function SoundscapePlayer({ activeFrequency }: SoundscapePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50); // 0 to 100
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [breathSeconds, setBreathSeconds] = useState(4);

  // Web Audio refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const modulatorRef = useRef<OscillatorNode | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Canvas visualizer refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Dynamic breathing cycle simulation (4s inhale, 4s hold, 4s exhale, 4s rest)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const runBreathCycle = () => {
      setBreathPhase((prev) => {
        switch (prev) {
          case 'Inhale':
            setBreathSeconds(4);
            return 'Hold';
          case 'Hold':
            setBreathSeconds(4);
            return 'Exhale';
          case 'Exhale':
            setBreathSeconds(4);
            return 'Rest';
          case 'Rest':
            setBreathSeconds(4);
            return 'Inhale';
          default:
            return 'Inhale';
        }
      });
    };

    timer = setInterval(() => {
      setBreathSeconds((secs) => {
        if (secs <= 1) {
          runBreathCycle();
          return 4;
        }
        return secs - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Update frequency dynamically if it changes inside scanner result
  useEffect(() => {
    if (isPlaying && oscillatorRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      oscillatorRef.current.frequency.setValueAtTime(activeFrequency, now);
    }
  }, [activeFrequency, isPlaying]);

  // Web Audio Synthesizer Controls
  const startSynthesizing = () => {
    try {
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
        setIsPlaying(true);
        drawVisuals();
        return;
      }

      // Create Web Audio instances
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      // Primary deep drone oscillator
      const osc = ctx.createOscillator();
      osc.type = 'triangle'; // triangle has soft, meditative harmonics
      osc.frequency.setValueAtTime(activeFrequency, ctx.currentTime);

      // Low frequency modulator to create organic swell / breathing soundscapes
      const mod = ctx.createOscillator();
      mod.type = 'sine';
      mod.frequency.setValueAtTime(0.12, ctx.currentTime); // very slow 0.12Hz swell

      const modGain = ctx.createGain();
      modGain.gain.setValueAtTime(3.5, ctx.currentTime); // modulate pitch by 3.5Hz

      // Connect modulator to oscillator frequency
      mod.connect(modGain);
      modGain.connect(osc.frequency);

      // Creative high frequency ambient hum (perfect octave resonance)
      const overOsc = ctx.createOscillator();
      overOsc.type = 'sine';
      overOsc.frequency.setValueAtTime(activeFrequency * 2, ctx.currentTime);
      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.04, ctx.currentTime); // very quiet high octave shimmer
      overOsc.connect(overGain);

      // Analyser for drawing gorgeous canvas responsive wave loops
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      // Master gain node
      const masterGain = ctx.createGain();
      const scaledVolume = (volume / 100) * 0.22; // max comfortable level is 22%
      masterGain.gain.setValueAtTime(scaledVolume, ctx.currentTime);
      mainGainRef.current = masterGain;

      // Connections
      osc.connect(masterGain);
      overGain.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      // Start oscillators
      osc.start();
      mod.start();
      overOsc.start();

      oscillatorRef.current = osc;
      modulatorRef.current = mod;

      setIsPlaying(true);
      drawVisuals();
    } catch (err) {
      console.error('Web Audio Synth initialization failure:', err);
    }
  };

  const stopSynthesizing = () => {
    if (audioCtxRef.current) {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  };

  const handleVolumeChange = (newVal: number) => {
    setVolume(newVal);
    if (mainGainRef.current && audioCtxRef.current) {
      const scaledVal = (newVal / 100) * 0.22;
      mainGainRef.current.gain.setValueAtTime(scaledVal, audioCtxRef.current.currentTime);
    }
  };

  // Draw smooth HTML5 canvas wave visualizers matching ambient theme
  const drawVisuals = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth * window.devicePixelRatio;
        canvas.height = 140 * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };
    
    resizeCanvas();

    const draw = () => {
      animationFrameRef.current = requestAnimationFrame(draw);

      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      ctx.clearRect(0, 0, width, height);

      if (analyser && isPlaying) {
        analyser.getByteTimeDomainData(dataArray);
      } else {
        // Flat line animation when audio is paused
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = 128;
        }
      }

      ctx.lineWidth = 1.8;
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.65)'; // light indigo
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        // Introduce small creative wave wobble for visual interest even when flat
        const amplitude = isPlaying ? (dataArray[i] / 128.0) : (1.0 + Math.sin(Date.now() / 300 + i / 6) * 0.04);
        const y = (amplitude * height) / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Mirror soft glowing visual layer shadow
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.15)'; // soft cyan blur glow
      ctx.lineWidth = 4;
      ctx.stroke();
    };

    draw();
  };

  // Trigger draw once on mount so it shows static clean baseline
  useEffect(() => {
    drawVisuals();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <section id="soundscape-section" className="relative py-32 bg-obsidian-900 border-t border-white/5 overflow-hidden">
      
      {/* Decorative Gradient Accents */}
      <div className="absolute top-[30%] right-[-10%] w-[450px] h-[450px] rounded-full bg-violet-800/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-cyan-800/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Breathing Guide Wheel Column */}
        <div className="lg:col-span-5 flex flex-col items-center text-center space-y-6">
          <div className="relative w-64 h-64 flex items-center justify-center">
            
            {/* Animated breathing wheel with Framer Motion layout */}
            <motion.div
              animate={{
                scale: breathPhase === 'Inhale' ? 1.25 : breathPhase === 'Hold' ? 1.25 : breathPhase === 'Exhale' ? 0.95 : 0.95,
              }}
              transition={{ duration: 4, ease: 'easeInOut' }}
              className="absolute w-44 h-44 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center pointer-events-none"
            >
              <div className="w-32 h-32 rounded-full bg-cyan-400/5 border border-cyan-400/20" />
            </motion.div>

            {/* Inner dynamic content core */}
            <div className="relative z-10 space-y-1">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#94A3B8]">Breathing Vector</span>
              <p className="font-display font-extrabold text-2xl text-white tracking-tight">{breathPhase}</p>
              <p className="font-mono text-xs text-neutral-500">{breathSeconds}s</p>
            </div>
          </div>

          <div className="space-y-1.5 max-w-xs">
            <h4 className="font-display font-bold text-sm text-white">Somatic Focus Assist</h4>
            <p className="text-neutral-400 text-xs font-light leading-relaxed">
              Match your breathing cycles with this expanding circle to stimulate heart-vibrational coherence.
            </p>
          </div>
        </div>

        {/* Synthesizer Board Controls */}
        <div className="lg:col-span-7 p-8 md:p-10 rounded-[2rem] glass-card shadow-2xl relative space-y-8 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-[9px] font-mono tracking-widest text-cyan-400 uppercase">
              <Radio className="w-3 h-3 text-cyan-400" />
              <span>Bio-acoustic Matrix</span>
            </div>
            <span className="font-mono text-[10px] text-neutral-500">RES-BOARD V1.0</span>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-light text-2xl sm:text-3.5xl text-white tracking-tight">
              Spatial <span className="italic font-serif text-violet-400">Synthesizer</span>
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
              Instantiate the local oscillator node to synthesize a rich, deep-space ambient hum precisely tuned to your resonance weight of <span className="text-white font-semibold font-mono">{activeFrequency} Hz</span>.
            </p>
          </div>

          {/* Canvas Wave Visualizer Container */}
          <div className="relative h-24 w-full bg-obsidian-950/80 rounded-xl overflow-hidden border border-white/5 shadow-inner flex items-center justify-center p-4">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            <AnimatePresence>
              {!isPlaying && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10 flex items-center space-x-2 text-xs font-mono text-neutral-400/80 bg-obsidian-900/85 px-4 py-2 rounded-full border border-white/5 backdrop-blur-sm"
                >
                  <AudioLines className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Synthesizer suspended. Activate below.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Audio Console Interface */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              {!isPlaying ? (
                <button
                  onClick={startSynthesizing}
                  className="px-6 py-3 rounded-full bg-white text-obsidian-950 hover:bg-neutral-100 font-bold text-xs tracking-wider uppercase transition-all flex items-center space-x-2 shadow-lg shadow-white/5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-obsidian-950 text-obsidian-950" />
                  <span>ACTIVATE OSCILLATOR</span>
                </button>
              ) : (
                <button
                  onClick={stopSynthesizing}
                  className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs tracking-wider uppercase transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5 fill-white text-white" />
                  <span>SUSPEND RESONANCE</span>
                </button>
              )}
              
              <div className="flex flex-col">
                <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest leading-none">Status</span>
                <span className={`text-xs font-semibold tracking-wide mt-1 ${isPlaying ? 'text-cyan-400' : 'text-neutral-500'}`}>
                  {isPlaying ? 'ACTIVE DRONING' : 'SUSPENDED'}
                </span>
              </div>
            </div>

            {/* Volume Knobs/Sliders */}
            <div className="flex items-center space-x-3 w-full sm:w-44 justify-end">
              <button
                onClick={() => handleVolumeChange(volume === 0 ? 50 : 0)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors border border-white/5"
              >
                {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <div className="flex-grow max-w-[120px] space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-neutral-500">
                  <span>OUT</span>
                  <span>{volume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
                  className="h-1 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/10 flex items-start space-x-3 text-[11px] leading-relaxed text-zinc-400 font-light">
            <Info className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
            <p>
              <strong>Frequency Guide:</strong> Change your coordinates in the **AURA SCANNER** above to generate different fundamental sine tones. Ideal tuning aligns with 432 Hz for deep meditation, or 528 Hz for high-performing concentration loops.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
