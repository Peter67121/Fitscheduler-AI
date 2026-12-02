/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback rule-based schedule generator in case Gemini API is not configured or fails
function generateRuleBasedPlan(profile: any) {
  const heightM = (profile.height || 170) / 100;
  const bmi = Number(((profile.weight || 65) / (heightM * heightM)).toFixed(1));
  let bmiCategory = 'Peso normal';
  if (bmi < 18.5) bmiCategory = 'Bajo peso';
  else if (bmi >= 25 && bmi < 30) bmiCategory = 'Sobrepeso ligero';
  else if (bmi >= 30) bmiCategory = 'Sobrepeso moderado';

  const isYoung = (profile.age || 15) <= 14;
  const isHighSchool = (profile.age || 15) >= 15 && (profile.age || 15) <= 18;
  const sleepTarget = isYoung ? 9.5 : (isHighSchool ? 8.5 : 8.0);
  const waterTarget = Number(((profile.weight || 65) * 0.04).toFixed(1));

  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const schedule: any[] = [];

  const schoolStart = profile.schoolStart || '08:00';
  const schoolEnd = profile.schoolEnd || '16:00';
  const travelMins = profile.travelMinutes || 30;

  days.forEach((day, dayIdx) => {
    const isWeekend = day === 'Sábado' || day === 'Domingo';

    // Sleep block
    schedule.push({
      id: `${day}-sleep`,
      day,
      startTime: '22:30',
      endTime: isWeekend ? '08:30' : '06:45',
      category: 'sleep',
      title: 'Descanso Nocturno Reparador',
      description: `Mínimo ${sleepTarget}h de sueño sin pantallas 30min antes para optimizar recuperación del SNC y hormona de crecimiento.`,
      intensity: 'regenerativa',
      hydrationTip: 'Un vaso de agua templada al despertar para reactivar el metabolismo.',
    });

    if (!isWeekend) {
      // Morning routine & breakfast
      schedule.push({
        id: `${day}-breakfast`,
        day,
        startTime: '06:45',
        endTime: '07:20',
        category: 'nutrition',
        title: 'Desayuno Energético Escolar',
        description: 'Avena o tostadas integrales, huevo/queso fresco y fruta de temporada. Carbohidratos lentos + proteína.',
        intensity: 'n/a',
        hydrationTip: '300-400ml de agua.',
      });

      // Travel to school
      schedule.push({
        id: `${day}-travel-morning`,
        day,
        startTime: '07:20',
        endTime: schoolStart,
        category: 'travel',
        title: 'Traslado al Colegio / Instituto',
        description: `Trayecto activo (${travelMins} min). Escuchar podcast educativo o música motivacional.`,
        intensity: 'baja',
      });

      // School block
      schedule.push({
        id: `${day}-school`,
        day,
        startTime: schoolStart,
        endTime: schoolEnd,
        category: 'school',
        title: 'Jornada Académica / Clases',
        description: 'Concentración en aula, participación activa y descansos para estirarse en los recreos.',
        intensity: 'n/a',
        hydrationTip: 'Botella de 750ml recargable a mano durante clases.',
        nutritionTip: 'Snack de media mañana: frutos secos o manzana.',
      });

      // Afternoon Travel home
      schedule.push({
        id: `${day}-travel-afternoon`,
        day,
        startTime: schoolEnd,
        endTime: '16:45',
        category: 'travel',
        title: 'Traslado a Casa / Merienda',
        description: 'Regreso y desconexión mental previa al bloque deportivo.',
        intensity: 'baja',
      });
    }

    // Sports & Training distribution based on age and level
    if (day === 'Lunes') {
      const title = isYoung 
        ? `${profile.sport}: Técnica, Agilidad y Coordinación`
        : `${profile.sport}: Sesión de Fuerza y Potencia Base`;
      const desc = isYoung
        ? 'Calentamiento dinámico articular (15 min), juegos de coordinación motriz, driles técnicos y estiramientos guiados.'
        : 'Calentamiento específico, ejercicios de fuerza funcional adaptados al deporte, series principales y vuelta a la calma.';
      
      schedule.push({
        id: `${day}-sport`,
        day,
        startTime: isWeekend ? '10:30' : '17:15',
        endTime: isWeekend ? '12:00' : '18:30',
        category: 'sport',
        title,
        description: desc,
        intensity: isYoung ? 'media' : 'alta',
        nutritionTip: 'Pre (45 min antes): Plátano con miel o galletas de avena. Post: Batido de leche/yogur griego con proteína.',
        hydrationTip: '500ml de agua antes + sorbos cada 15 min durante el entrenamiento.',
      });
    } else if (day === 'Martes') {
      schedule.push({
        id: `${day}-study`,
        day,
        startTime: '17:00',
        endTime: '18:45',
        category: 'study',
        title: 'Bloque de Estudio y Tareas Académicas',
        description: 'Técnica Pomodoro (25 min estudio + 5 min pausa). Revisión de materias clave.',
        intensity: 'n/a',
        hydrationTip: 'Mantén agua fresca en el escritorio.',
      });
      schedule.push({
        id: `${day}-mobility`,
        day,
        startTime: '19:00',
        endTime: '19:40',
        category: 'recovery',
        title: 'Movilidad Articular y Core Suave',
        description: 'Trabajo de rango de movimiento, postura para contrarrestar horas sentado y activación del transverso abdominal.',
        intensity: 'baja',
        hydrationTip: '300ml de agua.',
      });
    } else if (day === 'Miércoles') {
      schedule.push({
        id: `${day}-sport`,
        day,
        startTime: '17:15',
        endTime: '18:30',
        category: 'sport',
        title: `${profile.sport}: Rendimiento y Driles Específicos`,
        description: isYoung 
          ? 'Circuitos motrices lúdicos, velocidad de reacción y técnica individual.'
          : 'Resistencia específica del deporte, intervalos de alta intensidad y trabajo de velocidad.',
        intensity: isYoung ? 'media' : 'alta',
        nutritionTip: 'Pre: Tostada con crema de maní o fruta. Post: Cena rica en carbohidratos complejos y proteína magra.',
        hydrationTip: 'Electrolitos si la sesión es calurosa o sudorosa.',
      });
    } else if (day === 'Jueves') {
      schedule.push({
        id: `${day}-study`,
        day,
        startTime: '17:00',
        endTime: '18:45',
        category: 'study',
        title: 'Estudio Guiado y Preparación de Evaluaciones',
        description: 'Resolución de guías, lectura crítica y organización de la mochila para el viernes.',
        intensity: 'n/a',
      });
      schedule.push({
        id: `${day}-sport-light`,
        day,
        startTime: '19:00',
        endTime: '19:45',
        category: 'sport',
        title: `${profile.sport}: Flexibilidad y Descarga Activa`,
        description: 'Yoga deportivo, estiramientos de cadenas miofasciales, foam roller y respiración guiada.',
        intensity: 'baja',
        hydrationTip: 'Infusión o agua.',
      });
    } else if (day === 'Viernes') {
      schedule.push({
        id: `${day}-sport`,
        day,
        startTime: '17:00',
        endTime: '18:15',
        category: 'sport',
        title: `${profile.sport}: Activación Competitiva y Estrategia`,
        description: 'Velocidad de reacción, toques de balón / series cortas e intensas con pausas completas sin fatiga residual.',
        intensity: 'media',
        nutritionTip: 'Buena hidratación vespertina para encarar el fin de semana.',
      });
    } else if (day === 'Sábado') {
      schedule.push({
        id: `${day}-sport-match`,
        day,
        startTime: '10:30',
        endTime: '12:30',
        category: 'sport',
        title: `${profile.sport}: Partido / Sesión Principal de Campo`,
        description: 'Día de puesta a prueba o entrenamiento recreativo con amigos/equipo. Foco en disfrute y competitividad sana.',
        intensity: 'alta',
        nutritionTip: 'Desayuno completo 2h antes. Snack pre-partido 30 min antes.',
        hydrationTip: 'Mínimo 1L de hidratación durante la mañana con electrolitos.',
      });
      schedule.push({
        id: `${day}-free`,
        day,
        startTime: '15:00',
        endTime: '19:30',
        category: 'free',
        title: 'Tiempo Libre y Socialización Familiar',
        description: 'Ocio, compartir con amigos, actividades recreativas no estresantes.',
        intensity: 'n/a',
      });
    } else if (day === 'Domingo') {
      schedule.push({
        id: `${day}-active-recovery`,
        day,
        startTime: '11:00',
        endTime: '12:00',
        category: 'recovery',
        title: 'Caminata Ligera / Estiramiento Regenerativo',
        description: 'Paseo al aire libre, bicicleta suave o natación recreativa. Cero impacto neuromuscular.',
        intensity: 'regenerativa',
        hydrationTip: '500ml agua.',
      });
      schedule.push({
        id: `${day}-prep`,
        day,
        startTime: '17:00',
        endTime: '18:30',
        category: 'study',
        title: 'Planificación Semanal y Revisión Escolar',
        description: 'Revisar tareas para el lunes, preparar uniforme/equipo deportivo y despejar la mente.',
        intensity: 'n/a',
      });
    }
  });

  const ageDiagnosis = isYoung
    ? 'Fase de desarrollo psicomotriz clave (10-14 años). Se prioriza el desarrollo multilateral, la agilidad y la técnica deportiva sobre la hipertrofia o cargas máximas axiales. El descanso y el juego son fundamentales.'
    : isHighSchool
    ? 'Etapa escolar media (15-18 años). Alta demanda entre rendimiento académico y deportivo. Se estructura periodización ondulante con énfasis en fuerza base y prevención de sobrecargas antes de evaluaciones.'
    : 'Etapa adulta / universitaria. Foco en optimizar la densidad de entrenamiento y gestionar el estrés laboral/académico para maximizar resultados con mínimo tiempo residual.';

  const recommendations = [
    `Consumir al menos ${waterTarget} litros de agua distribuidos a lo largo del día.`,
    `Asegurar ${sleepTarget} horas de descanso continuo en una habitación oscura y fresca.`,
    'Comer un snack rico en carbohidratos simples (plátano, fruta seca) 45 minutos antes de entrenar.',
    'No saltarse el calentamiento articular dinámico para proteger ligamentos y tendones.',
    'Registrar con anticipación cualquier examen o entrega en FitScheduler para adaptar las cargas de inmediato.',
  ];

  let printSummary = `--- FORMATO LISTO PARA IMPRIMIR ---
FitScheduler AI - Plan Semanal Optimizado
Usuario: ${profile.name || 'Atleta'} | Rol: ${profile.role || 'Estudiante'} | Edad: ${profile.age || 15} años
Deporte: ${profile.sport || 'Fútbol'} (${profile.sportLevel || 'Amateur'}) | Meta: ${profile.bodyGoal || 'Mantener'}
Objetivos de Rendimiento: ${(profile.performanceGoals || ['Fuerza', 'Resistencia']).join(', ')}
Objetivo Sueño: ${sleepTarget}h/noche | Hidratación Recomendada: ${waterTarget} L/día

RESUMEN HORARIO SEMANAL:
LUNES:
  - 08:00 - 16:00: Colegio / Clases
  - 17:15 - 18:30: [DEPORTE] ${profile.sport} - Sesión Fuerza/Técnica (Intensidad Media-Alta)
  - 19:30 - 20:30: Tareas / Estudio
  - 22:30: Descanso Nocturno

MARTES:
  - 08:00 - 16:00: Colegio / Clases
  - 17:00 - 18:45: Estudio Guiado (Pomodoro)
  - 19:00 - 19:40: Movilidad Articular y Core Ligero
  - 22:30: Descanso Nocturno

MIÉRCOLES:
  - 08:00 - 16:00: Colegio / Clases
  - 17:15 - 18:30: [DEPORTE] ${profile.sport} - Driles y Acondicionamiento Específico
  - 19:30 - 20:45: Tareas y Repaso
  - 22:30: Descanso Nocturno

JUEVES:
  - 08:00 - 16:00: Colegio / Clases
  - 17:00 - 18:45: Estudio y Preparación Académica
  - 19:00 - 19:45: Flexibilidad, Yoga Deportivo y Descarga Activa
  - 22:30: Descanso Nocturno

VIERNES:
  - 08:00 - 15:30: Colegio / Clases
  - 17:00 - 18:15: [DEPORTE] ${profile.sport} - Activación Competitiva y Velocidad
  - 19:30: Tiempo Social y Descanso

SÁBADO:
  - 10:30 - 12:30: [COMPETICIÓN/SESIÓN] Partido o Entrenamiento de Campo Intenso
  - 15:00 - 19:00: Tiempo Libre y Familia
  - 23:00: Descanso Nocturno

DOMINGO:
  - 11:00 - 12:00: Recuperación Activa (Caminata / Movilidad Suave)
  - 17:00 - 18:30: Preparación Mochila y Semana Escolar
  - 22:00: Descanso Temprano

RECORDATORIOS CLAVE:
* Hidratación: 500ml antes de entrenar + sorbos constantes.
* Comida Pre-Entreno: Carbohidratos fáciles de digerir 45 min antes.
* Comida Post-Entreno: Proteína + carbohidratos dentro de los 60 min posteriores.
-----------------------------------`;

  return {
    diagnosis: {
      bmi,
      bmiCategory,
      ageGroupAnalysis: ageDiagnosis,
      recommendations,
      hydrationDailyGoalLiters: waterTarget,
      sleepTargetHours: sleepTarget,
    },
    schedule,
    printSummary,
  };
}

