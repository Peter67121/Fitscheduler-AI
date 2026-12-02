/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';

export type BodyGoal = 'gain_muscle' | 'lose_weight' | 'maintain' | 'recomp';

export type ExperienceLevel = 'rookie' | 'recreational' | 'amateur' | 'advanced';

export type BlockCategory = 'school' | 'sport' | 'study' | 'sleep' | 'travel' | 'nutrition' | 'recovery' | 'free';

export type BlockIntensity = 'alta' | 'media' | 'baja' | 'regenerativa' | 'n/a';

export interface UserProfile {
  name: string;
  role: string;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  bodyGoal: BodyGoal;
  performanceGoals: string[];
  sport: string;
  sportLevel: ExperienceLevel;
  schoolStart: string;
  schoolEnd: string;
  travelMinutes: number;
  sleepHours: number;
  notes?: string;
}

export interface TimeBlock {
  id: string;
  day: DayOfWeek;
  startTime: string; // "08:00"
  endTime: string;   // "16:00"
  category: BlockCategory;
  title: string;
  description: string;
  intensity: BlockIntensity;
  hydrationTip?: string;
  nutritionTip?: string;
  completed?: boolean;
  adjusted?: boolean;
  adjustmentReason?: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  day: DayOfWeek;
  time: string;
  type: 'exam' | 'match' | 'project' | 'family' | 'other';
  priority: 'alta' | 'media' | 'baja';
  notes?: string;
  appliedAdjustment?: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface GamificationState {
  fitPoints: number;
  streakDays: number;
  level: number;
  levelTitle: string;
  completedSessionIds: string[];
  unlockedBadgeIds: string[];
  historyLog: {
    id: string;
    text: string;
    points: number;
    timestamp: string;
  }[];
}

export interface WeeklyPlanData {
  diagnosis: {
    bmi: number;
    bmiCategory: string;
    ageGroupAnalysis: string;
    recommendations: string[];
    hydrationDailyGoalLiters: number;
    sleepTargetHours: number;
  };
  schedule: TimeBlock[];
  printSummary: string;
}
