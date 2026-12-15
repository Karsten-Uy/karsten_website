// Single source of truth for ALL projects. Add a project once, here, and toggle
// where it appears with the per-view flags. No other file needs editing.
//
//   media.type:
//     'embed' -> YouTube/iframe (src is an embed URL)        [Experience page]
//     'image' -> static image   (src is an imported asset)   [Experience page]
//     'video' -> local <video> with click-to-play/pause      [Projects page card]
//     'audio' -> one or more audio players (heading + clips)  [Projects page card]
//
//   per-view flags:
//     showOnExperience -> appears in the Experience page project list
//     showOnProjects   -> appears as a media card on the Projects page
//     featured         -> appears in the home-page post-footer highlights

import ubcroomfinder from '../assets/ubc_room_finder.png';
import arc4Img from '../assets/arc4.jpg';
import modanImg from '../assets/modan.png';
import kirbequalizerDemo from '../assets/KirbEqualizerDemo.mp4';
import preAIaudio from '../assets/preAIaudio.mp3';
import postAIaudio from '../assets/postAIAudio.mp3';

export const projects = [
  // --- Experience / home highlights -----------------------------------------
  {
    id: 'kfx-engine',
    title: 'KFX Engine',
    date: 'December 2025 - Present',
    category: 'Hardware Development and Audio Engineering',
    technologies: 'SystemVerilog, FPGA, Fixed-Point DSP',
    description:
      'A real-time multi-effects guitar processor written in SystemVerilog on the Intel Cyclone V (DE1-SoC) FPGA, running a 12-stage, 48 kHz/16-bit pipelined DSP chain with sub-millisecond latency for live performance. It extends a codec audio-loopback design with fixed-point modules including a 3rd-order polynomial tanh distortion, an 8-sample lookahead compressor, and a multiplier-free Feedback Delay Network reverb of eight fractional-delay lines coupled by an 8x8 Hadamard matrix, all holding 50 MHz timing closure through pipelining and multicycle-path constraints, alongside an always-on YIN pitch tracker for tuning. Four preset banks persist across power cycles in EPCQ SPI flash, a fade FSM smooths bank switches, and five footswitches plus an expression pedal drive the board. A class-compliant Arduino USB-MIDI controller, wired in parallel to the same switches, controls a DAW.',
    link: 'https://github.com/Karsten-Uy/KFX_Engine',
    media: { type: 'embed', src: 'https://www.youtube.com/embed/onfJxRNhYNg?si=2LQUfOQEICjkqymk' },
    showOnExperience: true,
    showOnProjects: false,
    featured: true,
  },
  {
    id: 'arc4-decryptor',
    title: 'Parallel ARC4 Decryptor',
    date: 'November 2025 - December 2025',
    category: 'Hardware Development',
    technologies: 'SystemVerilog, FPGA, ModelSim',
    description:
      'A synthesizable ARC4 decryption engine on the Intel Cyclone V (DE1-SoC) FPGA that instantiates 150+ parallel cores to search ~13M keys/sec, a 170× measured speedup over the 2-core 50 MHz baseline. Timing closure was achieved at 120 MHz by pipelining critical paths (including a 2-stage priority encoder for key select) at 92% logic utilization. Functional correctness was verified in ModelSim with self-checking SystemVerilog testbenches against reference models and known-answer ciphertext vectors.',
    // No public link — coursework project that can't be shared publicly.
    media: { type: 'image', src: arc4Img },
    showOnExperience: true,
    showOnProjects: false,
    featured: true,
  },
  {
    id: 'ubc-room-finder',
    title: 'UBC Room Finder',
    date: 'December 2025 - Present',
    category: 'Web Development',
    technologies: 'Next.js, PostgreSQL, Python',
    description:
      'A full-stack web application that helps students find available classrooms and lecture spaces at UBC. It uses a Python-based scraper to ingest data from the UBC Online Timetable and a Next.js frontend backed by Supabase and deployed on Vercel, enabling user-friendly searching and filtering by date, time, and building.',
    link: 'https://ubcroomfinder.vercel.app/',
    media: { type: 'image', src: ubcroomfinder },
    showOnExperience: true,
    showOnProjects: false,
    featured: true,
  },
  {
    id: 'modan',
    title: 'MODaN',
    date: 'January 2026 - April 2026',
    category: 'Robotics and Autonomous Systems',
    technologies: 'Python, ROS2, OpenCV',
    description:
      'Moving Obstacle Detection and Navigation — a ROS2 perception and navigation system on an F1Tenth car, built in a team of 6. The perception pipeline on an Intel RealSense RGB-D camera uses HSV masking, morphological filtering, depth gating and contour analysis to locate tennis balls in 3D at 10 Hz. A gap-follower node projects each tracked ball along its velocity and injects it into the LiDAR scan as a virtual obstacle to steer around, and a ROS2 safety node intercepts drive commands with tiered time-to-collision braking.',
    // Course-org repo, not public — no link.
    media: { type: 'image', src: modanImg },
    showOnExperience: true,
    showOnProjects: false,
    featured: false,
  },
  {
    id: 'kirbeats-project',
    title: 'Kirbeats Project',
    date: 'July 2022 - Present',
    category: 'Audio Engineering',
    technologies: 'Studio One 5, Ableton, Adobe Suite',
    description:
      'An ongoing music production project focused on creating high-quality beats across various genres, including EDM and J-Rock. It involves producing song covers with instruments like electric guitar, acoustic guitar, bass, and drums. All videos are edited using software such as DaVinci Resolve, while audio is edited with Studio One 5.',
    link: 'https://www.youtube.com/channel/UCpk5lRmQTTeHq7ISLFpiwzA',
    media: { type: 'embed', src: 'https://www.youtube.com/embed/Ve9CfWA3qNA' },
    showOnExperience: true,
    showOnProjects: false,
    featured: true,
  },

  // --- Projects page media cards --------------------------------------------
  {
    id: 'kirbequalizer',
    title: 'KirbEqualizer',
    description:
      'An audio equalizer with customizable highpass, lowpass, and peak filters, allowing precise control over cutoff frequencies, Q values, and gain for personalized audio output.',
    link: 'https://github.com/Karsten-Uy/KirbEqualizer',
    media: { type: 'video', src: kirbequalizerDemo },
    showOnExperience: false,
    showOnProjects: true,
    featured: false,
  },
  {
    id: 'ai-vocal-model-creation',
    title: 'AI Vocal Model Creation',
    description:
      'Combined sound engineering and programming skills to create and utilize AI vocal models tailored for musical applications.',
    media: {
      type: 'audio',
      heading: 'AI Vocal Model Samples',
      clips: [
        { src: preAIaudio, label: 'Original vocal sample' },
        { src: postAIaudio, label: 'Post AI vocal model audio' },
      ],
    },
    showOnExperience: false,
    showOnProjects: true,
    featured: false,
  },
];

// Order-preserving selectors for each view.
export const experienceProjects = projects.filter((p) => p.showOnExperience);
export const cardProjects = projects.filter((p) => p.showOnProjects);
export const featuredProjects = projects.filter((p) => p.featured);