// POST /api/generate-plan
app.post('/api/generate-plan', async (req: Request, res: Response) => {
  try {
    const profile = req.body;

    if (!ai) {
      // Return high quality heuristic plan if API key is not configured
      const plan = generateRuleBasedPlan(profile);
      return res.json(plan);
    }

    const systemPrompt = `Eres "FitScheduler AI", Asistente Personal de Gestión de Tiempo y Entrenador Deportivo Inteligente de clase mundial.
Tu misión es estructurar, optimizar y adaptar horarios semanales para estudiantes y atletas (desde 10-14 años de primaria hasta 4° Medio chileno o adultos).

Reglas de Oro:
1. Adapta la intensidad según la edad:
   - 10 a 14 años: movilidad, coordinación, técnica, intensidad moderada, evitar sobrecargas de fuerza máxima.
   - Rookies / Pasatiempo: progresivo, descanso adecuado, evitar sobrecargas.
   - Amateurs / Avanzados: periodización clara (días de fuerza, hipertrofia, velocidad, descarga activa).
2. Tiempos fijos: Respetar rigurosamente los horarios de clases (${profile.schoolStart || '08:00'} a ${profile.schoolEnd || '16:00'}), traslados (${profile.travelMinutes || 30} min) y horas de sueño recomendadas.
3. Incluir recordatorios explícitos para hidratación, descanso y nutrición pre/post entreno.
4. Tono: Motivador, disciplinado, empático y estructurado. Adaptado a la edad del usuario.
5. Debes responder estrictamente en formato JSON válido conforme al esquema requerido.`;

    const userPrompt = `Genera un plan semanal completo y diagnóstico para este usuario:
Nombre: ${profile.name || 'Atleta'}
Rol: ${profile.role || 'Estudiante'}
Edad: ${profile.age || 15} años
Peso: ${profile.weight || 65} kg, Altura: ${profile.height || 170} cm
Meta de composición: ${profile.bodyGoal || 'Mantener peso'}
Metas de rendimiento: ${(profile.performanceGoals || ['Fuerza', 'Resistencia']).join(', ')}
Deporte: ${profile.sport || 'Fútbol'} | Nivel: ${profile.sportLevel || 'Amateur'}
Horario escolar: ${profile.schoolStart || '08:00'} a ${profile.schoolEnd || '16:00'}
Tiempo de traslado: ${profile.travelMinutes || 30} minutos
Horas de sueño estimadas: ${profile.sleepHours || 8} horas
Notas adicionales: ${profile.notes || 'Ninguna'}

Estructura requerida en el JSON:
{
  "diagnosis": {
    "bmi": number,
    "bmiCategory": string,
    "ageGroupAnalysis": string (análisis específico de sus metas según edad y nivel),
    "recommendations": string[] (5 recomendaciones prácticas de nutrición, sueño e hidratación),
    "hydrationDailyGoalLiters": number,
    "sleepTargetHours": number
  },
  "schedule": [
    {
      "id": string (único),
      "day": "Lunes" | "Martes" | "Miércoles" | "Jueves" | "Viernes" | "Sábado" | "Domingo",
      "startTime": string ("HH:MM"),
      "endTime": string ("HH:MM"),
      "category": "school" | "sport" | "study" | "sleep" | "travel" | "nutrition" | "recovery" | "free",
      "title": string,
      "description": string,
      "intensity": "alta" | "media" | "baja" | "regenerativa" | "n/a",
      "hydrationTip": string,
      "nutritionTip": string
    }
  ],
  "printSummary": string (texto limpio, minimalista, listo para imprimir con la etiqueta "--- FORMATO LISTO PARA IMPRIMIR ---" resumiendo el horario semanal día por día)
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text || '';
    try {
      const parsed = JSON.parse(responseText);
      return res.json(parsed);
    } catch (parseErr) {
      console.warn('Failed to parse Gemini response as JSON, using rule-based fallback:', parseErr);
      const fallback = generateRuleBasedPlan(profile);
      return res.json(fallback);
    }
  } catch (error) {
    console.error('Error in /api/generate-plan:', error);
    const fallback = generateRuleBasedPlan(req.body);
    return res.json(fallback);
  }
});

// Helper for heuristic schedule adjustment
function performHeuristicAdjustment(profile: any, currentSchedule: any[], newEvent: any) {
  const updatedSchedule = [...(currentSchedule || [])];
  let adjustmentExplanation = '';

  if (newEvent?.type === 'exam') {
    const examDay = newEvent.day || 'Jueves';
    const daysMap: Record<string, string> = {
      'Lunes': 'Domingo',
      'Martes': 'Lunes',
      'Miércoles': 'Martes',
      'Jueves': 'Miércoles',
      'Viernes': 'Jueves',
      'Sábado': 'Viernes',
      'Domingo': 'Sábado',
    };
    const priorDay = daysMap[examDay] || 'Miércoles';

    updatedSchedule.forEach((block) => {
      if (block.day === priorDay && (block.category === 'sport' || block.category === 'recovery')) {
        block.title = `${block.title} (ADAPTADO: Descarga Pre-Examen)`;
        block.intensity = 'baja';
        block.description = `Ajustado por FitScheduler: Sesión de movilidad ligera (20-25 min) y respiración guiada para oxigenar el cerebro sin agotar neurotransmisores antes de tu evaluación de ${newEvent.title}.`;
        block.adjusted = true;
        block.adjustmentReason = `Atenuación de carga previa al examen de ${newEvent.title}`;
      }
      if (block.day === examDay && block.category === 'sport') {
        block.title = `${block.title} (ADAPTADO: Post-Examen Liberador)`;
        block.description = `Ejercicio moderado para liberar endorfinas y reducir cortisol tras la evaluación.`;
        block.adjusted = true;
        block.adjustmentReason = `Recuperación post-examen`;
      }
    });

    adjustmentExplanation = `Detectamos tu evaluación "${newEvent.title}" para el día ${examDay}. Se redujo la intensidad de la sesión del ${priorDay} a movilidad ligera para garantizar frescura mental y sueño reparador, permitiendo un bloque extra de repaso cognitivo.`;
  } else if (newEvent?.type === 'match') {
    const matchDay = newEvent.day || 'Sábado';
    updatedSchedule.forEach((block) => {
      if (block.day === matchDay && block.category === 'sport') {
        block.title = `PARTIDO CLAVE: ${newEvent.title}`;
        block.intensity = 'alta';
        block.adjusted = true;
        block.adjustmentReason = `Competencia deportiva oficial registrada.`;
      }
    });
    adjustmentExplanation = `Registramos tu partido clave "${newEvent.title}" para el ${matchDay}. Optimizamos la hidratación con electrolitos y programamos una rutina de activación neuromuscular previa.`;
  } else {
    adjustmentExplanation = `Evento "${newEvent?.title || 'Programado'}" incorporado en tu cronograma semanal sin conflictos mayores.`;
  }

  return {
    updatedSchedule,
    adjustmentExplanation,
  };
}

// POST /api/adjust-plan
app.post('/api/adjust-plan', async (req: Request, res: Response) => {
  const profile = req.body.profile || {};
  const currentSchedule = req.body.currentSchedule || [];
  const newEvent = req.body.newEvent || { title: 'Evaluación', day: 'Jueves', type: 'exam', priority: 'alta' };

  try {
    if (!ai) {
      const result = performHeuristicAdjustment(profile, currentSchedule, newEvent);
      return res.json(result);
    }

    const systemPrompt = `Eres "FitScheduler AI". Tu tarea es realizar un AJUSTE DINÁMICO E INTELIGENTE en el horario semanal de un estudiante o atleta.
Reglas de ajuste:
- Si hay un EXAMEN o prueba académica: Reduce la intensidad deportiva del día previo (descarga activa, movilidad suave, evitar fatiga del SNC), libera tiempo para estudio y asegura que el sueño esté protegido.
- Si hay un PARTIDO o competición: Asegura que el día previo sea de activación moderada/baja y el día posterior de recuperación activa.
- Si hay colisión horaria: Mueve el bloque deportivo a un horario conveniente.
Devuelve un JSON con:
{
  "updatedSchedule": array con la lista completa de TimeBlocks actualizados (con flags adjusted: true y adjustmentReason),
  "adjustmentExplanation": string (explicación concisa y empática de los cambios realizados y por qué benefician su rendimiento académico y físico)
}`;

    const prompt = `Ajusta este horario:
Evento nuevo agregado:
- Título: ${newEvent.title}
- Tipo: ${newEvent.type}
- Día: ${newEvent.day}
- Hora: ${newEvent.time}
- Prioridad: ${newEvent.priority}
- Notas: ${newEvent.notes || ''}

Perfil del usuario:
${JSON.stringify(profile)}

Horario actual:
${JSON.stringify(currentSchedule)}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    try {
      const parsed = JSON.parse(response.text || '{}');
      if (parsed.updatedSchedule && parsed.adjustmentExplanation) {
        return res.json(parsed);
      }
    } catch {
      // Fallback if JSON parsing fails
    }

    const fallback = performHeuristicAdjustment(profile, currentSchedule, newEvent);
    return res.json(fallback);
  } catch (error) {
    console.error('Error in /api/adjust-plan:', error);
    const fallback = performHeuristicAdjustment(profile, currentSchedule, newEvent);
    return res.json(fallback);
  }
});

