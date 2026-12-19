// About page content.
//
// The About page is a single "narrative scroll" you read top to bottom:
//   hero intro → my story + at-a-glance stats → the four disciplines → CTA.
// Every piece of copy lives here so the page can be re-worded or re-ordered
// without touching the component. The visual style mirrors the home
// post-footer (cyan accent, dark cards, tool chips).

import { availability, contactInfo } from './siteConfig';
import karsten from '../assets/karsten.webp';
import eda from '../assets/eda.png';
import dev from '../assets/dev.png';
import musicProd from '../assets/music_prod.png';
import sound from '../assets/sound.png';

import { companyLogos } from './companyLogos';

export const aboutPage = {
  // ---- Hero intro panel -------------------------------------------------
  eyebrow: 'About',
  photo: karsten,
  // Heading renders as `lead` + accent word (cyan) + `tail`, e.g.
  // "Engineering the sounds of tomorrow" (mirrors the home About panel).
  title: { lead: 'Firmware and FPGAs for ', accent: 'audio', tail: ' hardware' },
  intro:
    'I build the firmware and FPGA logic inside audio hardware: most recently bare-metal C and pre-silicon SystemC models at Intel, real-time fixed-point DSP in RTL on my own time.',
  // Status pills under the intro. `dot: true` adds a glowing LED. These are the
  // facts a recruiter scans for: role type, start date, school, location.
  chips: [
    { label: 'Open to new-grad roles', dot: true },
    { label: availability.label, note: availability.note },
    { label: 'UBC Computer Engineering · Nov 2027' },
    { label: 'Vancouver, BC · Canada, US & UK' },
  ],

  // ---- My story (narrative beside the stat card) ------------------------
  story: {
    eyebrow: 'My Story',
    paragraphs: [
      'At Intel I wrote bare-metal C power-management firmware and worked on the SystemC models it ran on before the silicon existed. Before that I built ML-driven formal verification tooling at Synopsys. On my own I built KFX, a 12-stage audio effects engine in SystemVerilog with sub-millisecond latency, because I wanted to hear my own DSP through an amp.',
      "I've played guitar and bass for 10+ years and still perform live. I've crewed 10+ shows and run front-of-house for one, so I know what fails on stage: latency, noise, and gear that crashes at the wrong moment. That's the hardware I want to build. Off the clock you'll catch me gigging, producing, biking, or over-engineering a side project.",
    ],
  },

  // ---- "At a glance" stat card + the places I've worked -----------------
  glance: {
    heading: 'At a glance',
    stats: [
      { value: '<1 ms', label: 'KFX audio latency' },
      { value: '200+', label: 'Firmware tests at Intel' },
      { value: '6+ mo', label: 'Firmware tested before hardware' },
      { value: '10+ yrs', label: 'Playing guitar & bass' },
    ],
    workedWithHeading: 'Worked with',
    logos: [
      { src: companyLogos.Intel, alt: 'Intel' },
      { src: companyLogos.Synopsys, alt: 'Synopsys' },
      { src: companyLogos.ICBC, alt: 'ICBC' },
    ],
    cta: { label: 'Learn more', to: '/experience' },
  },

  // ---- What I do (one row per discipline, with tool chips) --------------
  disciplines: {
    eyebrow: 'What I Do',
    heading: 'Where audio meets silicon',
    items: [
      {
        title: 'Embedded Firmware',
        description:
          'Bare-metal C on real cores: power management, message queues and state machines, unit-tested with mocks.',
        logo: dev,
        tools: ['C', 'Unity/CMock', 'Bazel'],
      },
      {
        title: 'FPGA & Audio DSP',
        description:
          'Synthesizable, pipelined RTL that closes timing: real-time fixed-point distortion, dynamics, reverb and pitch tracking.',
        logo: sound,
        tools: ['SystemVerilog', 'Quartus', 'ModelSim'],
      },
      {
        title: 'Simulation & Verification',
        description:
          'Pre-silicon SystemC models and test suites that let firmware start before the hardware exists.',
        logo: eda,
        tools: ['SystemC/TLM-2.0', 'C++17', 'Google Test'],
      },
      {
        title: 'Musician & Live Sound',
        description:
          'Guitarist, bassist and live-sound crew: the ear behind every design decision.',
        logo: musicProd,
        tools: ['Studio One', 'Live Sound', 'Mixing'],
      },
    ],
  },

  // ---- Closing call to action -------------------------------------------
  cta: {
    title: "Let's build something.",
    body: "Got a project at the edge of hardware and sound? I'm listening.",
    label: 'Get in touch',
    href: `mailto:${contactInfo.email}`,
  },
};
