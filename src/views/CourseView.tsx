import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  Puzzle,
  Search,
  Sparkles,
} from 'lucide-react';
import { courseData, YOUTUBE_PLAYLIST_URL } from '../data/course';
import type { LessonDay, UserProgress, WordItem } from '../types/course';
import { AudioButton } from '../components/AudioButton';
import { InstallBanner } from '../components/InstallBanner';
import { speakSwedish } from '../utils/speech';

interface CourseViewProps {
  progress: UserProgress;
  selectedDayNum: number | null;
  onSelectDay: (day: number | null) => void;
  onToggleCompleteDay: (day: number) => void;
  onTrainDayFlashcards: (day: number) => void;
  onTrainDaySentences: (day: number) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({
  progress,
  selectedDayNum,
  onSelectDay,
  onToggleCompleteDay,
  onTrainDayFlashcards,
  onTrainDaySentences,
}) => {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'todo' | 'done'>('all');
  const [activeModule, setActiveModule] = useState<number | 'all'>('all');
  const [hideUk, setHideUk] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const completedSet = useMemo(
    () => new Set(progress.completedDays),
    [progress.completedDays]
  );

  const nextDay = useMemo(() => {
    for (let d = 1; d <= 80; d++) {
      if (!completedSet.has(d)) return d;
    }
    return 1;
  }, [completedSet]);

  const selectedDay: LessonDay | undefined = useMemo(
    () => (selectedDayNum ? courseData.days.find((d) => d.day === selectedDayNum) : undefined),
    [selectedDayNum]
  );

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courseData.modules
      .filter((m) => activeModule === 'all' || m.id === activeModule)
      .map((mod) => {
        const days = courseData.days.filter((d) => {
          if (d.module !== mod.id) return false;
          const isDone = completedSet.has(d.day);
          if (filterMode === 'done' && !isDone) return false;
          if (filterMode === 'todo' && isDone) return false;
          if (!q) return true;
          if (`dag ${d.day}`.includes(q) || `день ${d.day}`.includes(q)) return true;
          if (d.titleUk.toLowerCase().includes(q) || d.titleSv.toLowerCase().includes(q)) return true;
          return d.words.some(
            (w) => w.sv.toLowerCase().includes(q) || w.uk.toLowerCase().includes(q)
          );
        });
        return { mod, days };
      })
      .filter((x) => x.days.length > 0);
  }, [query, filterMode, activeModule, completedSet]);

  if (selectedDay) {
    const isDone = completedSet.has(selectedDay.day);

    const toggleReveal = (id: string) => {
      setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const renderWordCard = (w: WordItem) => {
      const f = w.forms;
      const hasNounForms = f && (f.defSg || f.indefPl || f.defPl);
      const hasVerbForms = f && (f.presens || f.preteritum);
      const hasAdjForms = f && (f.ettForm || f.pluralForm);

      return (
        <div key={w.id} className="word-card">
          <div className="word-top">
            <div style={{ minWidth: 0 }}>
              <div className="row-wrap" style={{ gap: 6 }}>
                <span className="word-sv">{w.sv}</span>
                {w.gender === 'en' && <span className="badge badge-en">en</span>}
                {w.gender === 'ett' && <span className="badge badge-ett">ett</span>}
                {w.pos === 'verb' && <span className="badge badge-pos">дієслово</span>}
                {w.pos === 'adj' && <span className="badge badge-pos">прикм.</span>}
              </div>
              <div className="word-uk">{w.uk}</div>
            </div>
            <AudioButton text={w.sv} rate={progress.settings.speechRate} showSlow />
          </div>

          {hasNounForms && (
            <div className="forms-strip">
              {f.indefSg && (
                <div className="form-cell" onClick={() => speakSwedish(f.indefSg!, progress.settings.speechRate)}>
                  <span className="form-label">Одн. неозн.</span>
                  <strong>{f.indefSg}</strong>
                </div>
              )}
              {f.defSg && (
                <div className="form-cell" onClick={() => speakSwedish(f.defSg!, progress.settings.speechRate)}>
                  <span className="form-label">Одн. озн.</span>
                  <strong>{f.defSg}</strong>
                </div>
              )}
              {f.indefPl && (
                <div className="form-cell" onClick={() => speakSwedish(f.indefPl!, progress.settings.speechRate)}>
                  <span className="form-label">Мн. неозн.</span>
                  <strong>{f.indefPl}</strong>
                </div>
              )}
              {f.defPl && (
                <div className="form-cell" onClick={() => speakSwedish(f.defPl!, progress.settings.speechRate)}>
                  <span className="form-label">Мн. озн.</span>
                  <strong>{f.defPl}</strong>
                </div>
              )}
            </div>
          )}

          {hasVerbForms && (
            <div className="forms-strip" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
              {f.infinitiv && (
                <div className="form-cell" onClick={() => speakSwedish(f.infinitiv!, progress.settings.speechRate)}>
                  <span className="form-label">Infinitiv</span>
                  <strong>{f.infinitiv}</strong>
                </div>
              )}
              {f.presens && (
                <div className="form-cell" onClick={() => speakSwedish(f.presens!, progress.settings.speechRate)}>
                  <span className="form-label">Presens</span>
                  <strong>{f.presens}</strong>
                </div>
              )}
              {f.preteritum && (
                <div className="form-cell" onClick={() => speakSwedish(f.preteritum!, progress.settings.speechRate)}>
                  <span className="form-label">Preteritum</span>
                  <strong>{f.preteritum}</strong>
                </div>
              )}
            </div>
          )}

          {hasAdjForms && (
            <div className="forms-strip" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
              {f.enForm && (
                <div className="form-cell" onClick={() => speakSwedish(f.enForm!, progress.settings.speechRate)}>
                  <span className="form-label">en-слово</span>
                  <strong>{f.enForm}</strong>
                </div>
              )}
              {f.ettForm && (
                <div className="form-cell" onClick={() => speakSwedish(f.ettForm!, progress.settings.speechRate)}>
                  <span className="form-label">ett-слово</span>
                  <strong>{f.ettForm}</strong>
                </div>
              )}
              {f.pluralForm && (
                <div className="form-cell" onClick={() => speakSwedish(f.pluralForm!, progress.settings.speechRate)}>
                  <span className="form-label">Множина</span>
                  <strong>{f.pluralForm}</strong>
                </div>
              )}
            </div>
          )}
        </div>
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="row-between">
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => onSelectDay(null)}
          >
            <ArrowLeft size={16} /> До всіх 80 днів
          </button>
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={selectedDay.day <= 1}
              onClick={() => onSelectDay(selectedDay.day - 1)}
              aria-label="Попередній день"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={selectedDay.day >= 80}
              onClick={() => onSelectDay(selectedDay.day + 1)}
              aria-label="Наступний день"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="hero-card">
          <div className="row-between" style={{ alignItems: 'flex-start' }}>
            <div>
              <div className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>
                Dag {selectedDay.day} / 80
              </div>
              <h2 style={{ margin: '8px 0 4px', fontSize: 21 }}>{selectedDay.titleUk}</h2>
              <div className="muted" style={{ fontSize: 13 }}>
                {selectedDay.titleSv}
              </div>
            </div>
            {isDone && (
              <span className="badge badge-done" style={{ padding: '5px 10px' }}>
                Пройдено
              </span>
            )}
          </div>

          <div className="row-wrap" style={{ marginTop: 14 }}>
            <a
              href={YOUTUBE_PLAYLIST_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold btn-sm"
              style={{ textDecoration: 'none' }}
            >
              <ExternalLink size={15} /> Відеоурок YouTube
            </a>
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}
              onClick={() => onToggleCompleteDay(selectedDay.day)}
            >
              <CheckCircle2 size={15} />
              {isDone ? 'Зняти позначку' : 'Позначити пройденим'}
            </button>
          </div>
        </div>

        {selectedDay.repetition.length > 0 && (
          <div className="card">
            <div className="row-between" style={{ marginBottom: 10 }}>
              <strong style={{ fontSize: 15 }}>Повторення слів (Repetition)</strong>
              <span className="brand-sub">Натисни, щоб почути</span>
            </div>
            <div className="row-wrap" style={{ gap: 6 }}>
              {selectedDay.repetition.map((rep, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="chip"
                  style={{ height: 'auto', padding: '6px 11px', textAlign: 'left' }}
                  onClick={() => speakSwedish(rep.sv, progress.settings.speechRate)}
                >
                  <span style={{ color: 'var(--text)', fontWeight: 700 }}>{rep.sv}</span>
                  <span style={{ fontWeight: 400 }}>— {rep.uk}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedDay.words.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="row-between">
              <strong style={{ fontSize: 16 }}>
                Слова та форми ({selectedDay.words.length})
              </strong>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => onTrainDayFlashcards(selectedDay.day)}
              >
                <Layers size={15} /> Картки дня
              </button>
            </div>
            {selectedDay.words.map(renderWordCard)}
          </div>
        )}

        {selectedDay.grammar.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 16 }}>Граматика дня</strong>
            {selectedDay.grammar.map((g, i) => (
              <div key={i} className="card" style={{ borderLeft: '4px solid var(--gold)' }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{g.titleSv}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: g.lines.length ? 10 : 0 }}>
                  {g.titleUk}
                </div>
                {g.lines.map((line, k) => (
                  <div
                    key={k}
                    className="row-between"
                    style={{
                      padding: '6px 0',
                      borderTop: k === 0 ? '1px solid var(--border)' : undefined,
                      gap: 8,
                    }}
                  >
                    <div style={{ fontSize: 14 }}>
                      <strong>{line.sv}</strong>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{line.uk}</div>
                    </div>
                    <AudioButton text={line.sv} rate={progress.settings.speechRate} size="sm" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {selectedDay.sentences.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="row-between">
              <strong style={{ fontSize: 16 }}>
                Діалоги та приклади ({selectedDay.sentences.length})
              </strong>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => {
                  setHideUk((v) => !v);
                  setRevealedIds({});
                }}
              >
                {hideUk ? <Eye size={15} /> : <EyeOff size={15} />}
                {hideUk ? 'Показати переклад' : 'Сховати переклад'}
              </button>
            </div>
            {selectedDay.sentences.map((s) => {
              const isBlurred = hideUk && !revealedIds[s.id];
              return (
                <div key={s.id} className="sentence-row">
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="sentence-sv">
                      {s.isDialogue ? '— ' : ''}
                      {s.sv}
                    </div>
                    <div
                      className={`sentence-uk ${isBlurred ? 'blurred' : ''}`}
                      onClick={() => isBlurred && toggleReveal(s.id)}
                      title={isBlurred ? 'Натисни, щоб підглянути переклад' : undefined}
                    >
                      {s.uk}
                    </div>
                  </div>
                  <AudioButton text={s.sv} rate={progress.settings.speechRate} showSlow size="sm" />
                </div>
              );
            })}
          </div>
        )}

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: 15 }}>Закріпити День {selectedDay.day}</strong>
          <div className="choice-grid">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onTrainDayFlashcards(selectedDay.day)}
            >
              <Layers size={17} /> Картки
            </button>
            <button
              type="button"
              className="btn btn-gold"
              disabled={selectedDay.sentences.length === 0}
              onClick={() => onTrainDaySentences(selectedDay.day)}
            >
              <Puzzle size={17} /> Речення
            </button>
          </div>
          <button
            type="button"
            className={`btn btn-block ${isDone ? 'btn-soft' : 'btn-green'}`}
            onClick={() => {
              if (!isDone) onToggleCompleteDay(selectedDay.day);
              if (selectedDay.day < 80) onSelectDay(selectedDay.day + 1);
            }}
          >
            <CheckCircle2 size={18} />
            {isDone
              ? `Перейти до Дня ${Math.min(80, selectedDay.day + 1)}`
              : `Завершити День ${selectedDay.day} і далі`}
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.round((progress.completedDays.length / 80) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <InstallBanner />

      <div className="hero-card">
        <div className="row-between">
          <div>
            <div className="muted" style={{ fontSize: 12, fontWeight: 600 }}>
              FEM ORD PER DAG • A1
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: 21 }}>
              Пройдено {progress.completedDays.length} з 80 днів
            </h2>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#FECC02' }}>{pct}%</div>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="row-wrap" style={{ marginTop: 12 }}>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => onSelectDay(nextDay)}
          >
            <Sparkles size={15} /> Продовжити День {nextDay}
          </button>
          <a
            href={YOUTUBE_PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', textDecoration: 'none' }}
          >
            <BookOpen size={15} /> YouTube плейлист
          </a>
        </div>
      </div>

      <div className="search-box">
        <Search size={18} color="var(--text-muted)" />
        <input
          type="search"
          placeholder="Пошук дня, теми або слова (напр. kaffe, 44)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip ${filterMode === 'all' ? 'active' : ''}`}
          onClick={() => setFilterMode('all')}
        >
          Усі (80)
        </button>
        <button
          type="button"
          className={`chip ${filterMode === 'todo' ? 'active' : ''}`}
          onClick={() => setFilterMode('todo')}
        >
          Непройдені ({80 - progress.completedDays.length})
        </button>
        <button
          type="button"
          className={`chip ${filterMode === 'done' ? 'active' : ''}`}
          onClick={() => setFilterMode('done')}
        >
          Пройдені ({progress.completedDays.length})
        </button>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip ${activeModule === 'all' ? 'active' : ''}`}
          onClick={() => setActiveModule('all')}
        >
          Усі модулі
        </button>
        {courseData.modules.map((m) => (
          <button
            key={m.id}
            type="button"
            className={`chip ${activeModule === m.id ? 'active' : ''}`}
            onClick={() => setActiveModule(m.id)}
          >
            {m.days[0]}–{m.days[1]}: {m.titleUk.split(',')[0]}
          </button>
        ))}
      </div>

      {filteredModules.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Нічого не знайдено за цим фільтром.
        </div>
      ) : (
        filteredModules.map(({ mod, days }) => (
          <section key={mod.id} className="module-group">
            <div className="module-header">
              <div>
                <div className="module-title">
                  Модуль {mod.id}: {mod.titleUk}
                </div>
                <div className="module-sub">
                  {mod.titleSv} • Дні {mod.days[0]}–{mod.days[1]}
                </div>
              </div>
            </div>
            <div className="days-grid">
              {days.map((d) => {
                const done = completedSet.has(d.day);
                return (
                  <button
                    key={d.day}
                    type="button"
                    className={`day-tile ${done ? 'done' : ''}`}
                    onClick={() => onSelectDay(d.day)}
                  >
                    <div className="day-tile-top">
                      <span className="day-num">Dag {d.day}</span>
                      {done && <CheckCircle2 size={16} color="var(--green)" />}
                    </div>
                    <div className="day-tile-title">{d.titleUk.replace(/^День \d+\s*[—-]\s*/, '')}</div>
                    <div className="day-tile-meta">
                      {d.words.length} слів • {d.sentences.length} фраз
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
};
