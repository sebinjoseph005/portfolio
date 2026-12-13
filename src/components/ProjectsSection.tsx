import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Calculator,
  Car,
  CheckCircle2,
  CloudSun,
  Compass,
  ExternalLink,
  MapPin,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { FRONTEND_CRAFT, PROJECTS, type ProjectItem } from '../data/resume';
import { RevealText } from './KineticText';
import { Magnetic } from './Magnetic';
import { useTheme } from '../context/themeConfig';

const CATEGORIES = ['ALL', 'AI & Systems', 'Mobile & Geo', 'Full-Stack Web', 'Hackathon'] as const;

const AXIOM_SCENARIOS = [
  {
    id: 'budget',
    label: 'Trip Under ₹8,000',
    prompt: 'Plan 2-day Munnar trip under ₹8,000 with hotel & transit.',
    analyst: 'Constraints parsed: budget <= ₹8,000, duration = 48h, location = Munnar.',
    draftViolation: 'Draft total = ₹9,250 (+₹1,250 over budget limit).',
    criticAction: 'Critic triggered targeted revision: swap resort stay -> verified homestay.',
    finalOutput: 'Verified total = ₹7,650 · Schedule overlap: 0 · 6/6 Node checks PASS.',
  },
  {
    id: 'schedule',
    label: '24h Hackathon Plan',
    prompt: 'Allocate 24h sprint for Team of 4 without overlapping dev/QA blocks.',
    analyst: 'Constraints parsed: window = 24h, team = 4, zero overlap allowed.',
    draftViolation: 'Overlap detected: API freeze (14:00) overlaps UI integration (13:30).',
    criticAction: 'Critic shifted integration window to 14:15–18:00 with buffer.',
    finalOutput: 'Verified 0 overlaps · Critical path locked · 6/6 Node checks PASS.',
  },
];

