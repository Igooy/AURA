/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Maximize2, ShieldCheck, Sparkles, Sliders, VolumeX, Flame } from 'lucide-react';

interface ProductShowcaseProps {
  onSyncClick: () => void;
}

export default function ProductShowcase({ onSyncClick }: ProductShowcaseProps) {
  // Product state: which color variant is actively chosen on each product
  const [activeColors, setActiveColors] = useState<{ [productId: string]: number }>({
    ring: 0,
    spectacles: 0,
    capsule: 0,
  });

  const products = [
    {
      id: 'ring',
      name: 'AURA Ring',
      tagline: 'The Bio-Kinetic Core',
      category: 'Somatic Interface',
      description: 'Crafted from forged obsidian titanium, the AURA Ring embeds medical-grade ECG and neurological sensors that translate your inner stress wave forms into soft hums and beautiful personal color pulses.',
      specs: ['Obsidian Titanium Alloy', 'Sub-micron Photoplethysmography', 'IP69K Waterproofing', '7-Day Kinetic Reserve'],
      img: '/src/assets/images/aura_ring_render_1781813072509.jpg',
      variants: [
        { name: 'Helios Aurora', code: 'from-orange-500/20 via-rose-500/10 to-violet-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
        { name: 'Deep Cosmic Cyan', code: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' },
        { name: 'Neon Violet', code: 'from-fuchsia-500/20 via-purple-500/10 to-pink-500/20', text: 'text-fuchsia-400', border: 'border-fuchsia-500/30' }
      ]
    },
    {
      id: 'spectacles',
      name: 'AURA Spectacles',
      tagline: 'Chromatic Wave Vision',
      category: 'Opto-Acoustic Lens',
      description: 'Translucent smart optics designed to layer a subtle, beautiful glassmorphic visual aura over your physical surroundings. Chromatic lenses respond to stress indices, neutralizing harsh blue rays with real-time warm hues.',
      specs: ['Liquid-Cast Acetate Frame', 'Stress-Adaptive Chromatic Lens', 'Neural Synapse Blue Blocker', 'Dual Spatial Audio Drivers'],
      img: '/src/assets/images/aura_spectacle_render_1781813087422.jpg',
      variants: [
        { name: 'Amethyst Twilight', code: 'from-violet-500/20 via-indigo-500/10 to-fuchsia-500/20', text: 'text-violet-400', border: 'border-violet-500/30' },
        { name: 'Solaris Warmth', code: 'from-amber-500/20 via-orange-500/10 to-yellow-500/20', text: 'text-amber-400', border: 'border-amber-500/30' },
        { name: 'Emerald Forest', code: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' }
      ]
    },
    {
      id: 'capsule',
      name: 'AURA Capsule',
      tagline: 'Spatial Acoustic Diffuser',
      category: 'Vibrational Audio',
      description: 'A pocket solid-crystal acoustic diffuser producing localized neutral drone soundscapes. Place it near you or grasp it to project micro-frequency spatial sweeps that quiet ambient external noises.',
      specs: ['Solid Brass & Chrome Shell', 'Resonant Wave Diffuser Dome', 'Pure Sine Oscillator Board', 'Bluetooth Haptic Hums'],
      img: '/src/assets/images/aura_capsule_render_1781813102807.jpg',
      variants: [
        { name: 'Vapor Wave Silver', code: 'from-slate-400/20 via-zinc-500/10 to-neutral-400/20', text: 'text-slate-200', border: 'border-slate-500/30' },
        { name: 'Supernova Magenta', code: 'from-pink-500/20 via-rose-500/10 to-amber-500/20', text: 'text-rose-400', border: 'border-rose-500/30' },
        { name: 'Solar Cobalt Sync', code: 'from-blue-600/20 via-indigo-500/10 to-orange-400/20', text: 'text-blue-400', border: 'border-indigo-500/30' }
      ]
    }
  ];

  const handleColorChange = (productId: string, variantIndex: number) => {
    setActiveColors({ ...activeColors, [productId]: variantIndex });
  };

  return (
    <section id="products-section" className="relative py-32 bg-obsidian-900 border-t border-b border-white/5 overflow-hidden">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-950/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] rounded-full bg-cyan-950/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Editorial Title Block */}
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-neutral-400">Sensory Hardware Ecosystem</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-none">
              Aesthetic Wearables,<br />
              <span className="italic font-serif text-neutral-500">fine-tuned to your aura</span>
            </h2>
          </div>
          <p className="max-w-sm text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
            Every wearable links with your Aura profile. Configure color variants below to witness the active system responsive glow mapping.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {products.map((prod) => {
            const activeColorIdx = activeColors[prod.id];
            const variant = prod.variants[activeColorIdx];

            return (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col justify-between group transition-all duration-700 hover:border-white/20"
              >
                {/* Visual Area with Accent Glow */}
                <div className="relative aspect-square w-full bg-obsidian-950/40 flex items-center justify-center p-8 overflow-hidden border-b border-white/5">
                  
                  {/* Dynamic Color Glow Ring */}
                  <div className={`absolute inset-0 bg-gradient-to-tr ${variant.code} blur-[60px] opacity-100 transition-all duration-1000 group-hover:scale-110`} />

                  {/* Core High Fidelity Image Asset with Referrer Policy and Zoom Hover */}
                  <img
                    src={prod.img}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-[82%] h-[82%] object-contain relative z-20 rounded-xl transition-all duration-[1200ms] ease-[0.16,1,0.3,1] group-hover:scale-106 group-hover:rotate-1"
                  />

                  {/* Glass Top Floating Tag */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg z-30 flex items-center space-x-1.5">
                    <Sparkles className="w-3 text-[#CBD5E1]" style={{ width: '10px', height: '10px' }} />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#E2E8F0]">{prod.category}</span>
                  </div>

                  {/* Variant Selection Dot Grid */}
                  <div className="absolute bottom-4 right-4 flex items-center space-x-2 bg-obsidian-950/75 border border-white/5 backdrop-blur-md px-3 py-1.5 rounded-full z-30 shadow-lg">
                    {prod.variants.map((v, idx) => (
                      <button
                        key={v.name}
                        onClick={() => handleColorChange(prod.id, idx)}
                        className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                          idx === activeColorIdx
                            ? 'scale-125 border-white ring-2 ring-indigo-500/20'
                            : 'border-white/10 hover:border-white/40'
                        }`}
                        style={{
                          backgroundColor:
                            idx === 0
                              ? '#f43f5e' // Solar/Helios/Amethyst Twilight
                              : idx === 1
                              ? '#06b6d4' // Deep Cyan/Amber/Warmth
                              : '#d946ef', // Neon Magenta/Cobalt/Emerald
                        }}
                        title={v.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Info and Specifications Area */}
                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-[10px] uppercase font-bold tracking-widest transition-colors duration-700 ${variant.text}`}>
                        {variant.name}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-500">PARAM.0{prod.id === 'ring' ? '1' : prod.id === 'spectacles' ? '2' : '3'}</span>
                    </div>

                    <h3 className="font-display font-light text-2xl text-white tracking-tight group-hover:text-indigo-400 transition-colors duration-500">
                      {prod.name}
                    </h3>
                    <p className="font-serif italic text-xs text-neutral-400 tracking-wide">"{prod.tagline}"</p>
                    <p className="text-neutral-400 text-xs font-light leading-relaxed tracking-wide">
                      {prod.description}
                    </p>
                  </div>

                  {/* Spec List */}
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    {prod.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center space-x-2 text-[10px] font-mono text-neutral-400">
                        <div className="w-1 h-1 rounded-full bg-indigo-500/60" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Immediate Synesthetic Setup Action */}
                  <button
                    onClick={onSyncClick}
                    className="w-full py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-bold text-[10px] tracking-widest uppercase text-white hover:text-white transition-all flex items-center justify-center space-x-2.5 active:scale-95 cursor-pointer"
                  >
                    <span>Config with Aura Profile</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
