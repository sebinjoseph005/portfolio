import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/resume';
import { RevealText } from './KineticText';
import { useTheme } from '../context/themeConfig';

export function CredentialsSection() {
  const { theme } = useTheme();

  return (
    <section id="credentials" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-8">
          <p
            className="font-mono-tech text-xs tracking-[0.22em] uppercase"
            style={{ color: theme.accent }}
          >
            05 // EDUCATION &amp; CREDENTIALS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#f3f3ee] sm:text-5xl">
            <RevealText text="Academic foundation, workshops & honors." />
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0d0f14]/90 p-6 sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="flex items-center gap-2 font-mono-tech text-xs tracking-wider uppercase"
                  style={{ color: theme.accent }}
                >
                  <GraduationCap className="h-4 w-4" /> Education
                </span>
                <span
                  className="rounded-full border px-3 py-1 font-mono-tech text-[11px] font-semibold"
                  style={{
                    borderColor: `rgba(${theme.accentRgb}, 0.35)`,
                    backgroundColor: `rgba(${theme.accentRgb}, 0.1)`,
                    color: theme.accent,
                  }}
                >
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#f3f3ee]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-sm font-medium" style={{ color: theme.secondary }}>
                {EDUCATION.institution}
              </p>
              <p className="mt-1 font-mono-tech text-xs text-[#989ca6]">
                {EDUCATION.university} · {EDUCATION.status}
              </p>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-mono-tech text-[11px] tracking-widest text-[#989ca6] uppercase">
                SCHOOL EDUCATION
              </p>
              <div className="mt-3 space-y-2.5">
                {EDUCATION.schools.map((school) => (
                  <div
                    key={school.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-[#e2e4e9]">{school.name}</span>
                    <span className="shrink-0 font-mono-tech text-[11px] text-[#989ca6]">
                      {school.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-3xl border border-white/[0.09] bg-[#0d0f14]/90 p-6 sm:p-7"
            >
              <div
                className="flex items-center gap-2 font-mono-tech text-xs tracking-wider uppercase"
                style={{ color: theme.secondary }}
              >
                <BookOpen className="h-4 w-4" /> Certifications &amp; Workshops
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors hover:border-white/25"
                  >
                    <p className="text-sm font-semibold text-[#f3f3ee]">{cert.title}</p>
                    <div className="mt-3 flex items-center justify-between font-mono-tech text-[11px]">
                      <span className="text-[#989ca6]">{cert.issuer}</span>
                      <span
                        className="rounded bg-white/[0.06] px-2 py-0.5"
                        style={{ color: theme.accent }}
                      >
                        {cert.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="rounded-3xl border border-white/[0.09] bg-[#0d0f14]/90 p-6 sm:p-7"
            >
              <div
                className="flex items-center gap-2 font-mono-tech text-xs tracking-wider uppercase"
                style={{ color: theme.accent }}
              >
                <Trophy className="h-4 w-4" /> Achievements &amp; Recognition
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-xs leading-relaxed text-[#d4d6dc]"
                  >
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: theme.accent }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
