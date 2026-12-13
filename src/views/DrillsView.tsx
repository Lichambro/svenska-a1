import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { allSentences, allWords, courseData } from '../data/course';
import { V2_DRILLS } from '../data/v2Drills';
import type { UserProgress, WordItem } from '../types/course';
import { AudioButton } from '../components/AudioButton';
import { speakSwedish } from '../utils/speech';

interface DrillsViewProps {
  progress: UserProgress;
  initialSubMode?: DrillTab;
  initialDayFilter?: number | 'all';
  onCompleteDrill: () => void;
}

export type DrillTab = 'nouns' | 'verbs' | 'v2' | 'sentences';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const DrillsView: React.FC<DrillsViewProps> = ({
  progress,
  initialSubMode = 'nouns',
  initialDayFilter = 'all',
  onCompleteDrill,
}) => {
  const [tab, setTab] = useState<DrillTab>(initialSubMode);
  const [sentenceDay, setSentenceDay] = useState<number | 'all'>(initialDayFilter);

  useEffect(() => {
    setTab(initialSubMode);
  }, [initialSubMode]);

  useEffect(() => {
    setSentenceDay(initialDayFilter);
  }, [initialDayFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 20 }}>Спецтренажери A1</h2>
        <div className="brand-sub">Граматика, форми, порядок слів і діалоги</div>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip ${tab === 'nouns' ? 'active' : ''}`}
          onClick={() => setTab('nouns')}
        >
          en / ett і форми
        </button>
        <button
          type="button"
          className={`chip ${tab === 'verbs' ? 'active' : ''}`}
          onClick={() => setTab('verbs')}
        >
          Часи дієслів
        </button>
        <button
          type="button"
          className={`chip ${tab === 'v2' ? 'active' : ''}`}
          onClick={() => setTab('v2')}
        >
          Порядок слів (V2)
        </button>
        <button
          type="button"
          className={`chip ${tab === 'sentences' ? 'active' : ''}`}
          onClick={() => setTab('sentences')}
        >
          Конструктор речень
        </button>
      </div>

      {tab === 'nouns' && <NounDrill progress={progress} onScore={onCompleteDrill} />}
      {tab === 'verbs' && <VerbDrill progress={progress} onScore={onCompleteDrill} />}
      {tab === 'v2' && <V2Drill progress={progress} onScore={onCompleteDrill} />}
      {tab === 'sentences' && (
        <SentenceBuilderDrill
          progress={progress}
          dayFilter={sentenceDay}
          onChangeDayFilter={setSentenceDay}
          onScore={onCompleteDrill}
        />
      )}
    </div>
  );
};

/* ---------------- 1. NOUN EN/ETT & FORMS DRILL ---------------- */
const NounDrill: React.FC<{ progress: UserProgress; onScore: () => void }> = ({
  progress,
  onScore,
}) => {
  const nounPool = useMemo(
    () => allWords.filter((w) => w.pos === 'noun' && w.gender),
    []
  );
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * Math.max(1, nounPool.length)));
  const [mode, setMode] = useState<'gender' | 'definite'>('gender');
  const [picked, setPicked] = useState<string | null>(null);

  const item: WordItem | undefined = nounPool[idx % Math.max(1, nounPool.length)];
  const bareNoun = item ? item.sv.replace(/^(en|ett)\s+/i, '') : '';

  const question = useMemo(() => {
    if (!item) return null;
    if (mode === 'definite' && item.forms?.defSg) {
      const altDef = item.gender === 'en' ? `${bareNoun}et` : `${bareNoun}en`;
      return {
        prompt: `Оберіть визначену форму (bestämd form) для «${item.sv}»`,
        hint: item.uk,
        options: shuffle([item.forms.defSg, altDef]),
        correct: item.forms.defSg,
      };
    }
    return {
      prompt: `Який артикль (рід) має слово «${bareNoun}»?`,
      hint: item.uk,
      options: ['en', 'ett'],
      correct: item.gender!,
    };
  }, [item, mode, bareNoun]);

  if (!item || !question) return null;

  const isCorrect = picked === question.correct;

  const next = () => {
    setPicked(null);
    setIdx((prev) => (prev + 1 + Math.floor(Math.random() * 5)) % nounPool.length);
  };

  const handlePick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === question.correct) onScore();
    speakSwedish(item.forms?.defSg && mode === 'definite' ? item.forms.defSg : item.sv, progress.settings.speechRate);
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="row-between">
        <div className="chip-row" style={{ paddingBottom: 0 }}>
          <button
            type="button"
            className={`chip ${mode === 'gender' ? 'active' : ''}`}
            onClick={() => {
              setMode('gender');
              setPicked(null);
            }}
          >
            en чи ett?
          </button>
          <button
            type="button"
            className={`chip ${mode === 'definite' ? 'active' : ''}`}
            onClick={() => {
              setMode('definite');
              setPicked(null);
            }}
          >
            Означена форма
          </button>
        </div>
        <span className="badge badge-pos">Dag {item.day}</span>
      </div>

      <div style={{ textAlign: 'center', padding: '10px 4px' }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>
          {question.prompt}
        </div>
        <div style={{ fontSize: 28, fontWeight: 800 }}>
          {mode === 'gender' ? bareNoun : item.sv}
        </div>
        <div style={{ fontSize: 16, color: 'var(--blue)', fontWeight: 600, marginTop: 4 }}>
          {question.hint}
        </div>
      </div>

      <div className="choice-grid">
        {question.options.map((opt) => {
          let cls = 'choice-btn';
          if (picked) {
            if (opt === question.correct) cls += ' correct';
            else if (opt === picked) cls += ' wrong';
          }
          return (
            <button key={opt} type="button" className={cls} onClick={() => handlePick(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <>
          <div className={`feedback-banner ${isCorrect ? 'ok' : 'err'}`}>
            <div className="row-between">
              <span>
                {isCorrect ? 'Правильно! ' : 'Не зовсім. '}
                <strong>{item.sv}</strong> — {item.uk}
              </span>
              <AudioButton text={item.sv} rate={progress.settings.speechRate} size="sm" />
            </div>
          </div>

          {item.forms && (
            <div className="forms-strip">
              {item.forms.indefSg && (
                <div className="form-cell">
                  <span className="form-label">Одн. неозн.</span>
                  <strong>{item.forms.indefSg}</strong>
                </div>
              )}
              {item.forms.defSg && (
                <div className="form-cell">
                  <span className="form-label">Одн. озн.</span>
                  <strong>{item.forms.defSg}</strong>
                </div>
              )}
              {item.forms.indefPl && (
                <div className="form-cell">
                  <span className="form-label">Мн. неозн.</span>
                  <strong>{item.forms.indefPl}</strong>
                </div>
              )}
              {item.forms.defPl && (
                <div className="form-cell">
                  <span className="form-label">Мн. озн.</span>
                  <strong>{item.forms.defPl}</strong>
                </div>
              )}
            </div>
          )}

          <button type="button" className="btn btn-primary btn-block" onClick={next}>
            Наступне слово <ArrowRight size={17} />
          </button>
        </>
      )}
    </div>
  );
};

/* ---------------- 2. VERBS TENSE DRILL ---------------- */
const VerbDrill: React.FC<{ progress: UserProgress; onScore: () => void }> = ({
  progress,
  onScore,
}) => {
  const verbPool = useMemo(
    () =>
      allWords.filter(
        (w) => w.pos === 'verb' && w.forms?.infinitiv && (w.forms.presens || w.forms.preteritum)
      ),
    []
  );

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const item = verbPool[idx % Math.max(1, verbPool.length)];

  const quiz = useMemo(() => {
    if (!item || !item.forms) return null;
    const inf = item.forms.infinitiv!;
    const askPast = Boolean(item.forms.preteritum);
    const target = askPast ? item.forms.preteritum! : item.forms.presens!;
    const label = askPast ? 'минулий час (Preteritum — вчора)' : 'теперішній час (Presens — зараз)';

    // Generate plausible distractors from other verbs or regular endings
    const distractors = new Set<string>();
    if (askPast && item.forms.presens) distractors.add(item.forms.presens);
    if (!askPast && item.forms.preteritum) distractors.add(item.forms.preteritum);
    distractors.add(inf + (askPast ? 'de' : 'r'));
    distractors.add(inf.replace(/a$/, '') + (askPast ? 'te' : 'er'));

    for (const v of shuffle(verbPool)) {
      if (distractors.size >= 3) break;
      const candidate = askPast ? v.forms?.preteritum : v.forms?.presens;
      if (candidate && candidate !== target) distractors.add(candidate);
    }

    const opts = shuffle([target, ...Array.from(distractors).filter((d) => d !== target).slice(0, 3)]);
    return { inf, label, target, opts };
  }, [item, verbPool]);

  if (!item || !quiz) return null;

  const isCorrect = picked === quiz.target;

  const handlePick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === quiz.target) onScore();
    speakSwedish(`jag ${quiz.target}`, progress.settings.speechRate);
  };

  const next = () => {
    setPicked(null);
    setIdx((i) => (i + 1 + Math.floor(Math.random() * 3)) % verbPool.length);
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="row-between">
        <span className="badge badge-pos">Дієслова • {verbPool.length} у базі</span>
        <span className="badge badge-pos">Dag {item.day}</span>
      </div>

      <div style={{ textAlign: 'center', padding: '8px 4px' }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Оберіть <strong>{quiz.label}</strong>:
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>{quiz.inf}</div>
        <div style={{ fontSize: 15, color: 'var(--blue)', fontWeight: 600, marginTop: 4 }}>
          {item.uk}
        </div>
      </div>

      <div className="choice-grid">
        {quiz.opts.map((opt) => {
          let cls = 'choice-btn';
          if (picked) {
            if (opt === quiz.target) cls += ' correct';
            else if (opt === picked) cls += ' wrong';
          }
          return (
            <button key={opt} type="button" className={cls} onClick={() => handlePick(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      {picked && (
        <>
          <div className={`feedback-banner ${isCorrect ? 'ok' : 'err'}`}>
            <div className="row-between">
              <span>
                {isCorrect ? 'Чудово! ' : 'Правильна відповідь: '}
                <strong>{quiz.target}</strong> (майбутній: <em>ska {quiz.inf}</em>)
              </span>
              <AudioButton
                text={`${quiz.inf}. ${item.forms?.presens || ''}. ${item.forms?.preteritum || ''}`}
                rate={progress.settings.speechRate}
                size="sm"
              />
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-block" onClick={next}>
            Наступне дієслово <ArrowRight size={17} />
          </button>
        </>
      )}
    </div>
  );
};

/* ---------------- 3. V2 WORD ORDER DRILL ---------------- */
const V2Drill: React.FC<{ progress: UserProgress; onScore: () => void }> = ({
  progress,
  onScore,
}) => {
  const [idx, setIdx] = useState(0);
  const item = V2_DRILLS[idx % V2_DRILLS.length];

  const poolTokens = useMemo(
    () => shuffle(item.tokens.map((t, i) => ({ id: `${item.id}-${i}`, text: t }))),
    [item]
  );

  const [chosen, setChosen] = useState<{ id: string; text: string }[]>([]);
  const [checked, setChecked] = useState<'none' | 'ok' | 'err'>('none');

  const reset = () => {
    setChosen([]);
    setChecked('none');
  };

  const next = () => {
    setChosen([]);
    setChecked('none');
    setIdx((i) => (i + 1) % V2_DRILLS.length);
  };

  const togglePoolToken = (tok: { id: string; text: string }) => {
    if (checked !== 'none') return;
    if (chosen.some((c) => c.id === tok.id)) return;
    setChosen((prev) => [...prev, tok]);
  };

  const removeChosen = (id: string) => {
    if (checked !== 'none') return;
    setChosen((prev) => prev.filter((c) => c.id !== id));
  };

  const checkAnswer = () => {
    const built = chosen.map((c) => c.text).join(' ');
    const target = item.tokens.join(' ');
    if (built === target) {
      setChecked('ok');
      onScore();
      speakSwedish(target, progress.settings.speechRate);
    } else {
      setChecked('err');
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="row-between">
        <span className="badge badge-pos">
          {item.orderType === 'omvand' ? 'Зворотний порядок (V2)' : 'Прямий порядок'}
        </span>
        <span className="badge badge-pos">
          {idx + 1} / {V2_DRILLS.length} • Dag {item.day}
        </span>
      </div>

      <div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
          Складіть шведське речення (дієслово завжди на 2-му місці!):
        </div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{item.uk}</div>
      </div>

      <div className="tile-answer">
        {chosen.length === 0 ? (
          <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Натискайте на слова нижче...
          </span>
        ) : (
          chosen.map((c) => (
            <button
              key={c.id}
              type="button"
              className="word-tile selected"
              onClick={() => removeChosen(c.id)}
            >
              {c.text}
            </button>
          ))
        )}
      </div>

      <div className="tile-pool">
        {poolTokens
          .filter((t) => !chosen.some((c) => c.id === t.id))
          .map((t) => (
            <button
              key={t.id}
              type="button"
              className="word-tile"
              onClick={() => togglePoolToken(t)}
            >
              {t.text}
            </button>
          ))}
      </div>

      {checked === 'none' ? (
        <div className="row-between">
          <button type="button" className="btn btn-soft btn-sm" onClick={reset}>
            <RotateCcw size={15} /> Очистити
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={chosen.length !== item.tokens.length}
            onClick={checkAnswer}
          >
            Перевірити
          </button>
        </div>
      ) : (
        <>
          <div className={`feedback-banner ${checked === 'ok' ? 'ok' : 'err'}`}>
            <div className="row-between">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {checked === 'ok' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                <span>
                  {checked === 'ok' ? 'Точно за правилом V2!' : `Правильно: ${item.tokens.join(' ')}`}
                </span>
              </div>
              <AudioButton text={item.tokens.join(' ')} rate={progress.settings.speechRate} size="sm" />
            </div>
            <div style={{ fontWeight: 400, marginTop: 6, fontSize: 13 }}>{item.explanation}</div>
          </div>
          <div className="row-between">
            <button type="button" className="btn btn-soft" onClick={reset}>
              Спробувати ще
            </button>
            <button type="button" className="btn btn-primary" onClick={next}>
              Далі <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

/* ---------------- 4. SENTENCE & DIALOGUE BUILDER ---------------- */
const SentenceBuilderDrill: React.FC<{
  progress: UserProgress;
  dayFilter: number | 'all';
  onChangeDayFilter: (d: number | 'all') => void;
  onScore: () => void;
}> = ({ progress, dayFilter, onChangeDayFilter, onScore }) => {
  const pool = useMemo(() => {
    const filtered =
      dayFilter === 'all'
        ? allSentences.filter((s) => s.sv.split(/\s+/).length >= 3 && s.sv.split(/\s+/).length <= 9)
        : allSentences.filter((s) => s.day === dayFilter && s.sv.split(/\s+/).length >= 2);
    return filtered.length > 0 ? filtered : allSentences.slice(0, 20);
  }, [dayFilter]);

  const [idx, setIdx] = useState(0);
  const current = pool[idx % pool.length];

  const targetTokens = useMemo(
    () => current.sv.split(/\s+/).filter(Boolean),
    [current]
  );

  const scrambled = useMemo(
    () => shuffle(targetTokens.map((t, i) => ({ id: `${current.id}-${i}`, text: t }))),
    [current, targetTokens]
  );

  const [chosen, setChosen] = useState<{ id: string; text: string }[]>([]);
  const [status, setStatus] = useState<'none' | 'ok' | 'err'>('none');

  useEffect(() => {
    setChosen([]);
    setStatus('none');
  }, [current?.id]);

  const check = () => {
    const built = chosen.map((c) => c.text).join(' ');
    if (built === targetTokens.join(' ')) {
      setStatus('ok');
      onScore();
      speakSwedish(current.sv, progress.settings.speechRate);
    } else {
      setStatus('err');
    }
  };

  const next = () => {
    setIdx((i) => (i + 1) % pool.length);
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="row-between">
        <label htmlFor="sent-day" style={{ fontSize: 13, fontWeight: 600 }}>
          Джерело фраз:
        </label>
        <select
          id="sent-day"
          value={dayFilter}
          onChange={(e) => {
            const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
            onChangeDayFilter(val);
            setIdx(0);
          }}
          style={{
            padding: '7px 10px',
            borderRadius: 10,
            border: '1px solid var(--border)',
            background: 'var(--surface-2)',
            fontWeight: 600,
            maxWidth: '65%',
          }}
        >
          <option value="all">Усі уроки ({allSentences.length} фраз)</option>
          {courseData.days
            .filter((d) => d.sentences.length > 0)
            .map((d) => (
              <option key={d.day} value={d.day}>
                Dag {d.day}: {d.titleUk.replace(/^День \d+\s*[—-]\s*/, '')}
              </option>
            ))}
        </select>
      </div>

      <div className="row-between">
        <span className="badge badge-pos">
          {current.isDialogue ? 'З діалогу' : 'Приклад'} • Dag {current.day}
        </span>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {(idx % pool.length) + 1} / {pool.length}
        </span>
      </div>

      <div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
          Перекладіть шведською, збираючи слова:
        </div>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{current.uk}</div>
      </div>

      <div className="tile-answer">
        {chosen.length === 0 ? (
          <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Натисніть на шведські слова нижче...
          </span>
        ) : (
          chosen.map((c) => (
            <button
              key={c.id}
              type="button"
              className="word-tile selected"
              onClick={() => status === 'none' && setChosen((p) => p.filter((x) => x.id !== c.id))}
            >
              {c.text}
            </button>
          ))
        )}
      </div>

      <div className="tile-pool">
        {scrambled
          .filter((t) => !chosen.some((c) => c.id === t.id))
          .map((t) => (
            <button
              key={t.id}
              type="button"
              className="word-tile"
              onClick={() => status === 'none' && setChosen((p) => [...p, t])}
            >
              {t.text}
            </button>
          ))}
      </div>

      {status === 'none' ? (
        <div className="row-between">
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => setChosen([])}
          >
            <RotateCcw size={15} /> Скинути
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={chosen.length !== targetTokens.length}
            onClick={check}
          >
            <Sparkles size={16} /> Перевірити
          </button>
        </div>
      ) : (
        <>
          <div className={`feedback-banner ${status === 'ok' ? 'ok' : 'err'}`}>
            <div className="row-between">
              <span>{status === 'ok' ? 'Бездоганно!' : `Очікувалось: ${current.sv}`}</span>
              <AudioButton text={current.sv} rate={progress.settings.speechRate} showSlow size="sm" />
            </div>
          </div>
          <div className="row-between">
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => {
                setChosen([]);
                setStatus('none');
              }}
            >
              Ще раз
            </button>
            <button type="button" className="btn btn-primary" onClick={next}>
              Наступне речення <ArrowRight size={17} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
