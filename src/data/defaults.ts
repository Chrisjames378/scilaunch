import type { ScienceApp, TargetChannel } from '../types';

export const DEFAULT_APPS: ScienceApp[] = [
  {
    id: 'genesight',
    name: 'GeneSight 3D',
    field: 'Bioinformatics & Genomics',
    hook: 'Browser-based 60fps protein folding visualizer & CRISPR off-target predictor with zero server uploads.',
    summary:
      'GeneSight 3D eliminates heavy desktop installations by rendering complex PDB macromolecular structures directly via WebGL. Researchers can highlight binding pockets, simulate point mutations, and export publication-grade diagrams locally.',
    url: 'https://sciforge.io/genesight',
    badgeColor: '#14b8a6',
  },
  {
    id: 'spectraflow',
    name: 'SpectraFlow AI',
    field: 'Analytical Chemistry & AI',
    hook: 'Automated mass spectrometry peak deconvolution that processes 500+ LC-MS/MS runs per minute.',
    summary:
      'Designed for analytical chemistry labs drowning in raw spectral data. SpectraFlow cleans baseline noise, identifies overlapping isotopic peaks, and cross-references open spectral libraries in seconds.',
    url: 'https://sciforge.io/spectraflow',
    badgeColor: '#3b82f6',
  },
  {
    id: 'kineticlab',
    name: 'KineticLab Sim',
    field: 'Computational Physics',
    hook: 'Real-time Navier-Stokes fluid thermodynamics & particle sandbox for rapid pre-lab prototyping.',
    summary:
      'Allows physicists and material engineers to model thermal dissipation, laminar-to-turbulent transitions, and electromagnetic field interactions with instant parameter sliders and CSV telemetry export.',
    url: 'https://sciforge.io/kineticlab',
    badgeColor: '#a855f7',
  },
  {
    id: 'protocolsync',
    name: 'ProtocolSync LIMS',
    field: 'Laboratory Operations',
    hook: 'Zero-bloat electronic lab notebook with built-in stoichiometry engine and QR sample lineage.',
    summary:
      'Built to replace fragmented spreadsheets in wet labs. Track reagent inventory, get low-stock alerts on enzymes, and lock timestamped experimental protocols for IP compliance.',
    url: 'https://sciforge.io/protocolsync',
    badgeColor: '#f59e0b',
  },
];

export const TARGET_CHANNELS: TargetChannel[] = [
  {
    name: 'bio.tools (ELIXIR Registry)',
    type: 'Official Research Directory',
    audience: 'Bioinformaticians & Life Science Labs',
    tip: 'Use the "Directory Listing" tab. Emphasize open data formats (FASTA, PDB, mzML) and reproducibility.',
    url: 'https://bio.tools',
  },
  {
    name: 'Product Hunt (Science & Tech)',
    type: 'App Launch Platform',
    audience: 'Early Adopters, Founders & Science Tech',
    tip: 'Launch on Tuesday/Wednesday. Include an interactive demo link requiring no signup wall.',
    url: 'https://www.producthunt.com',
  },
  {
    name: 'Hacker News (Show HN)',
    type: 'Developer & Research Community',
    audience: 'Computational Scientists & Engineers',
    tip: 'Title format: "Show HN: [App Name] – [Technical Hook]". Focus on architecture (WebGL, WASM, local-first).',
    url: 'https://news.ycombinator.com/show',
  },
  {
    name: 'TLDR Science / Nature Briefing',
    type: 'Science Newsletters',
    audience: '100k+ Daily Academic Readers',
    tip: 'Use the "Newsletter Ad" tab to pitch sponsored placements or submit to their tools roundup.',
    url: 'https://tldr.tech/science',
  },
  {
    name: 'r/bioinformatics & r/labrats',
    type: 'Academic Communities',
    audience: 'Working PhDs, Postdocs & Lab Managers',
    tip: 'Share a short GIF/video demo solving a real lab bottleneck rather than pure marketing copy.',
    url: 'https://www.reddit.com/r/bioinformatics',
  },
  {
    name: 'ResearchGate & Academic X/Bluesky',
    type: 'Peer Network',
    audience: 'Principal Investigators & Collaborators',
    tip: 'Use the "Academic Social" tab and tag relevant open-science hashtags (#OpenScience #CompBio).',
    url: 'https://www.researchgate.net',
  },
];
