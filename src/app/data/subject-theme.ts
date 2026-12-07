import type { SubjectThemeColor } from '../core/models/curriculum.models';

export interface SubjectThemeTokens {
  label: string;
  text: string;
  subtleText: string;
  softBg: string;
  border: string;
  hoverBorder: string;
  solidBg: string;
  solidHoverBg: string;
  progressFill: string;
  ring: string;
}

export const SUBJECT_THEME_MAP: Record<SubjectThemeColor, SubjectThemeTokens> = {
  blue: {
    label: 'Mavi',
    text: 'text-blue-700 dark:text-blue-300',
    subtleText: 'text-blue-600 dark:text-blue-400',
    softBg: 'bg-blue-50 dark:bg-blue-950/50',
    border: 'border-blue-200 dark:border-blue-900/70',
    hoverBorder: 'hover:border-blue-300 dark:hover:border-blue-700',
    solidBg: 'bg-blue-600 dark:bg-blue-500',
    solidHoverBg: 'hover:bg-blue-700 dark:hover:bg-blue-400',
    progressFill: 'bg-blue-600 dark:bg-blue-400',
    ring: 'focus-visible:ring-blue-500',
  },
  indigo: {
    label: 'İndigo / Mor',
    text: 'text-indigo-700 dark:text-indigo-300',
    subtleText: 'text-indigo-600 dark:text-indigo-400',
    softBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    border: 'border-indigo-200 dark:border-indigo-900/70',
    hoverBorder: 'hover:border-indigo-300 dark:hover:border-indigo-700',
    solidBg: 'bg-indigo-600 dark:bg-indigo-500',
    solidHoverBg: 'hover:bg-indigo-700 dark:hover:bg-indigo-400',
    progressFill: 'bg-indigo-600 dark:bg-indigo-400',
    ring: 'focus-visible:ring-indigo-500',
  },
  amber: {
    label: 'Kehribar / Turuncu',
    text: 'text-amber-700 dark:text-amber-300',
    subtleText: 'text-amber-600 dark:text-amber-400',
    softBg: 'bg-amber-50 dark:bg-amber-950/50',
    border: 'border-amber-200 dark:border-amber-900/70',
    hoverBorder: 'hover:border-amber-300 dark:hover:border-amber-700',
    solidBg: 'bg-amber-600 dark:bg-amber-500',
    solidHoverBg: 'hover:bg-amber-700 dark:hover:bg-amber-400',
    progressFill: 'bg-amber-600 dark:bg-amber-400',
    ring: 'focus-visible:ring-amber-500',
  },
  emerald: {
    label: 'Zümrüt Yeşili',
    text: 'text-emerald-700 dark:text-emerald-300',
    subtleText: 'text-emerald-600 dark:text-emerald-400',
    softBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    border: 'border-emerald-200 dark:border-emerald-900/70',
    hoverBorder: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    solidBg: 'bg-emerald-600 dark:bg-emerald-500',
    solidHoverBg: 'hover:bg-emerald-700 dark:hover:bg-emerald-400',
    progressFill: 'bg-emerald-600 dark:bg-emerald-400',
    ring: 'focus-visible:ring-emerald-500',
  },
};
