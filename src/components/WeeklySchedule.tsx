/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TimeBlock, DayOfWeek } from '../types';
import {
  Calendar,
  Clock,
  Dumbbell,
  GraduationCap,
  BookOpen,
  Moon,
  Car,
  Utensils,
  Sparkles,
  Droplets,
  CheckCircle,
  Circle,
  AlertTriangle,
} from 'lucide-react';

interface WeeklyScheduleProps {
  schedule: TimeBlock[];
  onToggleCompleteBlock: (blockId: string) => void;
  completedIds: string[];
}

const DAYS: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({
  schedule,
  onToggleCompleteBlock,
  completedIds,
}) => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredBlocks = schedule.filter((block) => {
    if (selectedDay !== 'all' && block.day !== selectedDay) return false;
    if (filterCategory !== 'all' && block.category !== filterCategory) return false;
    return true;
  });

  // Group by day
  const blocksByDay = DAYS.map((day) => ({
    day,
    blocks: filteredBlocks.filter((b) => b.day === day),
  }));

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'sport':
        return <Dumbbell className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'school':
        return <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />;
      case 'study':
        return <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
      case 'sleep':
        return <Moon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />;
      case 'travel':
        return <Car className="w-3.5 h-3.5 text-slate-500" />;
      case 'nutrition':
        return <Utensils className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />;
      case 'recovery':
        return <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  const getIntensityBadge = (intensity: string) => {
    switch (intensity) {
      case 'alta':
        return <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">Intensidad Alta</span>;
      case 'media':
        return <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">Intensidad Media</span>;
      case 'baja':
        return <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Intensidad Baja / Técnica</span>;
      case 'regenerativa':
        return <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">Regenerativo / Descanso</span>;
      default:
        return null;
    }
  };

  return (
    <section id="horario" className="scroll-mt-20">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 transition-colors">
        {/* Section title & filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Sección 2</span>
              <span aria-hidden="true">·</span>
              <span>Cronograma Semanal Optimizado</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">+10 FitPoints por entreno completado</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Plan Semanal Detallado
            </h2>
          </div>

          {/* Category Filter bar */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg text-xs overflow-x-auto">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === 'all'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterCategory('sport')}
              className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === 'sport'
                  ? 'bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Deporte
            </button>
            <button
              onClick={() => setFilterCategory('study')}
              className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === 'study'
                  ? 'bg-white dark:bg-slate-700 text-amber-700 dark:text-amber-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Estudio
            </button>
            <button
              onClick={() => setFilterCategory('school')}
              className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === 'school'
                  ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Colegio
            </button>
            <button
              onClick={() => setFilterCategory('recovery')}
              className={`px-2.5 py-1 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === 'recovery'
                  ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Recuperación
            </button>
          </div>
        </div>

        {/* Days Segmented Controller */}
        <div className="flex items-center gap-1.5 py-3 border-b border-slate-100 dark:border-slate-800 overflow-x-auto text-xs">
          <button
            onClick={() => setSelectedDay('all')}
            className={`px-3 py-1.5 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              selectedDay === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Semana Completa (Lun - Dom)
          </button>
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedDay === day
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule Display */}
        <div className="pt-5 space-y-6">
          {blocksByDay.map(({ day, blocks }) => {
            if (selectedDay !== 'all' && selectedDay !== day) return null;
            if (blocks.length === 0) return null;

            return (
              <div key={day} className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {day}
                  </h3>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {blocks.length} {blocks.length === 1 ? 'bloque' : 'bloques'}
                  </span>
                </div>

                <div className="space-y-2">
                  {blocks.map((block) => {
                    const isCompleted = completedIds.includes(block.id);
                    const isSportOrRecovery = block.category === 'sport' || block.category === 'recovery';

                    return (
                      <div
                        key={block.id}
                        className={`p-3.5 rounded-lg border transition-all ${
                          block.adjusted
                            ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 dark:border-amber-800/60'
                            : isCompleted
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/50'
                            : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            {/* Checkbox for sport/recovery completion */}
                            {isSportOrRecovery ? (
                              <button
                                type="button"
                                onClick={() => onToggleCompleteBlock(block.id)}
                                title={isCompleted ? 'Marcar como pendiente' : 'Marcar completado (+10 FitPoints)'}
                                className="mt-0.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
                              >
                                {isCompleted ? (
                                  <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-400 hover:text-emerald-500" />
                                )}
                              </button>
                            ) : (
                              <div className="mt-1 shrink-0 p-1 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600">
                                {getCategoryIcon(block.category)}
                              </div>
                            )}

                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-mono font-semibold tabular-nums text-slate-800 dark:text-slate-200">
                                  {block.startTime} - {block.endTime}
                                </span>
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                                <span className="capitalize text-slate-500 dark:text-slate-400">
                                  {block.category === 'school' ? 'Colegio' : block.category === 'sport' ? 'Deporte' : block.category === 'study' ? 'Estudio' : block.category}
                                </span>
                                {block.intensity !== 'n/a' && (
                                  <>
                                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                                    {getIntensityBadge(block.intensity)}
                                  </>
                                )}
                                {block.adjusted && (
                                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1 bg-amber-100 dark:bg-amber-900/40 px-1.5 py-0.5 rounded">
                                    <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
                                    Ajustado por IA
                                  </span>
                                )}
                              </div>

                              <h4 className={`text-sm font-semibold mt-1 text-slate-900 dark:text-white ${isCompleted ? 'line-through text-slate-500 dark:text-slate-400' : ''}`}>
                                {block.title}
                              </h4>

                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                                {block.description}
                              </p>

                              {block.adjustmentReason && (
                                <p className="text-xs font-medium text-amber-800 dark:text-amber-300 mt-1 bg-amber-50 dark:bg-amber-950/30 p-1.5 rounded">
                                  Motivo de adaptación: {block.adjustmentReason}
                                </p>
                              )}

                              {/* Hydration and Nutrition callouts */}
                              {(block.hydrationTip || block.nutritionTip) && (
                                <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                                  {block.hydrationTip && (
                                    <span className="flex items-center gap-1 text-cyan-700 dark:text-cyan-300">
                                      <Droplets className="w-3 h-3 text-cyan-500 shrink-0" />
                                      {block.hydrationTip}
                                    </span>
                                  )}
                                  {block.nutritionTip && (
                                    <span className="flex items-center gap-1 text-orange-700 dark:text-orange-300">
                                      <Utensils className="w-3 h-3 text-orange-500 shrink-0" />
                                      {block.nutritionTip}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* FitPoints pill for sport */}
                          {isSportOrRecovery && (
                            <div className="shrink-0 self-start sm:self-center">
                              {isCompleted ? (
                                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                                  +10 pts ganados
                                </span>
                              ) : (
                                <span className="text-xs font-medium text-slate-400 tabular-nums">
                                  +10 pts al cumplir
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
