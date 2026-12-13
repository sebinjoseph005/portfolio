import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/resume';
import { useTheme } from '../context/themeConfig';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { theme } = useTheme();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6 print:static print:block print:bg-white print:p-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0c0e13] p-5 shadow-2xl sm:p-10 print:max-h-none print:overflow-visible print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none"
          >
            {/* Top Bar */}
            <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-widest uppercase" style={{ color: theme.accent }}>
                  VERIFIED CURRICULUM VITAE
                </p>
                <p className="text-xs text-[#989ca6]">Interactive View · Print / Save as PDF</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-xs font-semibold text-[#07080a]"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume view"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f3f3ee]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Structured CV Sheet */}
            <div className="space-y-6 text-sm">
              <div className="border-b border-white/10 pb-5">
                <h2 className="font-display text-3xl font-extrabold text-[#f3f3ee]">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 font-mono-tech text-xs text-[#989ca6]">
                  {PROFILE.email} · {PROFILE.phone} · {PROFILE.githubHandle} ·{' '}
                  {PROFILE.linkedinHandle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#d4d6dc]">{PROFILE.summary}</p>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs tracking-widest uppercase" style={{ color: theme.accent }}>
                  TECHNICAL SKILLS
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SKILL_GROUPS.map((g) => (
                    <div key={g.category} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <span className="font-semibold text-[#f3f3ee]">{g.category}: </span>
                      <span className="text-xs text-[#989ca6]">{g.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs tracking-widest uppercase" style={{ color: theme.accent }}>
                  EXPERIENCE &amp; LEADERSHIP
                </h3>
                <div className="mt-3 space-y-3">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-semibold text-[#f3f3ee]">
                          {exp.role} — {exp.organization}
                        </h4>
                        <span className="font-mono-tech text-xs text-[#989ca6]">{exp.period}</span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#d4d6dc]">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs tracking-widest uppercase" style={{ color: theme.accent }}>
                  PROJECTS
                </h3>
                <div className="mt-3 space-y-3">
                  {PROJECTS.map((p) => (
                    <div key={p.id} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-semibold text-[#f3f3ee]">
                          {p.title} — {p.subtitle}
                        </h4>
                        <span className="font-mono-tech text-[11px] text-[#989ca6]">{p.status}</span>
                      </div>
                      <p className="mt-1 font-mono-tech text-[11px]" style={{ color: theme.accent }}>
                        {p.stack.join(' · ')}
                      </p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#d4d6dc]">
                        {p.highlights.slice(0, 3).map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <h3 className="font-mono-tech text-xs tracking-widest uppercase" style={{ color: theme.accent }}>
                    EDUCATION
                  </h3>
                  <p className="mt-2 font-semibold text-[#f3f3ee]">{EDUCATION.degree}</p>
                  <p className="text-xs text-[#989ca6]">{EDUCATION.institution}</p>
                  <p className="mt-1 font-mono-tech text-xs text-[#d4d6dc]">
                    CGPA: {EDUCATION.cgpa} · {EDUCATION.status}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <h3 className="font-mono-tech text-xs tracking-widest uppercase" style={{ color: theme.accent }}>
                    ACHIEVEMENTS &amp; CERTIFICATIONS
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#d4d6dc]">
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                    {CERTIFICATIONS.slice(0, 3).map((c) => (
                      <li key={c.title}>
                        {c.title} ({c.issuer}, {c.year})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
