// Curated content for the showcase sections shared by the home post-footer
// (compact career timeline + featured-work grid) and the Experience page
// (full "Work Experience" timeline + "Projects" bands). Kept separate from the
// canonical career/projects lists so this hand-tuned copy can evolve without
// touching the long-form data used elsewhere.
//
// In a bullet, wrap a stat in {curly braces} to render it as a highlighted chip,
// e.g. "Validated firmware features with {200+ tests}".
//
// featuredWork fields: the home grid reads {summary, tags, cta, thumb}; the
// Experience bands additionally read {blurb, badge, actions} for the wider,
// more detail-forward layout.

import ubcroomfinder from '../assets/ubc_room_finder.webp';
import arc4Thumb from '../assets/arc4.webp';
import modanThumb from '../assets/modan.webp';
import { companyLogos } from './companyLogos';

const ytThumb = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

// Experience — "My career so far" timeline.
export const careerTimeline = [
  {
    id: 'intel',
    company: 'Intel',
    logo: companyLogos.Intel,
    subtitle: 'System Simulation Engineer Intern · Pre-Silicon Modelling & Firmware',
    // `home`: indexes of the bullets shown on the home timeline (the Experience page shows all).
    home: [0, 1],
    bullets: [
      'Implemented power-state, reset, and backpressure behavior in untimed {SystemC/TLM-2.0} (C++17) IP models, letting firmware teams test power-management and reset flows {6+ months before hardware was available}.',
      'Wrote {bare-metal C} power-management firmware coordinating voltage and frequency changes between IPs via asynchronous IPC, working with architects to close design-spec gaps.',
      'Validated firmware features with {200+ tests} using Bazel, Google Test, and Unity/CMock, and caught the validation infrastructure silently skipping a class of errors, escalating it and scoping the fix with the modeling team.',
      'Led an AI agent skill and a Python/GitHub Actions CI pipeline publishing {100+ doc pages} for the modeling team.',
    ],
    tags: ['SystemC', 'C++17', 'C', 'Bazel'],
    period: 'May – Dec 2026',
    current: false,
  },
  {
    id: 'synopsys',
    company: 'Synopsys Inc.',
    logo: companyLogos.Synopsys,
    subtitle: 'Software Engineer Intern · Formal Verification Tooling',
    home: [0, 2],
    bullets: [
      'Built an ML-driven formal verification flow, running designs {20K+ times} on LSF farms to train models that lifted coverage {up to 8x} and cut runtime {up to 4.5x} across 7 VC Formal apps.',
      'Extended a C++ RTL analysis tool to generate TCL setup scripts, sped up its extractor {1.5x}, and packaged its Python ML models with PyInstaller behind CLI and GUI workflows.',
      "Created the tool's first regression suite of {100+ designs} (previously 3, one taking 300 hours), exposing and reverting a non-deterministic optimization before merge.",
    ],
    tags: ['C++', 'Python', 'Linux', 'TCL'],
    period: 'Jan – Aug 2025',
    current: false,
  },
  {
    id: 'icbc',
    company: 'ICBC',
    logo: companyLogos.ICBC,
    subtitle: 'Software Developer Intern · Automation & Web Apps',
    home: [0],
    bullets: [
      'Main backend developer on a three-tier React, .NET and Flask app in a {team of 5}, replacing a legacy Excel system with role-based access via Active Directory.',
      "Built a Python automation for secure file transfers across departments' enterprise systems.",
      'Helped triage incidents and test security patches for a team maintaining {30+ automations}.',
    ],
    tags: ['Python', 'Flask', 'React', '.NET'],
    period: 'May – Dec 2024',
    current: false,
  },
];

