/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScheduleEvent, DayOfWeek } from '../types';
import { Plus, Calendar, AlertCircle, Sparkles, CheckCircle2, History, Trophy } from 'lucide-react';

interface EventAdjustmentManagerProps {
  events: ScheduleEvent[];
  onAddEvent: (eventData: Omit<ScheduleEvent, 'id' | 'appliedAdjustment' | 'createdAt'>) => void;
  isAdjusting: boolean;
}

const DAYS: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const EventAdjustmentManager: React.FC<EventAdjustmentManagerProps> = ({
  events,
  onAddEvent,
  isAdjusting,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [day, setDay] = useState<DayOfWeek>('Jueves');
  const [time, setTime] = useState('08:30');
  const [type, setType] = useState<ScheduleEvent['type']>('exam');
  const [priority, setPriority] = useState<ScheduleEvent['priority']>('alta');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddEvent({
      title,
      day,
      time,
      type,
      priority,
      notes,
    });

    // Reset form
    setTitle('');
    setNotes('');
    setIsFormOpen(false);
  };

  return (
    <section id="eventos" className="scroll-mt-20">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 transition-colors">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Sección 3</span>
              <span aria-hidden="true">·</span>
              <span>Motor de Ajuste Reactivo IA</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">+5 FitPoints por registro anticipado</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Control de Eventos y Ajustes Dinámicos
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 rounded-lg shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isFormOpen ? 'Cerrar Formulario' : 'Añadir Evento o Examen'}</span>
          </button>
        </div>

        {/* Dynamic description banner */}
        <div className="my-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong>¿Cómo funciona el ajuste inteligente?</strong> Al registrar un examen o prueba académica, FitScheduler reduce automáticamente la intensidad del entrenamiento del día previo (descarga activa/movilidad) y libera bloques para estudio cognitivo sin romper tu hábito deportivo.
          </span>
        </div>

        {/* Add Event Form Modal/Drawer */}
        {isFormOpen && (
          <form onSubmit={handleSubmit} className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-emerald-300 dark:border-emerald-700/60 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Registrar Nuevo Evento Académico o Deportivo
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">
                  Nombre del Evento / Evaluación
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Prueba Coef. 2 de Física, Partido Final, Ensayo PAES..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Día de la Semana</label>
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value as DayOfWeek)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Hora Estimada</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md font-mono"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Tipo de Evento</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
                >
                  <option value="exam">Examen / Prueba Académica</option>
                  <option value="match">Partido / Competición Deportiva</option>
                  <option value="project">Entrega de Trabajo / Proyecto</option>
                  <option value="family">Compromiso Familiar / Social</option>
                  <option value="other">Otro</option>
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Nivel de Impacto / Estrés</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
                >
                  <option value="alta">Alta Prioridad (Impacto Alto en Horario)</option>
                  <option value="media">Prioridad Media</option>
                  <option value="baja">Prioridad Baja</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">
                  Notas para el Entrenador AI
                </label>
                <input
                  type="text"
                  placeholder="Ej. Necesito estudiar 2h la noche anterior; o requiero llegar 45m antes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isAdjusting}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md shadow-xs flex items-center gap-1.5"
              >
                {isAdjusting ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Re-optimizando con IA...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Adaptar Horario (+5 FitPoints)</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Event List with Applied Adjustments */}
        <div className="space-y-3">
          {events.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg">
              No hay eventos o exámenes registrados aún. Haz clic en "Añadir Evento o Examen" para que FitScheduler AI optimice tus cargas de entrenamiento.
            </div>
          ) : (
            events.map((evt) => (
              <div
                key={evt.id}
                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col md:flex-row md:items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{evt.day}</span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">{evt.time}</span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                    <span
                      className={`font-semibold ${
                        evt.type === 'exam'
                          ? 'text-amber-600 dark:text-amber-400'
                          : evt.type === 'match'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-blue-600 dark:text-blue-400'
                      }`}
                    >
                      {evt.type === 'exam'
                        ? 'Evaluación Académica'
                        : evt.type === 'match'
                        ? 'Partido Oficial'
                        : 'Proyecto'}
                    </span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                    <span className="text-slate-400 uppercase text-[10px]">Prioridad {evt.priority}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {evt.title}
                  </h4>

                  {evt.notes && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                      Nota del alumno: "{evt.notes}"
                    </p>
                  )}

                  {/* Concrete adjustment explanation */}
                  {evt.appliedAdjustment && (
                    <div className="mt-2 p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block font-semibold">Ajuste deportivo aplicado por FitScheduler:</strong>
                        <span>{evt.appliedAdjustment}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="shrink-0 text-right">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    +5 pts otorgados
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
