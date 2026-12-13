import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { allWords, courseData } from '../data/course';
import type { UserProgress, WordItem } from '../types/course';
import { AudioButton } from '../components/AudioButton';
import { speakSwedish } from '../utils/speech';
import { previewNextInterval } from '../utils/storage';

interface FlashcardsViewProps {
  progress: UserProgress;
  initialDayFilter: number | 'all';
  onReviewCard: (wordId: string, quality: 1 | 2 | 3 | 4) => void;
  onToggleReverse: () => void;
}

type ScopeMode = 'due' | 'day' | 'nouns' | 'verbs' | 'all';

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  progress,
  initialDayFilter,
  onReviewCard,
  onToggleReverse,
}) => {
  const [scope, setScope] = useState<ScopeMode>(initialDayFilter !== 'all' ? 'day' : 'due');
  const [selectedDay, setSelectedDay] = useState<number>(
    initialDayFilter !== 'all' ? initialDayFilter : 1
  );
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [dragX, setDragX] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (initialDayFilter !== 'all') {
      setScope('day');
      setSelectedDay(initialDayFilter);
      setCursor(0);
      setFlipped(false);
    }
  }, [initialDayFilter]);

  const deck: WordItem[] = useMemo(() => {
    const now = Date.now();
    // Prioritize words from completed days + next 3 days when in 'due' mode, or all words if none completed
    const maxUnlockedDay =
      progress.completedDays.length > 0
        ? Math.min(80, Math.max(...progress.completedDays) + 3)
        : 15;

    let pool: WordItem[];
    if (scope === 'day') {
      pool = courseData.days.find((d) => d.day === selectedDay)?.words ?? [];
    } else if (scope === 'nouns') {
      pool = allWords.filter((w) => w.pos === 'noun');
    } else if (scope === 'verbs') {
      pool = allWords.filter((w) => w.pos === 'verb');
    } else if (scope === 'all') {
      pool = allWords;
    } else {
      // 'due': words due now (or unseen up to maxUnlockedDay)
      const unlocked = allWords.filter((w) => w.day <= maxUnlockedDay);
      const due = unlocked.filter((w) => {
        const rec = progress.srs[w.id];
        return !rec || rec.dueAt <= now;
      });
      pool = due.length > 0 ? due : unlocked.slice(0, 20);
    }
    return pool;
  }, [scope, selectedDay, progress.completedDays, progress.srs]);

  const currentCard = deck[cursor % Math.max(1, deck.length)];

  useEffect(() => {
    if (currentCard && progress.settings.autoSpeak && !progress.settings.reverseCards) {
      speakSwedish(currentCard.sv, progress.settings.speechRate);
    }
  }, [currentCard?.id]);

  const handleRate = (quality: 1 | 2 | 3 | 4) => {
    if (!currentCard) return;
    onReviewCard(currentCard.id, quality);
    setFlipped(false);
    setDragX(0);
    setCursor((c) => (c + 1 < deck.length ? c + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
      setDragX(Math.max(-130, Math.min(130, dx)));
    }
  };

  const handleTouchEnd = () => {
    if (dragX > 85) {
      handleRate(3);
    } else if (dragX < -85) {
      handleRate(1);
    } else {
      setDragX(0);
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const reverse = progress.settings.reverseCards;
  const dueCount = useMemo(() => {
    const now = Date.now();
    return Object.values(progress.srs).filter((r) => r.dueAt <= now).length;
  }, [progress.srs]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="row-between">
        <div>
          <h2 style={{ margin: 0, fontSize: 20 }}>Картки (SRS)</h2>
          <div className="brand-sub">
            Свайп вправо = Знаю • Вліво = Ще вчу • Тап = Перевернути
          </div>
        </div>
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={onToggleReverse}
          title="Змінити напрямок перекладу"
        >
          <ArrowLeftRight size={15} /> {reverse ? 'UK → SV' : 'SV → UK'}
        </button>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip ${scope === 'due' ? 'active' : ''}`}
          onClick={() => {
            setScope('due');
            setCursor(0);
            setFlipped(false);
          }}
        >
          На сьогодні {dueCount > 0 ? `(${dueCount})` : ''}
        </button>
        <button
          type="button"
          className={`chip ${scope === 'day' ? 'active' : ''}`}
          onClick={() => {
            setScope('day');
            setCursor(0);
            setFlipped(false);
          }}
        >
          За днем
        </button>
        <button
          type="button"
          className={`chip ${scope === 'nouns' ? 'active' : ''}`}
          onClick={() => {
            setScope('nouns');
            setCursor(0);
            setFlipped(false);
          }}
        >
          Іменники
        </button>
        <button
          type="button"
          className={`chip ${scope === 'verbs' ? 'active' : ''}`}
          onClick={() => {
            setScope('verbs');
            setCursor(0);
            setFlipped(false);
          }}
        >
          Дієслова
        </button>
        <button
          type="button"
          className={`chip ${scope === 'all' ? 'active' : ''}`}
          onClick={() => {
            setScope('all');
            setCursor(0);
            setFlipped(false);
          }}
        >
          Усі ({allWords.length})
        </button>
      </div>

      {scope === 'day' && (
        <div className="card" style={{ padding: '10px 14px' }}>
          <div className="row-between">
            <label htmlFor="day-select" style={{ fontSize: 14, fontWeight: 600 }}>
              Оберіть урок (1–80):
            </label>
            <select
              id="day-select"
              value={selectedDay}
              onChange={(e) => {
                setSelectedDay(Number(e.target.value));
                setCursor(0);
                setFlipped(false);
              }}
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: 'var(--surface-2)',
                fontWeight: 600,
              }}
            >
              {courseData.days.map((d) => (
                <option key={d.day} value={d.day}>
                  Dag {d.day}: {d.titleUk.replace(/^День \d+\s*[—-]\s*/, '')}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {!currentCard ? (
        <div className="card" style={{ textAlign: 'center', padding: 30 }}>
          <CheckCircle2 size={36} color="var(--green)" style={{ marginBottom: 8 }} />
          <div style={{ fontWeight: 700, fontSize: 17 }}>У цьому наборі поки немає слів</div>
          <p className="brand-sub">Оберіть інший день або режим «На сьогодні».</p>
        </div>
      ) : (
        <>
          <div className="row-between" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            <span>
              Картка {(cursor % deck.length) + 1} з {deck.length}
            </span>
            <span className="badge badge-pos">Dag {currentCard.day}</span>
          </div>

          <div
            className="flashcard-stage"
            onClick={() => setFlipped((f) => !f)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{
              transform: `translateX(${dragX}px) rotate(${dragX * 0.05}deg)`,
              transition: dragX === 0 ? 'transform 0.2s ease' : 'none',
            }}
          >
            <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
              {/* Front */}
              <div className="flashcard-face">
                {dragX > 35 && (
                  <span className="badge badge-done" style={{ position: 'absolute', top: 16, right: 16 }}>
                    Знаю →
                  </span>
                )}
                {dragX < -35 && (
                  <span
                    className="badge"
                    style={{ position: 'absolute', top: 16, left: 16, background: 'var(--red-bg)', color: 'var(--red)' }}
                  >
                    ← Ще вчу
                  </span>
                )}

                <div className="row-wrap" style={{ justifyContent: 'center' }}>
                  {currentCard.gender && (
                    <span className={`badge ${currentCard.gender === 'en' ? 'badge-en' : 'badge-ett'}`}>
                      {currentCard.gender}-слово
                    </span>
                  )}
                  <span className="badge badge-pos">{currentCard.pos}</span>
                </div>

                <div className="flashcard-main">
                  {reverse ? currentCard.uk : currentCard.sv}
                </div>

                {!reverse && (
                  <AudioButton text={currentCard.sv} rate={progress.settings.speechRate} showSlow />
                )}

                <div className="flashcard-sub" style={{ marginTop: 6 }}>
                  Натисніть на картку, щоб перевірити себе
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-face flashcard-back">
                <div className="flashcard-sub">{reverse ? currentCard.uk : currentCard.sv}</div>
                <div className="flashcard-main" style={{ color: 'var(--blue)' }}>
                  {reverse ? currentCard.sv : currentCard.uk}
                </div>

                <AudioButton text={currentCard.sv} rate={progress.settings.speechRate} showSlow />

                {currentCard.forms && (
                  <div className="forms-strip" style={{ width: '100%', marginTop: 8 }}>
                    {currentCard.forms.defSg && (
                      <div className="form-cell">
                        <span className="form-label">Означ. одн.</span>
                        <strong>{currentCard.forms.defSg}</strong>
                      </div>
                    )}
                    {currentCard.forms.indefPl && (
                      <div className="form-cell">
                        <span className="form-label">Множина</span>
                        <strong>{currentCard.forms.indefPl}</strong>
                      </div>
                    )}
                    {currentCard.forms.presens && (
                      <div className="form-cell">
                        <span className="form-label">Presens</span>
                        <strong>{currentCard.forms.presens}</strong>
                      </div>
                    )}
                    {currentCard.forms.preteritum && (
                      <div className="form-cell">
                        <span className="form-label">Preteritum</span>
                        <strong>{currentCard.forms.preteritum}</strong>
                      </div>
                    )}
                    {currentCard.forms.ettForm && (
                      <div className="form-cell">
                        <span className="form-label">ett-форма</span>
                        <strong>{currentCard.forms.ettForm}</strong>
                      </div>
                    )}
                    {currentCard.forms.pluralForm && (
                      <div className="form-cell">
                        <span className="form-label">Множина</span>
                        <strong>{currentCard.forms.pluralForm}</strong>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="srs-grid">
            <button type="button" className="srs-btn srs-again" onClick={() => handleRate(1)}>
              <span>Знову</span>
              <small>{previewNextInterval(progress.srs[currentCard.id], 1)}</small>
            </button>
            <button type="button" className="srs-btn srs-hard" onClick={() => handleRate(2)}>
              <span>Важко</span>
              <small>{previewNextInterval(progress.srs[currentCard.id], 2)}</small>
            </button>
            <button type="button" className="srs-btn srs-good" onClick={() => handleRate(3)}>
              <span>Добре</span>
              <small>{previewNextInterval(progress.srs[currentCard.id], 3)}</small>
            </button>
            <button type="button" className="srs-btn srs-easy" onClick={() => handleRate(4)}>
              <span>Легко</span>
              <small>{previewNextInterval(progress.srs[currentCard.id], 4)}</small>
            </button>
          </div>

          <button
            type="button"
            className="btn btn-soft btn-sm"
            style={{ alignSelf: 'center' }}
            onClick={() => {
              setCursor(0);
              setFlipped(false);
            }}
          >
            <RotateCcw size={14} /> Почати набір спочатку
          </button>
        </>
      )}
    </div>
  );
};
