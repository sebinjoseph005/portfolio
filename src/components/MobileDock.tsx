import { Briefcase, Command, Cpu, FolderGit2, Mail } from 'lucide-react';
import { useTheme } from '../context/themeConfig';

interface MobileDockProps {
  onOpenCommand: () => void;
}

export function MobileDock({ onOpenCommand }: MobileDockProps) {
  const { theme } = useTheme();

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="no-print fixed right-0 bottom-4 left-0 z-40 flex justify-center px-4 md:hidden">
      <nav
        aria-label="Mobile quick dock"
        className="flex w-full max-w-sm items-center justify-between rounded-full border border-white/15 bg-[#0b0d12]/88 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => scrollTo('#projects')}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[#d4d6dc] active:scale-95"
        >
          <FolderGit2 className="h-4 w-4" style={{ color: theme.accent }} />
          <span className="font-mono-tech text-[9px]">Work</span>
        </button>

        <button
          type="button"
          onClick={() => scrollTo('#experience')}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[#d4d6dc] active:scale-95"
        >
          <Briefcase className="h-4 w-4" />
          <span className="font-mono-tech text-[9px]">Exp</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open quick command palette"
          className="flex h-11 w-11 items-center justify-center rounded-full text-[#07080a] shadow-lg active:scale-95"
          style={{
            backgroundColor: theme.accent,
            boxShadow: `0 0 20px rgba(${theme.accentRgb}, 0.4)`,
          }}
        >
          <Command className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollTo('#skills')}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[#d4d6dc] active:scale-95"
        >
          <Cpu className="h-4 w-4" />
          <span className="font-mono-tech text-[9px]">Stack</span>
        </button>

        <button
          type="button"
          onClick={() => scrollTo('#contact')}
          className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[#d4d6dc] active:scale-95"
        >
          <Mail className="h-4 w-4" />
          <span className="font-mono-tech text-[9px]">Hire</span>
        </button>
      </nav>
    </div>
  );
}
