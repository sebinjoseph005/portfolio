import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, ExternalLink } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';
import { RevealText } from './KineticText';
import { useTheme } from '../context/themeConfig';

export function ExperienceSection() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  return (
    <section id="experience" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-8">
          <p
            className="font-mono-tech text-xs tracking-[0.22em] uppercase"
            style={{ color: theme.accent }}
          >
            03 // EXPERIENCE &amp; LEADERSHIP
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#f3f3ee] sm:text-5xl">
            <RevealText text="Shipping production software & leading campus innovation." />
          </h2>
        </div>

        <div ref={containerRef} className="relative mt-10 space-y-8 md:mt-12">
          {/* Background guide rail */}
          <div className="absolute top-4 bottom-4 left-5 w-[1px] bg-white/10 md:left-8" />
          {/* Scroll-drawn luminous beam */}
          <motion.div
            style={{ scaleY: lineScaleY, backgroundColor: theme.accent }}
            className="absolute top-4 bottom-4 left-5 w-[2px] origin-top md:left-8"
          />

          {EXPERIENCES.map((exp, idx) => {
            const Icon = exp.type === 'Internship' ? Briefcase : Award;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-14 md:pl-20"
              >
                <div
                  className="absolute top-1.5 left-0 flex h-10 w-10 items-center justify-center rounded-2xl border bg-[#0d1016] md:left-3"
                  style={{
                    borderColor: `rgba(${theme.accentRgb}, 0.45)`,
                    color: theme.accent,
                    boxShadow: `0 0 22px rgba(${theme.accentRgb}, 0.18)`,
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="rounded-3xl border border-white/[0.09] bg-[#0d0f14]/85 p-5 transition-colors hover:border-white/20 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] tracking-widest uppercase"
                        style={{ color: theme.accent }}
                      >
                        {exp.type} · {exp.period}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[#f3f3ee] sm:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 font-mono-tech text-xs sm:text-sm" style={{ color: theme.secondary }}>
                        {exp.organization}
                      </p>
                    </div>

                    {exp.projectLink && (
                      <a
                        href={exp.projectLink.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="LIVE"
                        className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-tech text-xs transition-colors"
                        style={{
                          borderColor: `rgba(${theme.accentRgb}, 0.4)`,
                          backgroundColor: `rgba(${theme.accentRgb}, 0.1)`,
                          color: theme.accent,
                        }}
                      >
                        <span>{exp.projectLink.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#989ca6] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-2xl border border-white/[0.05] bg-white/[0.02] p-3.5 text-xs leading-relaxed text-[#d4d6dc] sm:text-sm"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
