import React from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

export const AntumLogo: React.FC<{
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ className = '', size = 'md' }) => {
  const heightClass =
    size === 'sm' ? 'h-5 sm:h-6' : size === 'lg' ? 'h-8 sm:h-9' : 'h-6 sm:h-7';

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/assets/aistudio/logo_colorida_marca.png"
        alt="Antum"
        className={`${heightClass} w-auto object-contain block dark:hidden`}
      />
      <img
        src="/assets/aistudio/logo_branca_marca.png"
        alt="Antum"
        className={`${heightClass} w-auto object-contain hidden dark:block`}
      />
    </span>
  );
};

export const ThemeToggle: React.FC<{
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
}> = ({ theme, onToggle, compact = false }) => {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0 ${
        compact ? 'p-2' : 'px-3 py-2 text-xs font-medium'
      }`}
    >
      {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
      {!compact && <span>{isDark ? 'Claro' : 'Escuro'}</span>}
    </button>
  );
};
