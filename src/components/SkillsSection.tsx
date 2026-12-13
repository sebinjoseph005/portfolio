import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Terminal } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/resume';
import { RevealText } from './KineticText';
import { useTheme } from '../context/themeConfig';

function SkillCard({
  category,
  code,
  items,
  idx,
}: {
  category: string;
  code: string;
  items: string[];
  idx: number;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const { theme } = useTheme();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: idx * 0.07 }}
      onMouseMove={onMove}
      onMouseLeave={() => setMousePos((p) => ({ ...p, active: false }))}
      className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0d0f14]/85 p-6 transition-colors hover:border-white/20"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: mousePos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(${theme.accentRgb}, 0.12), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-[11px] tracking-widest" style={{ color: theme.accent }}>
            {code}
          </span>
          <span className="font-mono-tech text-[11px] text-[#989ca6]">
            {String(items.length).padStart(2, '0')} ITEMS
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#f3f3ee]">{category}</h3>

        <div className="mt-5 flex flex-wrap gap-2">
          {items.map((item) => (
            <motion.span
              key={item}
              whileHover={{ y: -2, scale: 1.03 }}
              className="rounded-xl border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono-tech text-xs text-[#e2e4e9] transition-colors hover:border-white/30 hover:text-white"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const PRESET_COMMANDS: Record<string, string[]> = {
  whoami: [
    `${PROFILE.name} — ${PROFILE.degree}`,
    `${PROFILE.college} (${PROFILE.university})`,
    `Status: ${PROFILE.semester} · CGPA ${PROFILE.cgpa} · Expected ${PROFILE.graduation}`,
  ],
  'stack --all': SKILL_GROUPS.map((g) => `[${g.category}] -> ${g.items.join(', ')}`),
  'axiom --status': [
    'AXIOM Multi-Agent Verification Framework (Team of 4)',
    'Pipeline: Analyst -> Generator -> Controller -> Critic',
    'Verification: 6 / 6 Node.js test groups PASSING',
    'Recognition: Selected for YIP – Young Innovators Programme Kerala (K-DISC)',
  ],
  contact: [
    `Email: ${PROFILE.email}`,
    `Phone: ${PROFILE.phone}`,
    `GitHub: ${PROFILE.githubHandle}`,
    `LinkedIn: ${PROFILE.linkedinHandle}`,
  ],
};

function SkillsCliTerminal() {
  const { theme } = useTheme();
  const [history, setHistory] = useState<Array<{ cmd: string; out: string[] }>>([
    { cmd: 'whoami', out: PRESET_COMMANDS.whoami },
  ]);
  const [input, setInput] = useState('');

  const runCmd = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const out = PRESET_COMMANDS[cmd] ?? [
      `Command "${cmd}" not found. Try: whoami, stack --all, axiom --status, contact, clear`,
    ];
    setHistory((prev) => [...prev.slice(-3), { cmd, out }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCmd(input);
    setInput('');
  };

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-white/12 bg-[#090b0f] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono-tech text-[11px] text-[#989ca6]">
            sebin@palai-dev:~/skills
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(PRESET_COMMANDS).map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCmd(cmd)}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-[#d4d6dc] hover:border-white/25"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5 font-mono-tech text-xs">
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1.5">
            <p className="text-[#f3f3ee]">
              <span style={{ color: theme.accent }}>sebin@dev:~$</span> {entry.cmd}
            </p>
            {entry.out.map((line) => (
              <p key={line} className="pl-3 text-[#989ca6]">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/[0.07] pt-3">
          <span style={{ color: theme.accent }}>sebin@dev:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type whoami, stack --all, axiom --status, contact..."
            className="w-full bg-transparent text-xs text-[#f3f3ee] placeholder:text-[#5c606b] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { theme } = useTheme();
  const [mode, setMode] = useState<'grid' | 'cli'>('grid');

  return (
    <section id="skills" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p
              className="font-mono-tech text-xs tracking-[0.22em] uppercase"
              style={{ color: theme.accent }}
            >
              04 // TECHNICAL MATRIX
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#f3f3ee] sm:text-5xl">
              <RevealText text="Stack, tools & engineering core." />
            </h2>
          </div>

          {/* Grid vs CLI Mode Switch */}
          <div className="flex items-center gap-1.5 self-start rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1.5 md:self-auto">
            <button
              type="button"
              onClick={() => setMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono-tech text-[11px] transition-colors ${
                mode === 'grid' ? 'text-[#07080a] font-semibold' : 'text-[#989ca6] hover:text-[#f3f3ee]'
              }`}
              style={mode === 'grid' ? { backgroundColor: theme.accent } : undefined}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('cli')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono-tech text-[11px] transition-colors ${
                mode === 'cli' ? 'text-[#07080a] font-semibold' : 'text-[#989ca6] hover:text-[#f3f3ee]'
              }`}
              style={mode === 'cli' ? { backgroundColor: theme.accent } : undefined}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>CLI Mode</span>
            </button>
          </div>
        </div>

        {mode === 'grid' ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <SkillCard
                key={group.category}
                category={group.category}
                code={group.code}
                items={group.items}
                idx={idx}
              />
            ))}
          </div>
        ) : (
          <SkillsCliTerminal />
        )}
      </div>
    </section>
  );
}
