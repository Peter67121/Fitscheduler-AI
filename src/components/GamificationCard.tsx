/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GamificationState, Badge } from '../types';
import { Trophy, Flame, Award, Brain, Shuffle, Droplets, Star, CheckCircle } from 'lucide-react';

interface GamificationCardProps {
  gamification: GamificationState;
  badges: Badge[];
}

export const GamificationCard: React.FC<GamificationCardProps> = ({
  gamification,
  badges,
}) => {
  // Level thresholds:
  // Level 1: 0 - 49 (Iniciado)
  // Level 2: 50 - 119 (Promesa Deportiva)
  // Level 3: 120 - 219 (Atleta Disciplinado)
  // Level 4: 220 - 349 (Maestro del Ritmo)
  // Level 5: 350+ (Élite Imparable)
  const currentPts = gamification.fitPoints;
  let nextThreshold = 120;
  let currentBase = 50;
  let levelTitle = 'Promesa Deportiva';

  if (currentPts < 50) {
    currentBase = 0;
    nextThreshold = 50;
    levelTitle = 'Rookie Iniciado';
  } else if (currentPts < 120) {
    currentBase = 50;
    nextThreshold = 120;
    levelTitle = 'Promesa Deportiva';
  } else if (currentPts < 220) {
    currentBase = 120;
    nextThreshold = 220;
    levelTitle = 'Atleta Disciplinado';
  } else if (currentPts < 350) {
    currentBase = 220;
    nextThreshold = 350;
    levelTitle = 'Maestro del Ritmo';
  } else {
    currentBase = 350;
    nextThreshold = 500;
    levelTitle = 'Élite Imparable';
  }

  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round(((currentPts - currentBase) / (nextThreshold - currentBase)) * 100))
  );

  const renderBadgeIcon = (icon: string) => {
    switch (icon) {
      case 'Award':
        return <Award className="w-5 h-5 text-amber-500" />;
      case 'Shuffle':
        return <Shuffle className="w-5 h-5 text-blue-500" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-rose-500" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-purple-500" />;
      case 'Droplets':
        return <Droplets className="w-5 h-5 text-cyan-500" />;
      default:
        return <Trophy className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <section id="fitpoints" className="scroll-mt-20">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 transition-colors">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Sección 4</span>
              <span aria-hidden="true">·</span>
              <span>Constancia y Recompensas</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">FitScheduler Club</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              Resumen de Gamificación: FitPoints y Medallas
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Streak Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 rounded-lg text-rose-700 dark:text-rose-300 text-xs font-bold">
              <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>Racha: {gamification.streakDays} días</span>
            </div>

            {/* Level badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-lg text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
              <span>Nivel {gamification.level}: {levelTitle}</span>
            </div>
          </div>
        </div>

        {/* Level Progress Bar & Points Summary */}
        <div className="py-5 border-b border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-slate-700 dark:text-slate-300">
              Puntaje Total: <strong className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">{currentPts}</strong> FitPoints
            </span>
            <span className="text-slate-500 dark:text-slate-400 tabular-nums">
              {nextThreshold - currentPts} pts para Nivel {gamification.level + 1}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Rules strip */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <strong className="text-emerald-600 dark:text-emerald-400">+10 pts</strong> Entreno completado
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <strong className="text-emerald-600 dark:text-emerald-400">+5 pts</strong> Registrar evento a tiempo
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <strong className="text-emerald-600 dark:text-emerald-400">+25 pts</strong> Racha de 5 días seguidos
            </span>
          </div>
        </div>

        {/* Medals & Badges Section */}
        <div className="pt-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Medallas y Logros de Disciplina
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {badges.map((badge) => {
              const isUnlocked = badge.unlocked;

              return (
                <div
                  key={badge.id}
                  className={`p-3.5 rounded-lg border transition-all flex items-start gap-3 ${
                    isUnlocked
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-800/50'
                      : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg shrink-0 ${
                      isUnlocked
                        ? 'bg-white dark:bg-slate-800 shadow-xs'
                        : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  >
                    {renderBadgeIcon(badge.icon)}
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {badge.name}
                      </h4>
                      {isUnlocked && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                      {badge.description}
                    </p>
                    {isUnlocked && badge.unlockedAt && (
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono block pt-0.5">
                        Desbloqueado
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
