import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Command, FileText, Menu, Palette, X } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { ScrambleText } from './KineticText';
import { PROFILE } from '../data/resume';
import { useTheme } from '../context/themeConfig';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

export function Navbar({ onOpenCommand, onOpenResume }: NavbarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, cycleTheme } = useTheme();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} IST`);
      } catch {
        setTimeStr('IST LIVE');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);

    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#07080a]/75 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <motion.div
          style={{
            scaleX,
            background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary}, ${theme.accent})`,
          }}
          className="h-[2px] origin-left"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 md:px-10 md:py-4">
          {/* Brand Monogram */}
          <Magnetic strength={0.2}>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-3"
              data-cursor="HOME"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] font-display text-sm font-bold text-[#f3f3ee] transition-all group-hover:scale-105"
                style={{ borderColor: `rgba(${theme.accentRgb}, 0.4)` }}
              >
                SJ
              </div>
              <div className="hidden sm:block">
                <p className="font-mono-tech text-xs font-medium tracking-wider text-[#f3f3ee]">
                  <ScrambleText text="SEBIN JOSEPH" />
                </p>
                <p className="font-mono-tech text-[10px] tracking-widest text-[#989ca6]">
                  PALAI · {timeStr}
                </p>
              </div>
            </a>
          </Magnetic>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="rounded-full px-3.5 py-1.5 font-mono-tech text-xs tracking-wide text-[#989ca6] transition-colors hover:bg-white/[0.07] hover:text-[#f3f3ee]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Theme Cycle Button */}
            <button
              type="button"
              onClick={cycleTheme}
              title={`Switch theme (Current: ${theme.name})`}
              data-cursor="THEME"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.035] px-3 py-2 font-mono-tech text-[11px] text-[#f3f3ee] transition-colors hover:border-white/25"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: theme.accent, boxShadow: `0 0 10px ${theme.accent}` }}
              />
              <span className="hidden sm:inline">{theme.label}</span>
              <Palette className="h-3.5 w-3.5 text-[#989ca6] sm:hidden" />
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              data-cursor="CMD"
              className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.035] px-3.5 py-2 font-mono-tech text-[11px] text-[#d4d6dc] transition-colors hover:border-white/25 sm:inline-flex"
            >
              <Command className="h-3 w-3" style={{ color: theme.accent }} />
              <span>⌘K</span>
            </button>

            {/* Resume Sheet Button */}
            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="CV"
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.035] px-3.5 py-2 font-mono-tech text-[11px] text-[#f3f3ee] transition-colors hover:border-white/25 md:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" style={{ color: theme.accent }} />
              <span>CV</span>
            </button>

            <Magnetic strength={0.2}>
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="EMAIL"
                className="hidden items-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-xs font-semibold text-[#07080a] transition-transform hover:scale-[1.03] sm:inline-flex"
                style={{ backgroundColor: theme.accent }}
              >
                <span>HIRE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f3f3ee] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="no-print fixed inset-0 z-40 flex flex-col justify-between bg-[#07080a]/96 px-6 pt-24 pb-24 backdrop-blur-2xl lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link, idx) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="flex items-baseline justify-between border-b border-white/10 py-3.5 text-left"
              >
                <span className="font-display text-3xl font-bold text-[#f3f3ee]">{link.label}</span>
                <span className="font-mono-tech text-xs" style={{ color: theme.accent }}>
                  0{idx + 1}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-mono-tech text-xs font-semibold text-[#07080a]"
              style={{ backgroundColor: theme.accent }}
            >
              <FileText className="h-4 w-4" />
              <span>VIEW PRINTABLE RESUME</span>
            </button>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-5 font-mono-tech text-xs text-[#989ca6]">
            <p>{PROFILE.email}</p>
            <p>{PROFILE.phone}</p>
          </div>
        </motion.div>
      )}
    </>
  );
}
