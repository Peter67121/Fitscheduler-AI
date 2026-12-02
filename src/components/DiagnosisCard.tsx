/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserProfile, WeeklyPlanData } from '../types';
import { Activity, Droplets, Moon, Compass, CheckCircle2, Flame, ShieldAlert } from 'lucide-react';

interface DiagnosisCardProps {
  profile: UserProfile;
  diagnosis: WeeklyPlanData['diagnosis'];
  onEditProfile: () => void;
}

export const DiagnosisCard: React.FC<DiagnosisCardProps> = ({
  profile,
  diagnosis,
  onEditProfile,
}) => {
  const isMinor = profile.age <= 14;
  const isHighSchool = profile.age >= 15 && profile.age <= 18;

  return (
    <section id="diagnostico" className="scroll-mt-20">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 transition-colors">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>FitScheduler AI</span>
              <span aria-hidden="true">·</span>
              <span>Diagnóstico Biomédico y Periodización</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">Activo</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Plan Personalizado: {profile.name}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {profile.role} · {profile.age} años · {profile.sport} ({profile.sportLevel.toUpperCase()})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onEditProfile}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Ajustar Datos de Perfil
            </button>
          </div>
        </div>

        {/* 4 Quantitative Metric Cards (Full width strip) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 py-5 border-b border-slate-100 dark:border-slate-800">
          {/* Metric 1: IMC */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>IMC Corporal</span>
              <Activity className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-xl font-bold tabular-nums font-mono text-slate-900 dark:text-white">
              {diagnosis.bmi} <span className="text-xs font-normal text-slate-500">kg/m²</span>
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
              {diagnosis.bmiCategory}
            </div>
          </div>

          {/* Metric 2: Sueño */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Sueño Objetivo</span>
              <Moon className="w-3.5 h-3.5 text-indigo-500" />
            </div>
            <div className="text-xl font-bold tabular-nums font-mono text-slate-900 dark:text-white">
              {diagnosis.sleepTargetHours} <span className="text-xs font-normal text-slate-500">h / noche</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Sin pantallas 30min antes
            </div>
          </div>

          {/* Metric 3: Hidratación */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Hidratación Mínima</span>
              <Droplets className="w-3.5 h-3.5 text-cyan-500" />
            </div>
            <div className="text-xl font-bold tabular-nums font-mono text-slate-900 dark:text-white">
              {diagnosis.hydrationDailyGoalLiters} <span className="text-xs font-normal text-slate-500">L / día</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              +500ml pre-entrenamiento
            </div>
          </div>

          {/* Metric 4: Foco de Rendimiento */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/70 dark:border-slate-700/60">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Puntos de Enfoque</span>
              <Compass className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {profile.performanceGoals.slice(0, 2).join(', ')}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              Meta: {profile.bodyGoal === 'gain_muscle' ? 'Hipertrofia' : profile.bodyGoal === 'lose_weight' ? 'Definición' : 'Rendimiento'}
            </div>
          </div>
        </div>

        {/* Detailed Analysis & Age Adaptation rules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-5">
          {/* Column 1 & 2: Diagnosis Text & Age specific advice */}
          <div className="lg:col-span-2 space-y-3">
            <div>
              <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Diagnóstico y Enfoque según Perfil de Edad
              </h2>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 mt-1">
                {diagnosis.ageGroupAnalysis}
              </p>
            </div>

            {/* Special Callout if 10-14 or Chilean High School */}
            {isMinor && (
              <div className="p-3 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/30 rounded-lg text-xs text-amber-900 dark:text-amber-200">
                <div className="font-semibold flex items-center gap-1 mb-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                  Regla Biológica de Carga (10 a 14 años):
                </div>
                <span>
                  Los cartílagos de crecimiento y el sistema nervioso central están en plena mielinización. FitScheduler programa sesiones de intensidad moderada, priorizando coordinación fina, agilidad multilateral y velocidad gestual antes de la fatiga muscular.
                </span>
              </div>
            )}

            {isHighSchool && (
              <div className="p-3 bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/30 rounded-lg text-xs text-blue-900 dark:text-blue-200">
                <div className="font-semibold flex items-center gap-1 mb-1">
                  <Flame className="w-3.5 h-3.5 text-blue-600" />
                  Estrategia Escolar Media (1° a 4° Medio):
                </div>
                <span>
                  Equilibrio estricto entre exigencia académica (pruebas, NEM, ensayos PAES) y preparación deportiva. La actividad física de intensidad media-alta actúa como protector neurocognitivo y reductor de cortisol, siempre que el horario proteja las horas de descanso nocturno.
                </span>
              </div>
            )}
          </div>

          {/* Column 3: Bullet points / Key Recommendations */}
          <div className="bg-slate-50 dark:bg-slate-800/40 rounded-lg p-4 border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">
              Protocolo Semanal Obligatorio
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {diagnosis.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-tight">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
