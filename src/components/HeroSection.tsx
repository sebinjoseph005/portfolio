import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { HERO_METRICS, PROFILE } from '../data/resume';
import { Magnetic } from './Magnetic';
import { ScrambleText } from './KineticText';
import { useTheme } from '../context/themeConfig';

const LIVE_MODULES = [
  {
    id: 'axiom',
    code: 'SYS // 01',
    title: 'AXIOM Multi-Agent Core',
    status: 'YIP K-DISC SELECTED · PHASE II',
    nodes: ['Analyst', 'Generator', 'Controller', 'Critic'],
    detail: 'Bounded revision loop + 6/6 passing Node.js constraint checkers',
  },
  {
    id: 'smartnav',
    code: 'GEO // 02',
    title: 'SmartNav Companion',
    status: 'MOBILE · REACT NATIVE',
    nodes: ['Groq AI', 'Foursquare', 'Open-Meteo', 'Supabase SOS'],
    detail: 'Safety-aware AI trip routing, live weather & emergency location sharing',
  },
  {
    id: 'autokraft',
    code: 'WEB // 03',
    title: 'AutoKraft Storefront',
    status: 'PRODUCTION · VERCEL',
    nodes: ['React.js', 'Express.js', 'MongoDB', 'Order API'],
    detail: 'Full-stack premium automobile spare parts e-commerce platform',
  },
];

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [activeModIdx, setActiveModIdx] = useState(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { theme } = useTheme();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-8, 8]);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);
  const heroParallaxY = useTransform(scrollY, [0, 700], [0, 65]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveModIdx((prev) => (prev + 1) % LIVE_MODULES.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const activeMod = LIVE_MODULES[activeModIdx];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 md:pt-34 md:pb-10"
    >
      <div className="bg-grid-architectural pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <motion.div
        style={{ y: heroParallaxY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10"
      >
        {/* Top Meta Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: theme.accent }}
              />
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: theme.accent }}
              />
            </span>
            <span
              className="font-mono-tech text-[11px] tracking-wider uppercase"
              style={{ color: theme.accent }}
            >
              Open for Software &amp; AI Engineering Roles
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-[#989ca6]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[#e2e4e9]">
              <Award className="h-3 w-3" style={{ color: theme.accent }} />
              YIP Kerala (K-DISC)
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              {PROFILE.location}
            </span>
            <span className="hidden md:inline">· SEM 8 · CGPA 7.60</span>
          </div>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#989ca6] uppercase"
            >
              00 // PORTFOLIO EDITION 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[3.1rem] leading-[0.92] font-extrabold tracking-tight text-[#f3f3ee] sm:text-7xl xl:text-[5.5rem]"
            >
              SEBIN{' '}
              <span className="block sm:inline">
                JOSEPH
                <span style={{ color: theme.accent }}>.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-5 max-w-2xl"
            >
              <h2 className="text-xl leading-snug font-medium text-[#d4d6dc] sm:text-3xl">
                Building{' '}
                <span
                  className="font-serif-editorial text-2xl italic sm:text-4xl"
                  style={{ color: theme.accent }}
                >
                  full-stack web &amp; mobile systems
                </span>{' '}
                and{' '}
                <span
                  className="font-serif-editorial text-2xl italic text-[#f3f3ee] underline decoration-1 underline-offset-8 sm:text-4xl"
                  style={{ textDecorationColor: theme.secondary }}
                >
                  verified multi-agent AI
                </span>
                .
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#989ca6] sm:text-base">
                {PROFILE.heroStatement} Final-year CSE engineer (Semester 8) at SJCET Palai &amp;
                PALS Student Representative shipping production software with React, React Native,
                Node.js, Supabase, and Python.
              </p>
            </motion.div>

            {/* Primary CTAs — clean stacking on phone, magnetic row on laptop */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  data-cursor="EXPLORE"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[#07080a] uppercase transition-all sm:w-auto"
                  style={{
                    backgroundColor: theme.accent,
                    boxShadow: `0 0 28px rgba(${theme.accentRgb}, 0.25)`,
                  }}
                >
                  <span>Explore Works</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <div className="flex flex-wrap items-center gap-2.5">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    data-cursor="RESUME"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3.5 font-mono-tech text-xs tracking-wider text-[#f3f3ee] uppercase backdrop-blur-md transition-colors hover:border-white/30"
                  >
                    <FileText className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                    <span>Resume</span>
                  </button>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={copyEmail}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3.5 font-mono-tech text-xs text-[#f3f3ee] backdrop-blur-md transition-colors hover:border-white/30"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                        <span style={{ color: theme.accent }}>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#989ca6]" />
                        <span className="max-w-[160px] truncate sm:max-w-none">{PROFILE.email}</span>
                      </>
                    )}
                  </button>
                </Magnetic>

                <div className="flex items-center gap-2">
                  <Magnetic strength={0.24}>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Profile"
                      data-cursor="GITHUB"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#d4d6dc] transition-colors hover:border-white/40 hover:text-white"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.24}>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn Profile"
                      data-cursor="LINKEDIN"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#d4d6dc] transition-colors hover:border-white/40 hover:text-white"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#12151c]/95 via-[#0b0d11]/95 to-[#08090c]/95 p-5 shadow-2xl backdrop-blur-xl sm:p-6"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl transition-colors duration-700"
                style={{ backgroundColor: `rgba(${theme.accentRgb}, 0.16)` }}
              />

              <div className="relative flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4" style={{ color: theme.accent }} />
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#989ca6] uppercase sm:text-[11px]">
                    <ScrambleText text="LIVE_ARCHITECTURE_MONITOR" />
                  </span>
                </div>
                <span
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px]"
                  style={{ color: theme.accent }}
                >
                  {activeMod.code}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.07] bg-black/35 p-1">
                {LIVE_MODULES.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModIdx(idx)}
                    className={`rounded-lg py-1.5 font-mono-tech text-[10px] tracking-wider uppercase transition-all ${
                      idx === activeModIdx
                        ? 'bg-white/12 font-semibold text-[#f3f3ee]'
                        : 'text-[#989ca6] hover:text-[#f3f3ee]'
                    }`}
                  >
                    {mod.id}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#f3f3ee] sm:text-xl">
                    {activeMod.title}
                  </h3>
                  <Sparkles className="h-4 w-4" style={{ color: theme.accent }} />
                </div>
                <p
                  className="mt-1 font-mono-tech text-[10px] tracking-wider uppercase sm:text-[11px]"
                  style={{ color: theme.accent }}
                >
                  {activeMod.status}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {activeMod.nodes.map((node, idx) => (
                    <motion.div
                      key={`${activeMod.id}-${node}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.05 }}
                      className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5"
                    >
                      <span className="font-mono-tech text-xs text-[#e2e4e9]">{node}</span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: theme.accent,
                          boxShadow: `0 0 8px ${theme.accent}`,
                        }}
                      />
                    </motion.div>
                  ))}
                </div>

                <p className="mt-4 rounded-xl border border-white/[0.06] bg-black/35 p-3 font-mono-tech text-[11px] leading-relaxed text-[#989ca6]">
                  <span className="text-[#f3f3ee]">$ trace:</span> {activeMod.detail}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="rounded-xl bg-white/[0.025] px-3 py-2">
                    <p className="font-mono-tech text-[9px] tracking-wider text-[#989ca6] uppercase sm:text-[10px]">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#f3f3ee] sm:text-lg">
                      {metric.value}
                      <span
                        className="font-mono-tech text-[10px] font-normal"
                        style={{ color: theme.accent }}
                      >
                        {metric.suffix}
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between font-mono-tech text-[10px] text-[#989ca6]">
                <span className="flex items-center gap-1.5">
                  <Cpu className="h-3 w-3" style={{ color: theme.secondary }} />
                  <span>INTERACTIVE TELEMETRY</span>
                </span>
                <a
                  href="https://autokraft.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                  style={{ color: theme.accent }}
                >
                  <span>autokraft.vercel.app</span>
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Dual Velocity-Reactive Kinetic Marquee */}
      <motion.div
        style={{ skewX: marqueeSkew }}
        className="marquee-container relative z-10 mt-14 overflow-hidden border-y border-white/[0.08] bg-white/[0.02] py-3 backdrop-blur-sm"
      >
        <div className="animate-marquee-left flex w-max items-center gap-8 whitespace-nowrap">
          {[...Array(2)].map((_, copyIdx) => (
            <div key={copyIdx} className="flex items-center gap-8">
              {[
                'YIP KERALA (K-DISC) SELECTED',
                'REACT.JS',
                'REACT NATIVE',
                'NODE.JS',
                'EXPRESS.JS',
                'SUPABASE',
                'MONGODB',
                'TYPESCRIPT',
                'AXIOM MULTI-AGENT LLM',
                'FASTAPI',
                'GROQ API',
                'NASA SPACE APPS',
                'PALS REPRESENTATIVE',
              ].map((item) => (
                <span
                  key={`${copyIdx}-${item}`}
                  className="flex items-center gap-8 font-mono-tech text-[11px] tracking-[0.2em] text-[#989ca6] sm:text-xs"
                >
                  <span className="transition-colors hover:text-white">{item}</span>
                  <span
                    className="h-1 w-1 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
