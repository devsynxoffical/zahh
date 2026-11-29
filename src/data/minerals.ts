import { MineralNode } from '../types';

export const mineralNodes: MineralNode[] = [
  {
    id: 'ca',
    name: 'Pure Calcium',
    symbol: 'Ca²⁺',
    val: '42.0',
    unit: 'mg/L',
    desc: 'Essential for cellular integrity, muscular contractions, and bone density maintenance.',
    side: 'left',
    pinClass: 'pin-ca'
  },
  {
    id: 'mg',
    name: 'Deep Magnesium',
    symbol: 'Mg²⁺',
    val: '18.5',
    unit: 'mg/L',
    desc: 'Catalyst for over 300 metabolic enzymatic reactions and natural intracellular ATP energy production.',
    side: 'left',
    pinClass: 'pin-mg'
  },
  {
    id: 'si',
    name: 'Soluble Silica',
    symbol: 'SiO₂',
    val: '26.4',
    unit: 'mg/L',
    desc: 'Promotes natural skin elasticity, collagen structural synthesis, and velvety mid-palate smoothness.',
    side: 'left',
    pinClass: 'pin-si'
  },
  {
    id: 'hco',
    name: 'Natural Bicarbonates',
    symbol: 'HCO₃⁻',
    val: '175.0',
    unit: 'mg/L',
    desc: 'Physiological acid-neutralizing buffer assisting gastric digestion and optimal metabolic homeostasis.',
    side: 'right',
    pinClass: 'pin-hco'
  },
  {
    id: 'ph',
    name: 'Alkaline Balance',
    symbol: 'pH 7.8',
    val: '7.8',
    unit: 'pH',
    desc: 'Naturally alkaline pH balance counteracting everyday modern dietary acidity with zero artificial salts.',
    side: 'right',
    pinClass: 'pin-ph'
  },
  {
    id: 'tds',
    name: 'Total Dissolved Solids',
    symbol: '210 TDS',
    val: '210',
    unit: 'mg/L',
    desc: 'Light, crisp mineral mineralization profile offering balanced hydration without heaviness or drying finish.',
    side: 'right',
    pinClass: 'pin-tds'
  }
];

export interface MineralItem {
  id: string;
  name: string;
  ion: string;
  concentration: string;
  description: string;
}

export const minerals: MineralItem[] = [
  {
    id: 'ca',
    name: 'Calcium',
    ion: 'Ca²⁺',
    concentration: '42.0 mg/L',
    description: 'Essential for neuromuscular signaling, bone mineral density, and optimal heart contractility.'
  },
  {
    id: 'mg',
    name: 'Magnesium',
    ion: 'Mg²⁺',
    concentration: '18.5 mg/L',
    description: 'Critical co-factor in ATP cellular energy synthesis and physical muscle relaxation.'
  },
  {
    id: 'si',
    name: 'Soluble Silica',
    ion: 'SiO₂',
    concentration: '26.4 mg/L',
    description: 'Promotes natural connective tissue synthesis, collagen elasticity, and gives ZAHH its velvety mouthfeel.'
  },
  {
    id: 'hco',
    name: 'Bicarbonates',
    ion: 'HCO₃⁻',
    concentration: '175.0 mg/L',
    description: 'Natural alkaline buffer assisting optimal gastric digestion and biological acid-base equilibrium.'
  },
  {
    id: 'k',
    name: 'Potassium',
    ion: 'K⁺',
    concentration: '2.1 mg/L',
    description: 'Maintains optimal intracellular osmotic pressure and vascular tone.'
  },
  {
    id: 'na',
    name: 'Sodium',
    ion: 'Na⁺',
    concentration: '3.4 mg/L',
    description: 'Ultra-low sodium content ideal for sodium-restricted diets and fine-dining wine pairings.'
  },
  {
    id: 'so4',
    name: 'Sulphates',
    ion: 'SO₄²⁻',
    concentration: '14.2 mg/L',
    description: 'Natural mineral element aiding in hepatic cleansing and digestive enzyme activation.'
  },
  {
    id: 'cl',
    name: 'Chlorides',
    ion: 'Cl⁻',
    concentration: '4.8 mg/L',
    description: 'Naturally occurring subterranean chloride ions maintaining electrolyte stability with zero chemical taste.'
  }
];

export const waterMetrics = {
  ph: '7.82',
  tds: '210 mg/L',
  nitrates: '< 0.04 mg/L',
  temperature: '4.2°C at Springhead'
};