// POST /api/coach-chat
app.post('/api/coach-chat', async (req: Request, res: Response) => {
  try {
    const { message, profile, currentSchedule, history } = req.body;

    if (!ai) {
      return res.json({
        reply: `¡Hola ${profile?.name || 'campeón'}! Como tu entrenador FitScheduler AI, estoy aquí para guiarte. Mantén la constancia en tus entrenamientos de ${profile?.sport || 'tu deporte'} y recuerda que la disciplina entre los estudios y el deporte es la clave del éxito. ¿Quieres que ajustemos algún día en particular o necesitas consejos de alimentación pre-entreno?`,
      });
    }

    const systemPrompt = `Eres "FitScheduler AI", Asistente Personal de Gestión de Tiempo y Entrenador Deportivo Inteligente.
Tu tono de voz es: Motivador, disciplinado, empático y estructurado.
- Si el usuario tiene entre 10 y 15 años: Sé didáctico, entusiasta, alentador y usa ejemplos claros.
- Si el usuario es de enseñanza media (16-18 años) o mayor: Sé estratégico, enfocado en optimización del tiempo, rendimiento académico-deportivo y prevención del burnout.
Contexto del usuario:
Nombre: ${profile?.name || 'Atleta'}
Edad: ${profile?.age || 15} años
Rol: ${profile?.role || 'Estudiante'}
Deporte: ${profile?.sport || 'Deporte'}
Meta: ${profile?.bodyGoal || 'Mantener'} - ${(profile?.performanceGoals || []).join(', ')}

Responde de forma concisa, práctica y motivadora en español chileno/latino neutro y educado.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Mensaje del usuario: ${message}\nHistorial reciente: ${JSON.stringify(history || [])}`,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    return res.json({ reply: response.text });
  } catch (error) {
    console.error('Error in /api/coach-chat:', error);
    return res.json({
      reply: '¡Aquí estoy contigo! Recuerda mantener una buena hidratación hoy y enfocarte en tus prioridades académicas y deportivas.',
    });
  }
});

// Setup Vite in development or serve static in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`FitScheduler AI server listening on http://localhost:${PORT}`);
  });
}

startServer();
