import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Dumbbell,
  Flame,
  Layers,
} from 'lucide-react';
import type { AppSettings, TabId, UserProgress } from './types/course';
import {
  bumpActivity,
  createInitialProgress,
  loadProgress,
  reviewSRSCard,
  saveProgress,
} from './utils/storage';
import { CourseView } from './views/CourseView';
import { FlashcardsView } from './views/FlashcardsView';
import { DrillsView, type DrillTab } from './views/DrillsView';
import { ReferenceView } from './views/ReferenceView';
import { ProgressView } from './views/ProgressView';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<TabId>('course');
  const [selectedDayNum, setSelectedDayNum] = useState<number | null>(null);
  const [flashcardDayFilter, setFlashcardDayFilter] = useState<number | 'all'>('all');
  const [drillSubMode, setDrillSubMode] = useState<DrillTab>('nouns');
  const [drillDayFilter, setDrillDayFilter] = useState<number | 'all'>('all');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.settings.theme);
  }, [progress.settings.theme]);

  const handleToggleCompleteDay = (day: number) => {
    setProgress((prev) => {
      const exists = prev.completedDays.includes(day);
      const completedDays = exists
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b);
      const next = exists ? prev : bumpActivity(prev, 1);
      return { ...next, completedDays };
    });
  };

  const handleReviewCard = (wordId: string, quality: 1 | 2 | 3 | 4) => {
    setProgress((prev) => {
      const updated = reviewSRSCard(prev.srs[wordId], wordId, quality);
      const bumped = bumpActivity(prev, 1);
      return {
        ...bumped,
        srs: { ...bumped.srs, [wordId]: updated },
      };
    });
  };

  const handleCompleteDrill = () => {
    setProgress((prev) => {
      const bumped = bumpActivity(prev, 1);
      return {
        ...bumped,
        drillsCompleted: bumped.drillsCompleted + 1,
      };
    });
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleTrainDayFlashcards = (day: number) => {
    setFlashcardDayFilter(day);
    setActiveTab('flashcards');
  };

  const handleTrainDaySentences = (day: number) => {
    setDrillSubMode('sentences');
    setDrillDayFilter(day);
    setActiveTab('drills');
  };

  const handleJumpToDay = (day: number) => {
    setSelectedDayNum(day);
    setActiveTab('course');
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="brand-row">
          <div className="flag-badge" aria-hidden="true" />
          <div style={{ minWidth: 0 }}>
            <div className="brand-title">Svenska A1</div>
            <div className="brand-sub">Fem ord per dag • 80 уроків</div>
          </div>
        </div>
        <div className="header-pills">
          <div className="stat-pill gold" title="Серія днів">
            <Flame size={15} /> {progress.streak}
          </div>
          <div className="stat-pill" title="Пройдено уроків">
            {progress.completedDays.length}/80
          </div>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'course' && (
          <CourseView
            progress={progress}
            selectedDayNum={selectedDayNum}
            onSelectDay={setSelectedDayNum}
            onToggleCompleteDay={handleToggleCompleteDay}
            onTrainDayFlashcards={handleTrainDayFlashcards}
            onTrainDaySentences={handleTrainDaySentences}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            progress={progress}
            initialDayFilter={flashcardDayFilter}
            onReviewCard={handleReviewCard}
            onToggleReverse={() =>
              handleUpdateSettings({ reverseCards: !progress.settings.reverseCards })
            }
          />
        )}

        {activeTab === 'drills' && (
          <DrillsView
            progress={progress}
            initialSubMode={drillSubMode}
            initialDayFilter={drillDayFilter}
            onCompleteDrill={handleCompleteDrill}
          />
        )}

        {activeTab === 'reference' && (
          <ReferenceView progress={progress} onJumpToDay={handleJumpToDay} />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            progress={progress}
            onUpdateSettings={handleUpdateSettings}
            onImportProgress={(imported) => setProgress(imported)}
            onResetProgress={() => setProgress(createInitialProgress())}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Головна навігація">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'course' ? 'active' : ''}`}
          onClick={() => setActiveTab('course')}
        >
          <BookOpen size={20} />
          <span>Курс</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'flashcards' ? 'active' : ''}`}
          onClick={() => {
            setFlashcardDayFilter('all');
            setActiveTab('flashcards');
          }}
        >
          <Layers size={20} />
          <span>Картки</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'drills' ? 'active' : ''}`}
          onClick={() => setActiveTab('drills')}
        >
          <Dumbbell size={20} />
          <span>Тренажери</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'reference' ? 'active' : ''}`}
          onClick={() => setActiveTab('reference')}
        >
          <BookMarked size={20} />
          <span>Довідник</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          <BarChart3 size={20} />
          <span>Прогрес</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
