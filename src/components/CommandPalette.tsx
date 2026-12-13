import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/resume';
import { THEMES, type ThemeId, useTheme } from '../context/themeConfig';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onSelectProject: (projectId: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const { setThemeId, theme } = useTheme();

  const jumpTo = (selector: string) => {
    onClose();
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsg(`${label} copied`);
      setTimeout(() => {
        setCopiedMsg(null);
        onClose();
      }, 650);
    } catch {
      onClose();
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      { id: 'nav-hero', group: 'Navigate', label: 'Top / Architecture Hero', hint: '#top', action: () => jumpTo('#top') },
      { id: 'nav-about', group: 'Navigate', label: 'Engineering Profile', hint: '#about', action: () => jumpTo('#about') },
      { id: 'nav-projects', group: 'Navigate', label: 'Selected Works & Live Sandboxes', hint: '#projects', action: () => jumpTo('#projects') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience & PALS Leadership', hint: '#experience', action: () => jumpTo('#experience') },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Matrix & CLI', hint: '#skills', action: () => jumpTo('#skills') },
      { id: 'nav-cred', group: 'Navigate', label: 'Education, YIP & Certifications', hint: '#credentials', action: () => jumpTo('#credentials') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact & Direct Dispatch', hint: '#contact', action: () => jumpTo('#contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies',
        label: `${p.title} — ${p.subtitle}`,
        hint: p.category,
        action: () => {
          onClose();
          onSelectProject(p.id);
        },
      })),
      {
        id: 'resume-sheet',
        group: 'Actions',
        label: 'Open Printable Resume Sheet',
        hint: 'PDF / View',
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        action: () => copyText(PROFILE.email, 'Email'),
      },
      {
        id: 'copy-phone',
        group: 'Actions',
        label: `Copy Phone (${PROFILE.phone})`,
        hint: 'Clipboard',
        action: () => copyText(PROFILE.phone, 'Phone'),
      },
      ...(Object.keys(THEMES) as ThemeId[]).map((id) => ({
        id: `theme-${id}`,
        group: 'Studio Theme',
        label: `Switch Theme → ${THEMES[id].name}`,
        hint: THEMES[id].label,
        action: () => {
          setThemeId(id);
          onClose();
        },
      })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onClose, onOpenResume, onSelectProject, setThemeId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  const safeIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, safeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-md sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#0c0e13]/95 shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 text-[#989ca6]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to section, open project, switch theme..."
                className="w-full bg-transparent text-sm text-[#f3f3ee] placeholder:text-[#6e7380] focus:outline-none"
              />
              {copiedMsg ? (
                <span
                  className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#07080a]"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Check className="h-3 w-3" /> {copiedMsg}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close command palette"
                  className="rounded-lg border border-white/10 p-1.5 text-[#989ca6] hover:text-[#f3f3ee]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono-tech text-xs text-[#989ca6]">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]"
                          style={{ color: isActive ? theme.accent : '#989ca6' }}
                        >
                          {item.group === 'Studio Theme' ? (
                            <Palette className="h-3.5 w-3.5" />
                          ) : item.group === 'Case Studies' ? (
                            <Sparkles className="h-3.5 w-3.5" />
                          ) : item.id === 'resume-sheet' ? (
                            <FileText className="h-3.5 w-3.5" />
                          ) : item.group === 'Actions' ? (
                            <Copy className="h-3.5 w-3.5" />
                          ) : (
                            <Terminal className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#f3f3ee]">{item.label}</p>
                          <p className="font-mono-tech text-[10px] text-[#989ca6]">{item.group}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {item.hint && (
                          <span className="hidden rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[10px] text-[#989ca6] sm:inline">
                            {item.hint}
                          </span>
                        )}
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform"
                          style={{
                            color: isActive ? theme.accent : '#6e7380',
                            transform: isActive ? 'translateX(2px)' : 'none',
                          }}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono-tech text-[10px] text-[#989ca6]">
              <span>SEBIN_OS // COMMAND PALETTE</span>
              <span className="hidden sm:inline">↑↓ Navigate · ↵ Run · Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
