/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AuraResponse {
  name: string;
  energyCode: string;
  colors: string[]; // hex codes for gradients
  soundFrequency: number; // Hz for synthesizer
  title: string;
  description: string;
  resonanceMetric: string;
  insights: string[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  heroColor: string; // Tailwind glow gradient
  baseColor: string;
  specifications: string[];
  imageUrl: string;
}

export type SliderParam = 'vibe' | 'intellect' | 'entropy' | 'rhythm';

export interface ScanProfile {
  vibe: number; // 0 to 100 (Deep/Mystic vs Light/Ethereal)
  intellect: number; // 0 to 100 (Logical/Structured vs Creative/Abstract)
  entropy: number; // 0 to 100 (Still/Ordered vs Fluid/Chaotic)
  rhythm: number; // 0 to 100 (Ambient/Slow vs Pulsing/Fast)
}
