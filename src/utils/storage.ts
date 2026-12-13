import type { SRSRecord, UserProgress, AppSettings } from '../types/course';

const STORAGE_KEY = 'svenska-a1-progress-v1';

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function yesterdayISO(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_SETTINGS: AppSettings = {
  speechRate: 0.92,
  autoSpeak: false,
  reverseCards: false,
  dailyGoal: 10,
  theme: 'auto',
};

export function createInitialProgress(): UserProgress {
  const today = todayISO();
  return {
    completedDays: [],
    srs: {},
    streak: 0,
    lastActiveDate: '',
    todayDate: today,
    todayReviewed: 0,
    drillsCompleted: 0,
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const base = createInitialProgress();
    const today = todayISO();
    const isSameDay = parsed.todayDate === today;

    let streak = parsed.streak ?? 0;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today && parsed.lastActiveDate !== yesterdayISO()) {
      streak = 0;
    }

    return {
      completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
      srs: parsed.srs && typeof parsed.srs === 'object' ? parsed.srs : {},
      streak,
      lastActiveDate: parsed.lastActiveDate ?? '',
      todayDate: today,
      todayReviewed: isSameDay ? (parsed.todayReviewed ?? 0) : 0,
      drillsCompleted: parsed.drillsCompleted ?? 0,
      settings: { ...base.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function bumpActivity(progress: UserProgress, count = 1): UserProgress {
  const today = todayISO();
  const prevActive = progress.lastActiveDate;
  let streak = progress.streak;
  if (prevActive !== today) {
    streak = prevActive === yesterdayISO() ? streak + 1 : 1;
  }
  const todayReviewed = (progress.todayDate === today ? progress.todayReviewed : 0) + count;
  return {
    ...progress,
    streak,
    lastActiveDate: today,
    todayDate: today,
    todayReviewed,
  };
}

/**
 * SM-2 spaced repetition update
 * quality: 1 = Знову (lapse), 2 = Важко, 3 = Добре, 4 = Легко
 */
export function reviewSRSCard(
  existing: SRSRecord | undefined,
  id: string,
  quality: 1 | 2 | 3 | 4
): SRSRecord {
  const now = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1000;

  let interval = existing?.interval ?? 0;
  let ease = existing?.ease ?? 2.5;
  let reps = existing?.reps ?? 0;
  let lapses = existing?.lapses ?? 0;

  if (quality === 1) {
    reps = 0;
    interval = 0; // due again in 10 minutes
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    return {
      id,
      interval: 0,
      ease,
      reps,
      lapses,
      dueAt: now + 10 * 60 * 1000,
      lastReviewedAt: now,
    };
  }

  if (quality === 2) {
    ease = Math.max(1.3, ease - 0.15);
    interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
    reps += 1;
  } else if (quality === 3) {
    if (reps === 0) interval = 3;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * ease);
    reps += 1;
  } else {
    // quality === 4
    ease = Math.min(3.0, ease + 0.15);
    if (reps === 0) interval = 3;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * ease * 1.3);
    reps += 1;
  }

  return {
    id,
    interval,
    ease,
    reps,
    lapses,
    dueAt: now + interval * DAY_MS,
    lastReviewedAt: now,
  };
}

export function previewNextInterval(existing: SRSRecord | undefined, quality: 1 | 2 | 3 | 4): string {
  if (quality === 1) return 'через 10 хв';
  const sim = reviewSRSCard(existing, 'preview', quality);
  if (sim.interval <= 1) return 'завтра';
  return `через ${sim.interval} дн`;
}
