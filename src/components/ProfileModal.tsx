/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, Check, Activity, Dumbbell, Clock } from 'lucide-react';
import { UserProfile, BodyGoal, ExperienceLevel } from '../types';
import { PRESET_PROFILES } from '../utils/initialData';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  isGenerating?: boolean;
}

const PERFORMANCE_OPTIONS = [
  'Fuerza',
  'Velocidad',
  'Fuerza explosiva',
  'Flexibilidad',
  'Resistencia cardio',
  'Agilidad & Reflejos',
  'Técnica y Coordinación',
  'Gestión del estrés',
];

const SPORT_OPTIONS = [
  'Fútbol',
  'Natación',
  'Gimnasio / Musculación',
  'Calistenia',
  'Básquetbol',
  'Atletismo / Running',
  'Vóleibol',
  'Tenis / Pádel',
  'Artes Marciales (Karate/Judo)',
  'Ciclismo',
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  isGenerating = false,
}) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  if (!isOpen) return null;

  const heightM = (formData.height || 170) / 100;
  const bmi = Number(((formData.weight || 60) / (heightM * heightM)).toFixed(1));

  const togglePerformanceGoal = (goal: string) => {
    const current = formData.performanceGoals || [];
    if (current.includes(goal)) {
      setFormData({ ...formData, performanceGoals: current.filter((g) => g !== goal) });
    } else {
      setFormData({ ...formData, performanceGoals: [...current, goal] });
    }
  };

  const handleApplyPreset = (preset: UserProfile) => {
    setFormData({ ...preset });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-2xl w-full p-6 transition-all text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Perfil de Atleta y Estudiante</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              FitScheduler AI adapta las cargas según tu edad, horario escolar y metas físicas.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Presets banner */}
        <div className="my-4 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-2">
            Perfiles de ejemplo rápidos (haz clic para autocompletar):
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESET_PROFILES.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(preset.profile)}
                className="px-2.5 py-1 text-xs font-medium bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md border border-slate-200 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-400 transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
          {/* Section 1: Basic Info */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              1. Datos Personales y Académicos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Nombre</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Rol / Nivel Académico</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="Estudiante Primaria (5°-6° Básico)">Estudiante Primaria (5°-6° Básico)</option>
                  <option value="Estudiante 7° Básico (Ciclo Menor)">Estudiante 7° Básico (Ciclo Menor)</option>
                  <option value="Estudiante 8° Básico">Estudiante 8° Básico</option>
                  <option value="Estudiante 1° Medio (Chile)">Estudiante 1° Medio (Chile)</option>
                  <option value="Estudiante 2° Medio (Chile)">Estudiante 2° Medio (Chile)</option>
                  <option value="Estudiante 3° Medio (Chile)">Estudiante 3° Medio (Chile)</option>
                  <option value="Estudiante 4° Medio (Egreso y PAES)">Estudiante 4° Medio (Egreso y PAES)</option>
                  <option value="Universitario / Instituto">Universitario / Instituto</option>
                  <option value="Trabajador / Profesional">Trabajador / Profesional</option>
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">
                  Edad (años)
                </label>
                <input
                  type="number"
                  min="8"
                  max="70"
                  required
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 15 })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Peso (kg)</label>
                  <input
                    type="number"
                    min="25"
                    max="180"
                    required
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 50 })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                </div>
                <div>
                  <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Altura (cm)</label>
                  <input
                    type="number"
                    min="100"
                    max="220"
                    required
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) || 160 })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Age alert rule reminder */}
            {formData.age <= 14 && (
              <div className="mt-2 p-2 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 rounded border border-amber-200 dark:border-amber-800/40 text-xs flex items-start gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <span>
                  <strong>Ajuste de seguridad por edad ({formData.age} años):</strong> FitScheduler priorizará técnica, agilidad y coordinación motriz, evitando cargas máximas axiales o fatiga desproporcionada.
                </span>
              </div>
            )}
          </div>

          {/* Section 2: Goals */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <Dumbbell className="w-3.5 h-3.5" />
              2. Metas de Composición Corporal y Rendimiento
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-3">
              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">
                  Meta de Composición Corporal
                </label>
                <select
                  value={formData.bodyGoal}
                  onChange={(e) => setFormData({ ...formData, bodyGoal: e.target.value as BodyGoal })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="gain_muscle">Ganar Masa Muscular (Hipertrofia)</option>
                  <option value="lose_weight">Perder Grasa / Definición</option>
                  <option value="maintain">Mantener Peso y Acondicionamiento</option>
                  <option value="recomp">Recomposición Corporal (Grasa a Músculo)</option>
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">
                  Índice de Masa Corporal (IMC Calculado)
                </label>
                <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800/80 rounded-md text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>IMC: {bmi} kg/m²</span>
                  <span className="text-slate-500">
                    {bmi < 18.5 ? 'Bajo peso' : bmi < 25 ? 'Normal' : 'Sobrepeso'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1 text-xs">
                Puntos de Enfoque en Rendimiento Físico (Selecciona los prioritarios):
              </label>
              <div className="flex flex-wrap gap-1.5">
                {PERFORMANCE_OPTIONS.map((goal) => {
                  const active = formData.performanceGoals.includes(goal);
                  return (
                    <button
                      type="button"
                      key={goal}
                      onClick={() => togglePerformanceGoal(goal)}
                      className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                        active
                          ? 'bg-emerald-600 text-white border-emerald-600 font-medium'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Sport & Level */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              3. Disciplina Deportiva y Nivel Actual
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Deporte Principal</label>
                <select
                  value={formData.sport}
                  onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  {SPORT_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Nivel de Experiencia</label>
                <select
                  value={formData.sportLevel}
                  onChange={(e) => setFormData({ ...formData, sportLevel: e.target.value as ExperienceLevel })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="rookie">Principiante / Rookie (Iniciación y técnica básica)</option>
                  <option value="recreational">Pasatiempo / Recreativo (Salud y disfrute)</option>
                  <option value="amateur">Amateur (Competitivo escolar o de club)</option>
                  <option value="advanced">Avanzado / Experimentado (Alto rendimiento)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Fixed Times */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              4. Horarios Fijos y Logística
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Inicio Clases</label>
                <input
                  type="time"
                  value={formData.schoolStart}
                  onChange={(e) => setFormData({ ...formData, schoolStart: e.target.value })}
                  className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md font-mono"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Fin Clases</label>
                <input
                  type="time"
                  value={formData.schoolEnd}
                  onChange={(e) => setFormData({ ...formData, schoolEnd: e.target.value })}
                  className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md font-mono"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Traslado (min)</label>
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={formData.travelMinutes}
                  onChange={(e) => setFormData({ ...formData, travelMinutes: parseInt(e.target.value) || 30 })}
                  className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md font-mono"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Sueño Obj. (h)</label>
                <input
                  type="number"
                  step="0.5"
                  min="6"
                  max="11"
                  value={formData.sleepHours}
                  onChange={(e) => setFormData({ ...formData, sleepHours: parseFloat(e.target.value) || 8 })}
                  className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md font-mono"
                />
              </div>
            </div>

            <div className="mt-2 text-xs">
              <label className="font-medium text-slate-700 dark:text-slate-300 block mb-1">Notas o Particularidades</label>
              <input
                type="text"
                placeholder="Ej. Preuniversitario los jueves, dolores de rodilla, club los sábados..."
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>
          </div>

          {/* Footer buttons */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Optimizando con IA...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Guardar y Optimizar Horario</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
