import { motion } from 'framer-motion';
import { Code2, Compass, Globe, Layers } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { RevealText } from './KineticText';
import { useTheme } from '../context/themeConfig';

const PILLARS = [
  {
    icon: Layers,
    code: '01',
    title: 'Full-Stack Architecture',
    desc: 'Production React.js, Node.js, Express.js, MongoDB & Supabase platforms engineered for clarity and speed.',
  },
  {
    icon: Compass,
    code: '02',
    title: 'Mobile & Geo Systems',
    desc: 'React Native & Expo apps integrating Groq AI, Google Maps, Foursquare Places, Open-Meteo & live SOS.',
  },
  {
    icon: Code2,
    code: '03',
    title: 'Multi-Agent Verification',
    desc: 'Designing role-specialized LLM pipelines (Analyst, Generator, Critic) with deterministic constraint checkers.',
  },
  {
    icon: Globe,
    code: '04',
    title: 'Leadership & Craft',
    desc: 'PALS Student Representative bridging campus innovators and IIT alumni mentors across English, Hindi & Malayalam.',
  },
];

export function AboutSection() {
  const { theme } = useTheme();

  return (
    <section id="about" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p
                className="font-mono-tech text-xs tracking-[0.22em] uppercase"
                style={{ color: theme.accent }}
              >
                01 // ENGINEERING PROFILE
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight font-bold text-[#f3f3ee] sm:text-5xl">
                <RevealText text="Precision code meets real-world execution." />
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="mt-5 text-sm leading-relaxed text-[#989ca6] sm:text-base"
              >
                {PROFILE.summary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-7 flex flex-wrap gap-2"
              >
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-xs text-[#d4d6dc]"
                  >
                    Fluent: {lang}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0d0f14]/85 p-6 transition-colors hover:border-white/25 sm:p-7"
                >
                  <div
                    className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-35"
                    style={{ backgroundColor: theme.accent }}
                  />

                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110"
                      style={{ color: theme.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-xs text-[#989ca6]">{pillar.code}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#f3f3ee]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#989ca6]">{pillar.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
