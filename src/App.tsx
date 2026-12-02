/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, TimeBlock, ScheduleEvent, GamificationState, Badge, WeeklyPlanData } from './types';
import {
  INITIAL_PROFILE,
  INITIAL_SCHEDULE,
  INITIAL_EVENTS,
  INITIAL_GAMIFICATION,
  INITIAL_BADGES,
} from './utils/initialData';
import { Navbar } from './components/Navbar';
import { DiagnosisCard } from './components/DiagnosisCard';
import { WeeklySchedule } from './components/WeeklySchedule';
import { EventAdjustmentManager } from './components/EventAdjustmentManager';
import { GamificationCard } from './components/GamificationCard';
import { PrintableView } from './components/PrintableView';
import { ProfileModal } from './components/ProfileModal';
import { CoachChatDrawer } from './components/CoachChatDrawer';
import { triggerConfetti, triggerLevelUpConfetti } from './utils/confetti';
import { MessageSquare, Sparkles, Check, Info } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fitscheduler_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [schedule, setSchedule] = useState<TimeBlock[]>(() => {
    const saved = localStorage.getItem('fitscheduler_schedule');
    return saved ? JSON.parse(saved) : INITIAL_SCHEDULE;
  });

  const [events, setEvents] = useState<ScheduleEvent[]>(() => {
    const saved = localStorage.getItem('fitscheduler_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [gamification, setGamification] = useState<GamificationState>(() => {
    const saved = localStorage.getItem('fitscheduler_gamification');
    return saved ? JSON.parse(saved) : INITIAL_GAMIFICATION;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('fitscheduler_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });

  const [diagnosis, setDiagnosis] = useState<WeeklyPlanData['diagnosis']>(() => {
    const heightM = (INITIAL_PROFILE.height || 170) / 100;
    const bmi = Number(((INITIAL_PROFILE.weight || 64) / (heightM * heightM)).toFixed(1));
    return {
      bmi,
      bmiCategory: 'Peso normal',
      ageGroupAnalysis:
        'Etapa escolar media (15-18 años). Alta demanda entre rendimiento académico y deportivo. Se estructura periodización con fuerza base y prevención de sobrecargas antes de evaluaciones.',
      recommendations: [
        'Consumir al menos 2.6 litros de agua distribuidos a lo largo del día.',
        'Asegurar 8.5 horas de descanso nocturno sin pantallas 30min antes.',
        'Comer un snack rico en carbohidratos simples (plátano o fruta seca) 45 minutos antes de entrenar.',
        'No saltarse el calentamiento articular dinámico para proteger ligamentos.',
        'Registrar con anticipación cualquier examen o entrega en FitScheduler para adaptar las cargas.',
      ],
      hydrationDailyGoalLiters: 2.6,
      sleepTargetHours: 8.5,
    };
  });

  const [printSummary, setPrintSummary] = useState<string>('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isChatDrawerOpen, setIsChatDrawerOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dark mode handling with html class sync
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('fitscheduler_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('fitscheduler_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('fitscheduler_theme', 'light');
    }
  }, [isDark]);

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('fitscheduler_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('fitscheduler_schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('fitscheduler_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('fitscheduler_gamification', JSON.stringify(gamification));
  }, [gamification]);

  useEffect(() => {
    localStorage.setItem('fitscheduler_badges', JSON.stringify(badges));
  }, [badges]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Profile save & full AI generation
  const handleSaveProfile = async (newProfile: UserProfile) => {
    setProfile(newProfile);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProfile),
      });

      if (!res.ok) throw new Error('Error generando plan');

      const data: WeeklyPlanData = await res.json();
      if (data.diagnosis) setDiagnosis(data.diagnosis);
      if (data.schedule && data.schedule.length > 0) setSchedule(data.schedule);
      if (data.printSummary) setPrintSummary(data.printSummary);

      setIsProfileModalOpen(false);
      showToast('¡Horario optimizado exitosamente para tu perfil!');
      triggerConfetti();
    } catch (err) {
      console.error(err);
      setIsProfileModalOpen(false);
      showToast('Perfil guardado con adaptaciones heurísticas.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Add Event & AI dynamic schedule adjustment
  const handleAddEvent = async (eventData: Omit<ScheduleEvent, 'id' | 'appliedAdjustment' | 'createdAt'>) => {
    setIsAdjusting(true);

    try {
      const res = await fetch('/api/adjust-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile,
          currentSchedule: schedule,
          newEvent: eventData,
        }),
      });

      let appliedAdjustment = '';
      if (res.ok) {
        const data = await res.json();
        if (data.updatedSchedule) {
          setSchedule(data.updatedSchedule);
        }
        appliedAdjustment = data.adjustmentExplanation || 'Horario adaptado inteligentemente por FitScheduler AI.';
      } else {
        appliedAdjustment = `Evento incorporado para el ${eventData.day}. Se adaptaron los descansos.`;
      }

      const newEvt: ScheduleEvent = {
        ...eventData,
        id: `evt-${Date.now()}`,
        appliedAdjustment,
        createdAt: new Date().toISOString(),
      };

      setEvents((prev) => [newEvt, ...prev]);

      // Award +5 FitPoints
      awardPoints(5, `Evento registrado a tiempo: ${eventData.title}`);
      showToast('¡Evento registrado! Horario adaptado automáticamente (+5 FitPoints).');
      triggerConfetti();
    } catch (err) {
      console.error(err);
      const newEvt: ScheduleEvent = {
        ...eventData,
        id: `evt-${Date.now()}`,
        appliedAdjustment: 'Evento agregado al calendario.',
        createdAt: new Date().toISOString(),
      };
      setEvents((prev) => [newEvt, ...prev]);
      awardPoints(5, `Evento registrado: ${eventData.title}`);
      showToast('Evento registrado (+5 FitPoints).');
    } finally {
      setIsAdjusting(false);
    }
  };

  // Toggle complete session
  const handleToggleCompleteBlock = (blockId: string) => {
    const isCompleted = gamification.completedSessionIds.includes(blockId);

    if (isCompleted) {
      // Uncomplete
      setGamification((prev) => ({
        ...prev,
        fitPoints: Math.max(0, prev.fitPoints - 10),
        completedSessionIds: prev.completedSessionIds.filter((id) => id !== blockId),
      }));
      setSchedule((prev) =>
        prev.map((b) => (b.id === blockId ? { ...b, completed: false } : b))
      );
    } else {
      // Complete: +10 FitPoints
      const newPoints = gamification.fitPoints + 10;
      const newCompleted = [...gamification.completedSessionIds, blockId];
      let newStreak = gamification.streakDays;

      // If user reaches 5 completed sessions, bonus +25 pts and unlock "Imparable" badge
      let bonusPoints = 0;
      if (newCompleted.length >= 5 && !badges.find((b) => b.id === 'imparable')?.unlocked) {
        bonusPoints = 25;
        newStreak = Math.max(5, newStreak + 1);
        setBadges((prev) =>
          prev.map((b) => (b.id === 'imparable' ? { ...b, unlocked: true, unlockedAt: 'Hoy' } : b))
        );
        showToast('¡Racha de 5 días alcanzada! Bono de +25 FitPoints y Medalla Desbloqueada.');
        triggerLevelUpConfetti();
      } else {
        showToast('¡Entrenamiento completado! +10 FitPoints.');
        triggerConfetti();
      }

      // Check level up
      const oldLevel = gamification.level;
      let newLevel = 1;
      let levelTitle = 'Rookie Iniciado';
      const totalPointsAfter = newPoints + bonusPoints;

      if (totalPointsAfter >= 350) {
        newLevel = 5;
        levelTitle = 'Élite Imparable';
      } else if (totalPointsAfter >= 220) {
        newLevel = 4;
        levelTitle = 'Maestro del Ritmo';
      } else if (totalPointsAfter >= 120) {
        newLevel = 3;
        levelTitle = 'Atleta Disciplinado';
      } else if (totalPointsAfter >= 50) {
        newLevel = 2;
        levelTitle = 'Promesa Deportiva';
      }

      if (newLevel > oldLevel) {
        triggerLevelUpConfetti();
        showToast(`¡FELICITACIONES! Subiste al Nivel ${newLevel}: ${levelTitle}!`);
      }

      setGamification((prev) => ({
        ...prev,
        fitPoints: totalPointsAfter,
        streakDays: newStreak,
        level: newLevel,
        levelTitle,
        completedSessionIds: newCompleted,
        historyLog: [
          {
            id: `log-${Date.now()}`,
            text: 'Sesión deportiva completada exitosamente',
            points: 10 + bonusPoints,
            timestamp: 'Hoy',
          },
          ...prev.historyLog,
        ],
      }));

      setSchedule((prev) =>
        prev.map((b) => (b.id === blockId ? { ...b, completed: true } : b))
      );
    }
  };

  const awardPoints = (points: number, reason: string) => {
    setGamification((prev) => {
      const nextPts = prev.fitPoints + points;
      return {
        ...prev,
        fitPoints: nextPts,
        historyLog: [
          {
            id: `log-${Date.now()}`,
            text: reason,
            points,
            timestamp: 'Ahora',
          },
          ...prev.historyLog,
        ],
      };
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar Contract Navbar */}
      <Navbar
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onPrint={handlePrint}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        fitPoints={gamification.fitPoints}
        levelTitle={gamification.levelTitle}
      />

      {/* Main Content Viewport */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 print-container">
        {/* Printable pure header shown only during window.print() */}
        <div className="hidden print-only mb-6 text-center border-b pb-4">
          <h1 className="text-2xl font-black uppercase tracking-tight">FitScheduler AI - Horario Semanal</h1>
          <p className="text-sm text-slate-600">
            Atleta: {profile.name} · {profile.role} · Deporte: {profile.sport} · Horas Sueño: {diagnosis.sleepTargetHours}h/noche
          </p>
        </div>

        {/* Section 1: Diagnóstico y Resumen del Perfil */}
        <DiagnosisCard
          profile={profile}
          diagnosis={diagnosis}
          onEditProfile={() => setIsProfileModalOpen(true)}
        />

        {/* Section 2: Plan Semanal Detallado */}
        <WeeklySchedule
          schedule={schedule}
          onToggleCompleteBlock={handleToggleCompleteBlock}
          completedIds={gamification.completedSessionIds}
        />

        {/* Section 3: Control de Eventos y Ajustes Dinámicos */}
        <div className="no-print">
          <EventAdjustmentManager
            events={events}
            onAddEvent={handleAddEvent}
            isAdjusting={isAdjusting}
          />
        </div>

        {/* Section 4: Gamificación y FitPoints */}
        <div className="no-print">
          <GamificationCard
            gamification={gamification}
            badges={badges}
          />
        </div>

        {/* Section 5: Vista Imprimible Minimalista */}
        <div className="no-print">
          <PrintableView
            profile={profile}
            schedule={schedule}
            diagnosis={diagnosis}
            printSummaryText={printSummary}
            onPrint={handlePrint}
          />
        </div>
      </main>

      {/* Floating AI Coach Button (no-print) */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <button
          onClick={() => setIsChatDrawerOpen(true)}
          className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2 font-semibold text-xs active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Consultar Entrenador AI</span>
        </button>
      </div>

      {/* Profile Configuration Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        isGenerating={isGenerating}
      />

      {/* Coach Chat Drawer */}
      <CoachChatDrawer
        isOpen={isChatDrawerOpen}
        onClose={() => setIsChatDrawerOpen(false)}
        profile={profile}
        schedule={schedule}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2.5 rounded-lg shadow-xl text-xs font-medium flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 no-print">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
