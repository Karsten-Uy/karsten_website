// All home-page content: the hero, the post-footer intro, the "What I Do"
// cards, and the tech-stack carousel.

import { contactInfo, availability } from './siteConfig';
import eda from '../assets/eda.png';
import dev from '../assets/dev.png';
import sound from '../assets/sound.png';
import musicProd from '../assets/music_prod.png';

import postgresql from '../assets/TechLogos/Postgresql.png';
import adobe from '../assets/TechLogos/adobe.png';
import bp from '../assets/TechLogos/bp.png';
import c from '../assets/TechLogos/c.png';
import csharp from '../assets/TechLogos/csharp.png';
import cpp from '../assets/TechLogos/cpp.png';
import css from '../assets/TechLogos/css.png';
import dvr from '../assets/TechLogos/dvr.png';
import git from '../assets/TechLogos/git.png';
import html from '../assets/TechLogos/html.png';
import java from '../assets/TechLogos/java.png';
import js from '../assets/TechLogos/js.png';
import juce from '../assets/TechLogos/juce.png';
import netcore from '../assets/TechLogos/netcore.png';
import linux from '../assets/TechLogos/linux.png';
import bazel from '../assets/TechLogos/bazel.svg';
import python from '../assets/TechLogos/python.png';
import react from '../assets/TechLogos/react.png';
import studioone from '../assets/TechLogos/studioone.png';
import ableton from '../assets/TechLogos/ableton.png';
import tailwind from '../assets/TechLogos/tailwind.png';
import systemverilog from '../assets/TechLogos/sv.png';
import quartus from '../assets/TechLogos/quartus.png';
import arduino from '../assets/TechLogos/arduino.png';
import audacity from '../assets/TechLogos/Audacity.png';
import systemc from '../assets/TechLogos/systemc.png';
import modelsim from '../assets/TechLogos/modelsim.png';
import googletest from '../assets/TechLogos/googletest.svg';
import unity from '../assets/TechLogos/unity.png';
import tcl from '../assets/TechLogos/tcl.png';
import lsf from '../assets/TechLogos/lsf.svg';
import perforce from '../assets/TechLogos/perforce.svg';
import githubactions from '../assets/TechLogos/githubactions.svg';
import nextjs from '../assets/TechLogos/nextjs.svg';
import supabase from '../assets/TechLogos/supabase.svg';
import ros from '../assets/TechLogos/ros.svg';
import opencv from '../assets/TechLogos/opencv.svg';
import flask from '../assets/TechLogos/flask.svg';

// Hero (CentreBlock). `titles` rotate in the typing animation; `name.nick` is
// the highlighted nickname shown in quotes. The component renders `prefix + title`,
// so the article (a/an) lives inside each title to read correctly before
// vowel-initial words ("an Audio…", "an Embedded…").
export const hero = {
  eyebrow: "Hello, I'm",
  name: { first: 'Karsten', nick: 'Kirby', last: 'Uy' },
  prefix: 'I am',
  location: 'based in Vancouver, Canada',
  // Ordered by target role. Job titles always say "Engineer"; Musician closes
  // the loop as the human note, not a job title.
  titles: [
    ' an Embedded Firmware Engineer',
    ' an FPGA / RTL Engineer',
    ' an Audio DSP Engineer',
    ' a Musician',
  ],
};

// Label on the "View more" button under the home highlights.
export const featuredCta = 'View more';

// "View full experience" button below the selected-projects list — bridges the
// home highlights to the full Experience page (timeline + project bands).
export const projectsCta = { label: 'View full experience', to: '/experience' };

// Post-footer intro band (AboutHomePage).
export const aboutIntro = {
  title: 'Firmware and FPGAs for audio hardware',
  body: 'I build the firmware and FPGA logic inside audio hardware: most recently bare-metal C and pre-silicon SystemC models at Intel, real-time fixed-point DSP in RTL on my own time. A guitarist and bassist who has run front-of-house, I build gear the way a musician needs it — low-latency and reliable on stage.',
  ctaLabel: 'Learn more',
  ctaTo: '/about',
};

// "What I Do" numbered capability index on the home page.
export const whatIDo = {
  heading: 'What I Do',
  subtitle: 'Where audio meets silicon',
  cards: [
    { title: 'Embedded Firmware', description: 'Bare-metal C on real cores: power management, message queues and state machines, unit-tested with mocks.', logo: dev },
    { title: 'FPGA & Audio DSP', description: 'Synthesizable, pipelined RTL that closes timing — real-time fixed-point effects at sub-millisecond latency.', logo: sound },
    { title: 'Simulation & Verification', description: 'Pre-silicon SystemC models and test suites that let firmware start before the hardware exists.', logo: eda },
    { title: 'Musician & Live Sound', description: 'Guitarist, bassist and live-sound crew — the ear behind every design decision.', logo: musicProd },
  ],
};

