export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adj'
  | 'pronoun'
  | 'number'
  | 'ordinal'
  | 'phrase'
  | 'other';

export interface WordForms {
  indefSg?: string;
  defSg?: string;
  indefPl?: string;
  defPl?: string;
  infinitiv?: string;
  presens?: string;
  preteritum?: string;
  enForm?: string;
  ettForm?: string;
  pluralForm?: string;
  comparative?: string;
  superlative?: string;
}

export interface WordItem {
  id: string;
  day: number;
  sv: string;
  uk: string;
  pos: PartOfSpeech;
  gender?: 'en' | 'ett';
  forms?: WordForms;
}

export interface SentenceItem {
  id: string;
  day: number;
  sv: string;
  uk: string;
  isDialogue: boolean;
}

export interface GrammarLine {
  sv: string;
  uk: string;
}

export interface GrammarItem {
  titleSv: string;
  titleUk: string;
  lines: GrammarLine[];
}

export interface RepetitionItem {
  sv: string;
  uk: string;
}

export interface LessonDay {
  day: number;
  module: number;
  titleSv: string;
  titleUk: string;
  repetition: RepetitionItem[];
  words: WordItem[];
  sentences: SentenceItem[];
  grammar: GrammarItem[];
}

export interface CourseModule {
  id: number;
  titleUk: string;
  titleSv: string;
  days: [number, number];
}

export interface CourseData {
  modules: CourseModule[];
  days: LessonDay[];
}

export interface SRSRecord {
  id: string;
  interval: number; // days
  ease: number;
  reps: number;
  lapses: number;
  dueAt: number; // epoch ms
  lastReviewedAt: number;
}

export interface AppSettings {
  speechRate: number; // 0.65 | 0.92
  autoSpeak: boolean;
  reverseCards: boolean;
  dailyGoal: number;
  theme: 'light' | 'dark' | 'auto';
}

export interface UserProgress {
  completedDays: number[];
  srs: Record<string, SRSRecord>;
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  todayDate: string;
  todayReviewed: number;
  drillsCompleted: number;
  settings: AppSettings;
}

export type TabId = 'course' | 'flashcards' | 'drills' | 'reference' | 'progress';
