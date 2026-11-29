import { VideoTrack, FactoryStage } from '../types';

export const videoTracks: VideoTrack[] = [
  {
    id: 'turntable',
    title: '360° Studio Turntable Rotation',
    badge: '16:9 4K Cinema • Turntable Loop',
    src: '/images/vid_21_turntable_16x9.mp4',
    vertical: false,
    duration: '0:12',
    description: 'High-contrast studio illumination capturing light refraction across the fluted flint glass contours.'
  },
  {
    id: 'pushin',
    title: 'Dynamic Push-In & Refraction Reveal',
    badge: '16:9 Macro Push-In • Fluid Optics',
    src: '/images/vid_22_hero_pushin_16x9.mp4',
    vertical: false,
    duration: '0:08',
    description: 'Precision dolly movement revealing the pristine meniscus and subterranean crystal clarity under directional beam.'
  },
  {
    id: 'condensation',
    title: 'Micro-Condensation & Sub-Zero Chill',
    badge: '9:16 Vertical Macro • 120 FPS Slow-Mo',
    src: '/images/vid_23_macro_condensation_9x16.mp4',
    vertical: true,
    duration: '0:15',
    description: 'High-speed capture of crisp condensation droplets descending at the optimal 4.0°C serving temperature.'
  }
];

export const factoryStages: FactoryStage[] = [
  {
    id: 'exterior',
    title: 'Ozonized Plant Architecture',
    subtitle: 'Zero-Footprint Mountain Bottling Sanctuary',
    description: 'Nestled at the base of the glacial peak at 2,400m altitude. The entire facility operates on 100% closed-loop renewable hydroelectric power, completely sequestered from urban contamination.',
    image: '/images/42_plant_exterior.webp',
    specs: [
      { label: 'Altitude', val: '2,400 m' },
      { label: 'Energy Grid', val: '100% Hydro' },
      { label: 'Footprint', val: 'Net Zero' },
      { label: 'Spring Buffer', val: '5,000 Ha' }
    ]
  },
  {
    id: 'ro_room',
    title: 'Stainless Ozonization & RO Core',
    subtitle: 'Medical-Grade 316L Pharmaceutical Steel',
    description: 'The heart of our processing: pharmaceutical-grade ozone generators infuse micro-bubbles of nascent O3 into the water stream, sterilizing every organism with zero halogenated chemical compounds.',
    image: '/images/35_factory_ro_room.webp',
    specs: [
      { label: 'Chamber Steel', val: '316L Surgical' },
      { label: 'Ozone Dissolution', val: '0.4 ppm' },
      { label: 'Chemical Residual', val: '0.00%' },
      { label: 'Microbial Kill', val: '99.9999%' }
    ]
  },
  {
    id: 'bottling_line',
    title: 'Sterile High-Speed Cleanroom Line',
    subtitle: 'ISO Class 5 Positive-Pressure Enclosure',
    description: 'European flint glass bottles are transferred via air-conveyors bathed in medical laminar air flows. Automated robotic arms ensure zero human contact during the entire bottling lifecycle.',
    image: '/images/33_factory_line_wide.webp',
    specs: [
      { label: 'Air Cleanliness', val: 'ISO Class 5' },
      { label: 'Line Speed', val: '18,000 BPH' },
      { label: 'HEPA Filtration', val: '0.01 µm' },
      { label: 'Human Contact', val: 'Zero' }
    ]
  },
  {
    id: 'filling_closeup',
    title: 'Precision Robotic Filling & Capping',
    subtitle: 'Micro-Volumetric Acoustic Dosing',
    description: 'Ultra-pure cold water is metered down to the microliter under negative-pressure vacuum fill nozzles, followed by instant hermetic crown capping with an ozone-shielded headspace barrier.',
    image: '/images/34_factory_filling_closeup.webp',
    specs: [
      { label: 'Fill Temp', val: '4.0 °C' },
      { label: 'Cap Seal', val: 'Borosilicate' },
      { label: 'Headspace', val: 'Pure O2' },
      { label: 'Cycle Time', val: '120 ms' }
    ]
  },
  {
    id: 'quality_lab',
    title: 'Analytical Quality Spectroscopy Lab',
    subtitle: 'Continuous Atomic Emission Telemetry',
    description: 'Every 15-minute batch aliquot is tested by ICP-MS mass spectrometers. We inspect 78 elemental parameters, microplastic fluorescence, and isotopic oxygen ratios before release.',
    image: '/images/36_quality_lab.webp',
    specs: [
      { label: 'Spectroscopy', val: 'ICP-MS' },
      { label: 'Test Parameters', val: '78 Metrics' },
      { label: 'Microplastics', val: 'ND (<0.01)' },
      { label: 'Release Gate', val: '100% Pass' }
    ]
  },
  {
    id: 'distribution',
    title: 'Refrigerated Cold-Chain Fleet',
    subtitle: 'Zero-Emission Temperature-Regulated Logistics',
    description: 'From our bottling warehouse to premier hotels and private homes, ZAHH is shipped in temperature-controlled electric haulers at a constant 8°C to prevent thermal stress on the water structure.',
    image: '/images/38_warehouse_truck.webp',
    specs: [
      { label: 'Transit Temp', val: '6 - 8 °C' },
      { label: 'Fleet Type', val: '100% Electric' },
      { label: 'Protection', val: 'UV Shielded' },
      { label: 'Cold Chain', val: 'Continuous' }
    ]
  }
];
