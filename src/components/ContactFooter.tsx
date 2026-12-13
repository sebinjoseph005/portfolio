import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/resume';
import { Magnetic } from './Magnetic';
import { RevealText } from './KineticText';
import { useTheme } from '../context/themeConfig';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const { theme } = useTheme();

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      message ||
        `Hi Sebin,\n\nI explored your portfolio and would love to connect regarding an opportunity.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="relative border-t border-white/[0.08] pt-20 pb-28 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p
              className="font-mono-tech text-xs tracking-[0.22em] uppercase"
              style={{ color: theme.accent }}
            >
              06 // INITIATE CONTACT
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] font-extrabold text-[#f3f3ee] sm:text-6xl">
              <RevealText text="Let's build something extraordinary." />
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#989ca6] sm:text-base">
              Available for software engineering internships, full-stack web &amp; React Native
              projects, and collaborative AI systems engineering.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                data-cursor="COPY"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 font-mono-tech text-xs text-[#f3f3ee] transition-colors hover:border-white/30"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4" style={{ color: theme.accent }} />
                  <span>{PROFILE.email}</span>
                </span>
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#989ca6]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                data-cursor="COPY"
                className="inline-flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] px-4 py-3 font-mono-tech text-xs text-[#f3f3ee] transition-colors hover:border-white/30"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4" style={{ color: theme.secondary }} />
                  <span>{PROFILE.phone}</span>
                </span>
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#989ca6]" />
                )}
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <Magnetic>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-tech text-xs text-[#f3f3ee] transition-colors hover:border-white/40"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-tech text-xs text-[#f3f3ee] transition-colors hover:border-white/40"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </Magnetic>
            </div>
          </div>

          <motion.form
            onSubmit={handleCompose}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/[0.09] bg-[#0d0f14]/90 p-5 sm:p-8 lg:col-span-5"
          >
            <p className="font-mono-tech text-xs tracking-widest text-[#989ca6] uppercase">
              DIRECT DISPATCH // MAILTO
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block font-mono-tech text-[11px] text-[#989ca6]">
                  YOUR NAME / TEAM
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter, Founder, or Collaborator"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f3f3ee] placeholder:text-[#5c606b] focus:border-white/40 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono-tech text-[11px] text-[#989ca6]">
                  PROJECT OR OPPORTUNITY BRIEF
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell Sebin about the role, build, or collaboration..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-[#f3f3ee] placeholder:text-[#5c606b] focus:border-white/40 focus:outline-none"
                />
              </div>
              <Magnetic className="w-full" strength={0.12}>
                <button
                  type="submit"
                  data-cursor="SEND"
                  className="flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-semibold tracking-wider text-[#07080a] uppercase transition-transform hover:scale-[1.01]"
                  style={{ backgroundColor: theme.accent }}
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </Magnetic>
            </div>
          </motion.form>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <p className="text-center font-mono-tech text-xs text-[#989ca6] sm:text-left">
            © {CURRENT_YEAR} SEBIN JOSEPH · CRAFTED IN PALAI, KERALA.
          </p>

          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-cursor="TOP"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono-tech text-xs text-[#f3f3ee] transition-colors hover:border-white/35"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