// Featured work — selected projects list.
export const featuredWork = [
  {
    id: 'kfx',
    title: 'Hardware Multi-FX Pedal',
    kind: 'HARDWARE · AUDIO DSP',
    summary: 'Real-time guitar effects synthesized on an FPGA in SystemVerilog.',
    blurb:
      'A 12-stage fixed-point audio effects pipeline in SystemVerilog on an Intel Cyclone V, extended from a codec loopback design: 48 kHz/16-bit at sub-millisecond latency (25–30 samples), holding 50 MHz timing closure. Polynomial tanh distortion, an 8-sample lookahead compressor, an FDN reverb and a YIN pitch tracker, with 4 preset banks saved to flash.',
    tags: ['SystemVerilog', 'Quartus Prime', 'FPGA'],
    period: 'Dec 2025 — Present',
    badge: 'DEMO',
    thumb: ytThumb('onfJxRNhYNg'),
    hasPlay: true,
    cta: { label: 'Watch', href: 'https://www.youtube.com/watch?v=onfJxRNhYNg' },
    actions: [
      { label: 'Watch', href: 'https://www.youtube.com/watch?v=onfJxRNhYNg', primary: true },
      { label: 'Details', href: 'https://github.com/Karsten-Uy/KFX_Engine' },
    ],
  },
  {
    id: 'arc4',
    title: 'Parallel ARC4 Decryptor',
    kind: 'HARDWARE · FPGA',
    summary: 'A massively parallel ARC4 key-cracking engine on FPGA.',
    blurb:
      'A synthesizable ARC4 engine on the DE1-SoC running 150+ parallel cores at 120 MHz — searching ~13M keys/sec, a 170× measured speedup over the 2-core baseline. Timing closure and 92% logic utilization were reached through RTL pipelining, verified with self-checking ModelSim testbenches.',
    tags: ['SystemVerilog', 'FPGA', 'ModelSim'],
    period: 'Nov — Dec 2025',
    badge: 'HARDWARE',
    thumb: arc4Thumb,
    hasPlay: false,
    // No public link — coursework project that can't be shared publicly.
    cta: null,
    actions: [],
  },
  {
    id: 'modan',
    title: 'Moving Obstacle Detection (MODaN)',
    kind: 'ROBOTICS · PERCEPTION',
    summary: 'ROS2 perception that lets an F1Tenth car dodge moving tennis balls.',
    blurb:
      'A ROS2 perception pipeline on an F1Tenth car with an Intel RealSense camera, tracking moving tennis balls at 10 Hz. A gap-follower projects each ball along its velocity into the LiDAR scan as a virtual obstacle, and a safety node brakes on time-to-collision.',
    tags: ['Python', 'ROS2', 'OpenCV'],
    period: 'Jan — Apr 2026',
    badge: 'ROBOTICS',
    thumb: modanThumb,
    hasPlay: false,
    // Course-org repo, not public.
    cta: null,
    actions: [],
  },
  {
    id: 'ubc',
    title: 'UBC Room Finder',
    kind: 'FULL-STACK WEB',
    summary: 'Find open study and class rooms across UBC by building and time.',
    blurb:
      'Finds open study and class rooms across UBC. A Python scraper ingests 120,000+ timetable bookings; a Next.js + Supabase app filters free rooms by building, date and time.',
    tags: ['Next.js', 'PostgreSQL', 'Python'],
    period: 'Dec 2025 — Present',
    badge: 'LIVE',
    thumb: ubcroomfinder,
    hasPlay: false,
    cta: { label: 'View site', href: 'https://ubcroomfinder.vercel.app/' },
    actions: [
      { label: 'View site', href: 'https://ubcroomfinder.vercel.app/', primary: true },
      { label: 'View code', href: 'https://github.com/ubcroomfinder-tech/ubcroomfinder_app' },
    ],
  },
  {
    id: 'kirbeats',
    title: 'Kirbeats Project',
    kind: 'MUSIC · PRODUCTION & MIXING',
    summary: 'Original beats and tracks produced in Studio One and Ableton.',
    blurb:
      'Original beats and tracks produced in Studio One and Ableton, with mixing and video edits in DaVinci Resolve.',
    tags: ['Studio One', 'Ableton'],
    period: 'Jul 2022 — Present',
    badge: 'AUDIO',
    thumb: ytThumb('Ve9CfWA3qNA'),
    hasPlay: true,
    cta: { label: 'Listen', href: 'https://www.youtube.com/channel/UCpk5lRmQTTeHq7ISLFpiwzA' },
    actions: [
      { label: 'Listen', href: 'https://www.youtube.com/channel/UCpk5lRmQTTeHq7ISLFpiwzA', primary: true },
      { label: 'Watch', href: 'https://www.youtube.com/watch?v=Ve9CfWA3qNA' },
    ],
  },
];
