/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, Printer, FileText } from 'lucide-react';
import { UserProfile, TimeBlock, WeeklyPlanData } from '../types';

interface PrintableViewProps {
  profile: UserProfile;
  schedule: TimeBlock[];
  diagnosis: WeeklyPlanData['diagnosis'];
  printSummaryText: string;
  onPrint: () => void;
}

export const PrintableView: React.FC<PrintableViewProps> = ({
  profile,
  schedule,
  diagnosis,
  printSummaryText,
  onPrint,
}) => {
  const [copied, setCopied] = useState(false);

  // Generate clean plaintext markdown if not already provided
  const generateMarkdownSummary = () => {
    if (printSummaryText && printSummaryText.includes('--- FORMATO LISTO PARA IMPRIMIR ---')) {
      return printSummaryText;
    }

    const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    let text = `--- FORMATO LISTO PARA IMPRIMIR ---
FitScheduler AI - Plan Semanal Optimizado
Usuario: ${profile.name} | Rol: ${profile.role} | Edad: ${profile.age} años
Deporte: ${profile.sport} (${profile.sportLevel.toUpperCase()}) | Meta: ${profile.bodyGoal}
Objetivos: ${profile.performanceGoals.join(', ')}
IMC: ${diagnosis.bmi} (${diagnosis.bmiCategory}) | Hidratación Objetivo: ${diagnosis.hydrationDailyGoalLiters} L/día | Sueño: ${diagnosis.sleepTargetHours} h/noche

CRONOGRAMA SEMANAL (LUNES A DOMINGO):
`;

    days.forEach((day) => {
      const dayBlocks = schedule.filter((b) => b.day === day);
      text += `\n[ ${day.toUpperCase()} ]\n`;
      if (dayBlocks.length === 0) {
        text += `  - Descanso programado\n`;
      } else {
        dayBlocks.forEach((b) => {
          const intensity = b.intensity !== 'n/a' ? ` [Intensidad: ${b.intensity}]` : '';
          const adjusted = b.adjusted ? ' *(ADAPTADO POR IA)*' : '';
          text += `  * ${b.startTime} - ${b.endTime} | ${b.title}${intensity}${adjusted}\n`;
          if (b.description) text += `    Detalle: ${b.description}\n`;
          if (b.hydrationTip) text += `    Hidratación: ${b.hydrationTip}\n`;
          if (b.nutritionTip) text += `    Nutrición: ${b.nutritionTip}\n`;
        });
      }
    });

    text += `\nRECORDATORIOS CLAVE:
1. Hidratación: 500ml de agua 45 min antes del entrenamiento + sorbos frecuentes.
2. Comida Pre-Entreno: Carbohidratos de fácil asimilación (plátano, miel o avena).
3. Comida Post-Entreno: Proteína magra + carbohidratos dentro de los 60 min.
4. Higiene del Sueño: Desconexión de pantallas 30 min antes de dormir.
-----------------------------------`;

    return text;
  };

  const fullText = generateMarkdownSummary();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Error copying text:', e);
    }
  };

  return (
    <section id="imprimible" className="scroll-mt-20">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 transition-colors">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Sección 5</span>
              <span aria-hidden="true">·</span>
              <span>Exportación Limpia y Minimalista</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">Sin distracciones</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Vista Imprimible y Copia Rápida
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '¡Copiado al portapapeles!' : 'Copiar Texto'}</span>
            </button>

            <button
              onClick={onPrint}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 rounded-lg shadow-sm transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Guardar en PDF</span>
            </button>
          </div>
        </div>

        {/* Clean block formatted as text ready to copy */}
        <div className="pt-4">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            Copia este bloque formateado directamente a tu bloc de notas, Google Docs o imprímelo en limpio en papel para pegarlo en tu escritorio o refrigerador:
          </p>

          <div className="relative">
            <pre className="p-4 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-800 font-mono text-xs whitespace-pre-wrap overflow-x-auto leading-relaxed max-h-96">
              {fullText}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