function LiveAxiomLab() {
  const { theme } = useTheme();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [step, setStep] = useState<number>(4); // 0 idle, 1 analyst, 2 violation, 3 critic, 4 verified
  const [running, setRunning] = useState(false);

  const scenario = AXIOM_SCENARIOS[scenarioIdx];

  const runLoop = () => {
    if (running) return;
    setRunning(true);
    setStep(1);
    setTimeout(() => setStep(2), 550);
    setTimeout(() => setStep(3), 1150);
    setTimeout(() => {
      setStep(4);
      setRunning(false);
    }, 1800);
  };

  return (
    <div className="mb-10 overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#10131a]/95 via-[#0a0c10]/95 to-[#07080a] p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#07080a] uppercase"
              style={{ backgroundColor: theme.accent }}
            >
              <Bot className="h-3.5 w-3.5" /> Interactive Flagship Demo
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] text-[#e2e4e9]">
              YIP Kerala (K-DISC) Selected
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-[#f3f3ee] sm:text-3xl">
            AXIOM Live Verification Simulator
          </h3>
          <p className="mt-1 text-xs text-[#989ca6] sm:text-sm">
            Test how Sebin&apos;s multi-agent controller catches constraint violations before answers reach the user.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {AXIOM_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setScenarioIdx(idx);
                setStep(4);
              }}
              className={`rounded-xl px-3 py-2 font-mono-tech text-[11px] transition-colors ${
                scenarioIdx === idx
                  ? 'bg-white/14 font-semibold text-[#f3f3ee]'
                  : 'border border-white/10 bg-white/[0.02] text-[#989ca6] hover:text-[#f3f3ee]'
              }`}
            >
              {sc.label}
            </button>
          ))}
          <button
            type="button"
            onClick={runLoop}
            disabled={running}
            data-cursor="SIMULATE"
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-mono-tech text-[11px] font-semibold text-[#07080a] transition-transform active:scale-95 disabled:opacity-60"
            style={{ backgroundColor: theme.accent }}
          >
            {running ? <RotateCcw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
            <span>{running ? 'Verifying...' : 'Run AXIOM Loop'}</span>
          </button>
        </div>
      </div>

      {/* Prompt bar */}
      <div className="mt-4 rounded-2xl border border-white/[0.08] bg-black/40 px-4 py-3 font-mono-tech text-xs text-[#d4d6dc]">
        <span style={{ color: theme.accent }}>prompt$</span> {scenario.prompt}
      </div>

      {/* 4-Stage Pipeline */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div
          className={`rounded-2xl border p-4 transition-all ${
            step >= 1 ? 'border-white/25 bg-white/[0.04]' : 'border-white/[0.06] bg-white/[0.01] opacity-40'
          }`}
        >
          <p className="font-mono-tech text-[10px] tracking-widest uppercase" style={{ color: theme.accent }}>
            01 // ANALYST
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#e2e4e9]">{scenario.analyst}</p>
        </div>

        <div
          className={`rounded-2xl border p-4 transition-all ${
            step >= 2 ? 'border-amber-400/40 bg-amber-500/[0.06]' : 'border-white/[0.06] bg-white/[0.01] opacity-40'
          }`}
        >
          <p className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-widest text-amber-300 uppercase">
            <AlertTriangle className="h-3 w-3" /> 02 // CONTROLLER CHECK
          </p>
          <p className="mt-2 text-xs leading-relaxed text-amber-100">{scenario.draftViolation}</p>
        </div>

        <div
          className={`rounded-2xl border p-4 transition-all ${
            step >= 3 ? 'border-sky-400/40 bg-sky-500/[0.06]' : 'border-white/[0.06] bg-white/[0.01] opacity-40'
          }`}
        >
          <p className="font-mono-tech text-[10px] tracking-widest text-sky-300 uppercase">
            03 // CRITIC REVISION
          </p>
          <p className="mt-2 text-xs leading-relaxed text-sky-100">{scenario.criticAction}</p>
        </div>

        <div
          className={`rounded-2xl border p-4 transition-all ${
            step >= 4 ? 'bg-white/[0.05]' : 'border-white/[0.06] bg-white/[0.01] opacity-40'
          }`}
          style={{ borderColor: step >= 4 ? `rgba(${theme.accentRgb}, 0.55)` : undefined }}
        >
          <p
            className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-widest uppercase"
            style={{ color: theme.accent }}
          >
            <CheckCircle2 className="h-3 w-3" /> 04 // VERIFIED OUTPUT
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#f3f3ee]">{scenario.finalOutput}</p>
        </div>
      </div>
    </div>
  );
}

function SmartNavInteractivePreview() {
  const [tab, setTab] = useState<'ai' | 'places' | 'weather' | 'sos'>('ai');

  const content = {
    ai: {
      title: 'Groq AI Itinerary',
      badge: '142ms',
      line1: '09:00 AM · Scenic Ridge Viewpoint (Low crowd)',
      line2: '12:30 PM · Local Spice Kitchen (4.8★ via Foursquare)',
    },
    places: {
      title: 'Nearby Discovery',
      badge: 'GOOGLE MAPS + FSQ',
      line1: '18 Attractions · 12 Cafes · 6 Stays within 3km',
      line2: 'Turn-by-turn safety-aware route active',
    },
    weather: {
      title: 'Open-Meteo Telemetry',
      badge: '22°C CLEAR',
      line1: 'Visibility 10km · Rain chance 8% · Wind 6 km/h',
      line2: 'Optimal travel advisory for next 6 hours',
    },
    sos: {
      title: 'Supabase Emergency SOS',
      badge: 'ARMED',
      line1: 'Live coordinates encrypted & ready for 1-tap share',
      line2: 'Authenticated session verified via Supabase Auth',
    },
  }[tab];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090d] p-4">
      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px]">
        <span className="flex items-center gap-1.5 text-[#5b8def]">
          <MapPin className="h-3.5 w-3.5" /> SMARTNAV MOBILE OS
        </span>
        <span className="rounded bg-white/[0.06] px-2 py-0.5 text-[#d4d6dc]">{content.badge}</span>
      </div>

      {/* Interactive Phone Screen Pills */}
      <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl border border-white/[0.07] bg-black/50 p-1">
        {(
          [
            { id: 'ai', label: 'Groq' },
            { id: 'places', label: 'Places' },
            { id: 'weather', label: 'Meteo' },
            { id: 'sos', label: 'SOS' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTab(item.id);
            }}
            className={`rounded-lg py-1 font-mono-tech text-[10px] transition-colors ${
              tab === item.id
                ? item.id === 'sos'
                  ? 'bg-rose-500 font-semibold text-white'
                  : 'bg-[#5b8def] font-semibold text-[#07080a]'
                : 'text-[#989ca6] hover:text-[#f3f3ee]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 font-mono-tech text-[10px]">
        <div className="flex items-center justify-between text-[#f3f3ee]">
          <span className="font-semibold">{content.title}</span>
          {tab === 'weather' ? (
            <CloudSun className="h-3.5 w-3.5 text-[#38bdf8]" />
          ) : tab === 'sos' ? (
            <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />
          ) : (
            <MapPin className="h-3.5 w-3.5 text-[#5b8def]" />
          )}
        </div>
        <p className="mt-1.5 text-[#c7cad1]">{content.line1}</p>
        <p className="mt-1 text-[#989ca6]">{content.line2}</p>
      </div>
    </div>
  );
}

function AxiomCardVisualizer() {
  const { theme } = useTheme();
  const agents = [
    { name: 'Analyst', role: 'Constraint Parse' },
    { name: 'Generator', role: 'Draft Synthesis' },
    { name: 'Controller', role: 'Tool Check' },
    { name: 'Critic', role: 'Claim Audit' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090d] p-4">
      <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#989ca6]">
        <span className="flex items-center gap-1.5" style={{ color: theme.accent }}>
          <Bot className="h-3.5 w-3.5" /> MULTI-AGENT LOOP
        </span>
        <span
          className="rounded px-2 py-0.5"
          style={{ backgroundColor: `rgba(${theme.accentRgb}, 0.14)`, color: theme.accent }}
        >
          6/6 TESTS PASS
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.name}
            animate={{
              borderColor: [
                'rgba(255,255,255,0.08)',
                `rgba(${theme.accentRgb}, 0.65)`,
                'rgba(255,255,255,0.08)',
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.65 }}
            className="rounded-xl border bg-white/[0.03] p-2.5 text-center"
          >
            <p className="font-mono-tech text-[11px] font-semibold text-[#f3f3ee]">{agent.name}</p>
            <p className="mt-0.5 font-mono-tech text-[9px] text-[#989ca6]">{agent.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AutoKraftVisualizer() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090d] p-4">
      <div className="flex items-center justify-between font-mono-tech text-[10px]">
        <span className="flex items-center gap-1.5 text-[#ff8a4c]">
          <Car className="h-3.5 w-3.5" /> E-COMMERCE ENGINE
        </span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">VERCEL LIVE</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 font-mono-tech text-[10px] sm:grid-cols-4">
        {['Catalog UI', 'Cart State', 'Inventory API', 'MongoDB'].map((step, idx) => (
          <div key={step} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2 text-center">
            <span className="block text-[9px] text-[#ff8a4c]">0{idx + 1}</span>
            <span className="text-[#f3f3ee]">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExploreIndiaVisualizer() {
  const states = ['Kerala', 'Rajasthan', 'Himachal', 'Delhi'];
  const [selected, setSelected] = useState(0);
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07090d] p-4">
      <div className="flex items-center justify-between font-mono-tech text-[10px]">
        <span className="flex items-center gap-1.5 text-[#38bdf8]">
          <Compass className="h-3.5 w-3.5" /> STATE EXPLORER
        </span>
        <span className="rounded bg-[#38bdf8]/15 px-2 py-0.5 text-[#38bdf8]">NASA SPACE APPS</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {states.map((st, idx) => (
          <button
            key={st}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(idx);
            }}
            className={`rounded-lg px-2.5 py-1 font-mono-tech text-[10px] transition-colors ${
              selected === idx
                ? 'bg-[#38bdf8] font-semibold text-[#07080a]'
                : 'border border-white/10 bg-white/[0.03] text-[#989ca6] hover:text-[#f3f3ee]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>
      <p className="mt-2.5 font-mono-tech text-[10px] text-[#989ca6]">
        Express API serving <span className="text-[#f3f3ee]">{states[selected]}</span> weather &amp;
        attractions.
      </p>
    </div>
  );
}

function MiniCalculator() {
  const { theme } = useTheme();
  const [expr, setExpr] = useState('24*7+42');
  const [result, setResult] = useState('210');

  const evaluate = (nextExpr: string) => {
    try {
      if (!/^[0-9+\-*/.() ]+$/.test(nextExpr) || !nextExpr.trim()) {
        setResult('—');
        return;
      }
      const val = Function(`"use strict"; return (${nextExpr})`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        setResult(String(Number(val.toFixed(4))));
      } else {
        setResult('Err');
      }
    } catch {
      setResult('...');
    }
  };

  const press = (key: string) => {
    if (key === 'C') {
      setExpr('');
      setResult('0');
      return;
    }
    if (key === '=') {
      evaluate(expr);
      return;
    }
    const next = expr + key;
    setExpr(next);
    evaluate(next);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#07090d] p-4">
      <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] text-[#989ca6]">
        <span className="flex items-center gap-1.5" style={{ color: theme.accent }}>
          <Calculator className="h-3.5 w-3.5" /> LIVE MINI CALC
        </span>
        <span>INTERACTIVE DEMO</span>
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-black/50 px-3 py-2 text-right font-mono-tech">
        <div className="truncate text-[11px] text-[#989ca6]">{expr || '0'}</div>
        <div className="text-lg font-semibold text-[#f3f3ee]">{result}</div>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5 font-mono-tech text-xs">
        {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'].map(
          (btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => press(btn)}
              style={
                btn === '='
                  ? { backgroundColor: theme.accent, color: '#07080a' }
                  : ['/', '*', '-', '+'].includes(btn)
                    ? { color: theme.accent }
                    : undefined
              }
              className={`rounded-lg py-2 transition-transform active:scale-95 ${
                btn === '='
                  ? 'font-bold'
                  : ['/', '*', '-', '+'].includes(btn)
                    ? 'bg-white/10 hover:bg-white/15'
                    : 'bg-white/[0.04] text-[#f3f3ee] hover:bg-white/10'
              }`}
            >
              {btn}
            </button>
          )
        )}
      </div>
    </div>
  );
}