// Tech stack, grouped by target role (firmware → RTL → verification → software → music).
// To add a tool: import its logo at the top of this file, then drop a
// { name, logo, where } object into the right group's `items` array.
// `where` is the text shown in the hover tooltip (where the skill was used).
export const techStack = {
  heading: 'Tech Stack',
  groups: [
    {
      title: 'Firmware & Embedded',
      tagline: 'Bare-metal · MCU · build',
      items: [
        { name: 'C', logo: c, where: 'Bare-metal power-management firmware at Intel' },
        { name: 'Unity / CMock', logo: unity, where: 'Firmware unit tests at Intel' },
        { name: 'Bazel', logo: bazel, where: 'Build tooling for system simulation at Intel' },
        { name: 'Arduino', logo: arduino, where: 'Class-compliant USB-MIDI controller for KFX' },
        { name: 'Linux', logo: linux, where: 'AlmaLinux/CentOS tooling at Synopsys; daily dev environment' },
      ],
    },
    {
      title: 'FPGA & RTL',
      tagline: 'RTL · synthesis · timing',
      items: [
        { name: 'SystemVerilog', logo: systemverilog, where: 'KFX Engine & ARC4 Decryptor RTL; Digital Systems Design' },
        { name: 'Quartus', logo: quartus, where: 'FPGA synthesis & timing closure for KFX and ARC4' },
        { name: 'ModelSim', logo: modelsim, where: 'Self-checking RTL testbenches for ARC4 and KFX' },
        { name: 'TCL', logo: tcl, where: 'VC Formal setup scripts generated at Synopsys' },
      ],
    },
    {
      title: 'Simulation & Verification',
      tagline: 'Pre-silicon · test',
      items: [
        { name: 'SystemC / TLM-2.0', logo: systemc, where: 'Pre-silicon IP models at Intel' },
        { name: 'C++', logo: cpp, where: 'Synopsys RTL analysis tool; Intel SystemC models (C++17)' },
        { name: 'Google Test', logo: googletest, where: 'SystemC model unit tests at Intel' },
        { name: 'Python', logo: python, where: 'ML model packaging at Synopsys, ICBC automation, ROS2 nodes, scrapers' },
        { name: 'LSF', logo: lsf, where: 'Compute-farm runs for ML training data at Synopsys' },
      ],
    },
    {
      title: 'Software & Tooling',
      tagline: 'Apps · robotics · CI',
      items: [
        { name: 'React', logo: react, where: 'ICBC web app; this portfolio' },
        { name: 'Next.js', logo: nextjs, where: 'UBC Room Finder front end' },
        { name: 'Supabase', logo: supabase, where: 'UBC Room Finder database and RPCs' },
        { name: 'PostgreSQL', logo: postgresql, where: 'UBC Room Finder database' },
        { name: 'Flask', logo: flask, where: 'Backend of the ICBC three-tier web app' },
        { name: '.NET', logo: netcore, where: 'Single sign-on layer of the ICBC web app' },
        { name: 'C#', logo: csharp, where: 'ICBC enterprise tooling' },
        { name: 'ROS2', logo: ros, where: 'MODaN perception, navigation and safety nodes' },
        { name: 'OpenCV', logo: opencv, where: 'MODaN tennis-ball detection pipeline' },
        { name: 'GitHub Actions', logo: githubactions, where: 'Docs publishing pipeline at Intel' },
        { name: 'Git', logo: git, where: 'Version control across every project' },
        { name: 'Perforce', logo: perforce, where: 'Version control on large internship codebases' },
        { name: 'JavaScript', logo: js, where: 'Front-end across web projects' },
        { name: 'HTML', logo: html, where: 'Web UI and portfolio markup' },
        { name: 'CSS', logo: css, where: 'Responsive layouts and styling' },
        { name: 'Tailwind', logo: tailwind, where: 'Styling for this site' },
        { name: 'Java', logo: java, where: 'OOP coursework and projects' },
        { name: 'Blue Prism', logo: bp, where: 'Supported a team maintaining 30+ ICBC automations' },
      ],
    },
    {
      title: 'Music & Audio',
      tagline: 'Production · plugins',
      items: [
        { name: 'JUCE', logo: juce, where: 'KirbEqualizer audio plugin' },
        { name: 'Studio One', logo: studioone, where: 'Kirbeats music production' },
        { name: 'Ableton', logo: ableton, where: 'Kirbeats music production' },
        { name: 'Audacity', logo: audacity, where: 'Audio recording and editing' },
        { name: 'DaVinci Resolve', logo: dvr, where: 'Kirbeats video editing' },
        { name: 'Adobe Suite', logo: adobe, where: 'Cover art and media for Kirbeats' },
      ],
    },
  ],
};

// Game-HUD banners that split the home post-footer into three "levels", in the
// natural first-visit reading order (who I am → what I've done → reach out).
// `level`/`total` drive the LEVEL 0N label, the N / TOTAL counter, and how far
// the segmented meter fills. Rendered by SectionDivider.jsx, laid out in
// PostFooterHome.jsx.
export const sectionDividers = {
  about: { level: 1, total: 3, eyebrow: 'Who I Am', title: 'About' },
  experience: { level: 2, total: 3, eyebrow: 'The Work', title: 'Experience' },
  contact: { level: 3, total: 3, eyebrow: "What's next", title: "Let's talk" },
};

// Closing contact band that opens the 03 section — a centered call to reach out,
// sitting above the "Keep exploring" navigation cards.
export const contactBand = {
  heading: 'Reach out, or keep exploring',
  // Rendered as "<body> <availability.short>" with the asterisk note on hover.
  body: 'Open to new-grad roles',
  availability,
  ctaLabel: 'Get in touch',
  ctaHref: `mailto:${contactInfo.email}`,
};

// The last band on the home page, sending visitors to the three main
// destinations (who I am → what I've done → reach out). Rendered as compact
// navigation cards beneath the contact band.
export const keepExploring = {
  eyebrow: 'Keep exploring',
  heading: 'Where to next?',
  cards: [
    {
      icon: 'about',
      title: 'About',
      description: 'Who I am, what I build, and the disciplines I work across.',
      ctaLabel: 'Read more',
      to: '/about',
    },
    {
      icon: 'experience',
      title: 'Experience',
      description: 'My career timeline — Intel, Synopsys, ICBC — and the projects.',
      ctaLabel: 'See the work',
      to: '/experience',
    },
  ],
};
