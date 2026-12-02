/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Printer, User, Moon, Sun, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenProfile: () => void;
  onPrint: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  fitPoints: number;
  levelTitle: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenProfile,
  onPrint,
  isDark,
  onToggleTheme,
  fitPoints,
  levelTitle,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#"
              className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-sm shadow-sm">
                FS
              </span>
              <span>FitScheduler AI</span>
            </a>
          </div>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a
              href="#diagnostico"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Diagnóstico
            </a>
            <a
              href="#horario"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Horario Semanal
            </a>
            <a
              href="#eventos"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Eventos y Ajustes
            </a>
            <a
              href="#fitpoints"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              FitPoints
            </a>
            <a
              href="#imprimible"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Formato Impresión
            </a>
          </nav>

          {/* Zone 3: Actions (Points indicator + Profile + Theme + Print button) */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-medium mr-1">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {fitPoints} pts
              </span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-slate-500 dark:text-slate-400 truncate max-w-[130px]">
                {levelTitle}
              </span>
            </div>

            <button
              onClick={onToggleTheme}
              aria-label="Alternar modo oscuro"
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={onOpenProfile}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              <span>Mi Perfil</span>
            </button>

            <button
              onClick={onPrint}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm hover:shadow transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir Horario</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