function getVisualizer(id: string) {
  switch (id) {
    case 'axiom':
      return <AxiomCardVisualizer />;
    case 'smartnav':
      return <SmartNavInteractivePreview />;
    case 'autokraft':
      return <AutoKraftVisualizer />;
    default:
      return <ExploreIndiaVisualizer />;
  }
}

interface ProjectsSectionProps {
  selectedProjectId: string | null;
  onSelectProjectId: (id: string | null) => void;
}

export function ProjectsSection({
  selectedProjectId,
  onSelectProjectId,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('ALL');
  const { theme } = useTheme();

  const activeProject: ProjectItem | null =
    selectedProjectId ? (PROJECTS.find((p) => p.id === selectedProjectId) ?? null) : null;

  const setActiveProject = (project: ProjectItem | null) => {
    onSelectProjectId(project ? project.id : null);
  };

  const visibleProjects =
    filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p
              className="font-mono-tech text-xs tracking-[0.22em] uppercase"
              style={{ color: theme.accent }}
            >
              02 // SELECTED WORKS &amp; LIVE SANDBOXES
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#f3f3ee] sm:text-5xl">
              <RevealText text="Engineered systems & live builds." />
            </h2>
          </div>

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-white/[0.025] p-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`relative shrink-0 rounded-xl px-3.5 py-1.5 font-mono-tech text-[11px] tracking-wide transition-colors ${
                  filter === cat ? 'text-[#07080a]' : 'text-[#989ca6] hover:text-[#f3f3ee]'
                }`}
              >
                {filter === cat && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: theme.accent }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Live AXIOM Simulator */}
        <LiveAxiomLab />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              onClick={() => setActiveProject(project)}
              data-cursor="CASE STUDY"
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0d0f14]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-8"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ backgroundColor: `${project.accentColor}22` }}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-xs text-[#989ca6]">{project.index}</span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase"
                      style={{
                        borderColor: `${project.accentColor}45`,
                        color: project.accentColor,
                        backgroundColor: `${project.accentColor}12`,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#989ca6]">{project.year}</span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#f3f3ee] transition-colors sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#d4d6dc]">{project.subtitle}</p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f3f3ee] transition-all group-hover:rotate-45 group-hover:bg-white group-hover:text-[#07080a]">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#989ca6]">{project.summary}</p>

                <div className="mt-6">{getVisualizer(project.id)}</div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-[#c7cad1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                  <span className="text-[#989ca6]">{project.status}</span>
                  <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                        style={{ color: theme.accent }}
                      >
                        <span>Live Site</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#f3f3ee] hover:underline"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Frontend Craft + Live Interactive Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10 grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div
                className="flex items-center gap-2 font-mono-tech text-xs tracking-widest uppercase"
                style={{ color: theme.accent }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Frontend Craft &amp; UI Studies</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#f3f3ee]">
                Foundational UI Precision
              </h3>
              <p className="mt-2 text-sm text-[#989ca6]">
                Focused frontend studies built in pure HTML5, CSS3, and JavaScript to master layout
                fidelity, form validation, and real-time arithmetic state.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FRONTEND_CRAFT.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0b0d12] p-4"
                >
                  <h4 className="font-display text-base font-bold text-[#f3f3ee]">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#989ca6]">{item.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded bg-white/[0.04] px-2 py-0.5 font-mono-tech text-[10px] text-[#c7cad1]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <MiniCalculator />
          </div>
        </motion.div>
      </div>

      {/* Expandable Case-Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0e13] p-5 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#f3f3ee]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-3 pr-10">
                <span
                  className="rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase"
                  style={{
                    borderColor: `${activeProject.accentColor}50`,
                    color: activeProject.accentColor,
                  }}
                >
                  {activeProject.category}
                </span>
                <span className="font-mono-tech text-xs text-[#989ca6]">{activeProject.status}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold text-[#f3f3ee] sm:text-4xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-base text-[#d4d6dc]">{activeProject.subtitle}</p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5"
                  >
                    <p className="font-mono-tech text-[10px] tracking-wider text-[#989ca6] uppercase">
                      {m.label}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#f3f3ee] sm:text-lg">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-black/40 p-4">
                <p
                  className="font-mono-tech text-[10px] tracking-widest uppercase"
                  style={{ color: theme.accent }}
                >
                  SYSTEM ARCHITECTURE
                </p>
                <p className="mt-2 font-mono-tech text-xs leading-relaxed text-[#e2e4e9]">
                  {activeProject.architectureNote}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono-tech text-xs tracking-widest text-[#989ca6] uppercase">
                  KEY ENGINEERING CONTRIBUTIONS
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm text-[#d4d6dc]">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeProject.accentColor }}
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[11px] text-[#f3f3ee]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {activeProject.liveUrl && (
                    <Magnetic>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-tech text-xs font-semibold text-[#07080a]"
                        style={{ backgroundColor: theme.accent }}
                      >
                        <span>Visit Live</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Magnetic>
                  )}
                  {activeProject.githubUrl && (
                    <Magnetic>
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono-tech text-xs text-[#f3f3ee]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </Magnetic>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
