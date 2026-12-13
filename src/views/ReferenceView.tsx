import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { allWords } from '../data/course';
import { GRAMMAR_TOPICS } from '../data/grammarReference';
import type { PartOfSpeech, UserProgress } from '../types/course';
import { AudioButton } from '../components/AudioButton';

interface ReferenceViewProps {
  progress: UserProgress;
  onJumpToDay: (day: number) => void;
}

export const ReferenceView: React.FC<ReferenceViewProps> = ({ progress, onJumpToDay }) => {
  const [subTab, setSubTab] = useState<'grammar' | 'dictionary'>('grammar');
  const [openTopic, setOpenTopic] = useState<string | null>(GRAMMAR_TOPICS[0].id);
  const [query, setQuery] = useState('');
  const [posFilter, setPosFilter] = useState<PartOfSpeech | 'all' | 'en' | 'ett'>('all');

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allWords.filter((w) => {
      if (posFilter === 'en' && w.gender !== 'en') return false;
      if (posFilter === 'ett' && w.gender !== 'ett') return false;
      if (posFilter !== 'all' && posFilter !== 'en' && posFilter !== 'ett' && w.pos !== posFilter) {
        return false;
      }
      if (!q) return true;
      return (
        w.sv.toLowerCase().includes(q) ||
        w.uk.toLowerCase().includes(q) ||
        w.forms?.defSg?.toLowerCase().includes(q) ||
        w.forms?.indefPl?.toLowerCase().includes(q) ||
        w.forms?.preteritum?.toLowerCase().includes(q)
      );
    });
  }, [query, posFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 20 }}>Довідник A1</h2>
        <div className="brand-sub">Зведена граматика та єдиний словник усіх 80 днів</div>
      </div>

      <div className="chip-row">
        <button
          type="button"
          className={`chip ${subTab === 'grammar' ? 'active' : ''}`}
          onClick={() => setSubTab('grammar')}
        >
          <BookMarked size={14} /> Граматика A1 ({GRAMMAR_TOPICS.length} тем)
        </button>
        <button
          type="button"
          className={`chip ${subTab === 'dictionary' ? 'active' : ''}`}
          onClick={() => setSubTab('dictionary')}
        >
          Словник курсу ({allWords.length})
        </button>
      </div>

      {subTab === 'grammar' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {GRAMMAR_TOPICS.map((t) => {
            const isOpen = openTopic === t.id;
            return (
              <div key={t.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpenTopic(isOpen ? null : t.id)}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    textAlign: 'left',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{t.titleUk}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {t.titleSv}
                    </div>
                  </div>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 16px 16px',
                      borderTop: '1px solid var(--border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.5 }}>{t.summaryUk}</p>

                    <div className="row-wrap" style={{ gap: 6 }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Уроки:</span>
                      {t.days.map((d) => (
                        <button
                          key={d}
                          type="button"
                          className="chip"
                          style={{ minHeight: 28, padding: '2px 10px', fontSize: 12 }}
                          onClick={() => onJumpToDay(d)}
                        >
                          Dag {d}
                        </button>
                      ))}
                    </div>

                    {t.rules.map((rule, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: 'var(--surface-2)',
                          borderRadius: 12,
                          padding: 12,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 14 }}>{rule.label}</div>
                        {rule.formula && (
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              color: 'var(--blue)',
                              background: 'var(--blue-light)',
                              padding: '6px 10px',
                              borderRadius: 8,
                            }}
                          >
                            {rule.formula}
                          </div>
                        )}
                        {rule.examples.map((ex, k) => (
                          <div key={k} className="row-between" style={{ gap: 8 }}>
                            <div style={{ fontSize: 13 }}>
                              <strong>{ex.sv}</strong>
                              <div style={{ color: 'var(--text-muted)' }}>{ex.uk}</div>
                            </div>
                            <AudioButton text={ex.sv} rate={progress.settings.speechRate} size="sm" />
                          </div>
                        ))}
                      </div>
                    ))}

                    {t.table && (
                      <div className="table-scroll">
                        <table className="gram-table">
                          <thead>
                            <tr>
                              {t.table.headers.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {t.table.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci}>
                                    {ci === 0 ? <strong>{cell}</strong> : cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <div className="search-box">
            <Search size={18} color="var(--text-muted)" />
            <input
              type="search"
              placeholder="Пошук шведською або українською..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="chip-row">
            {[
              ['all', 'Усі'],
              ['en', 'en-слова'],
              ['ett', 'ett-слова'],
              ['verb', 'Дієслова'],
              ['adj', 'Прикметники'],
              ['pronoun', 'Займенники'],
              ['number', 'Числа'],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                className={`chip ${posFilter === val ? 'active' : ''}`}
                onClick={() => setPosFilter(val as typeof posFilter)}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Знайдено: {filteredWords.length} слів {filteredWords.length > 120 ? '(показано перші 120)' : ''}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filteredWords.slice(0, 120).map((w) => (
              <div key={w.id} className="word-card">
                <div className="word-top">
                  <div style={{ minWidth: 0 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <span className="word-sv">{w.sv}</span>
                      {w.gender && (
                        <span className={`badge ${w.gender === 'en' ? 'badge-en' : 'badge-ett'}`}>
                          {w.gender}
                        </span>
                      )}
                      <button
                        type="button"
                        className="badge badge-pos"
                        onClick={() => onJumpToDay(w.day)}
                      >
                        Dag {w.day}
                      </button>
                    </div>
                    <div className="word-uk">{w.uk}</div>
                    {w.forms && (w.forms.defSg || w.forms.presens || w.forms.preteritum || w.forms.ettForm) && (
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                        {[
                          w.forms.defSg,
                          w.forms.indefPl,
                          w.forms.defPl,
                          w.forms.presens,
                          w.forms.preteritum,
                          w.forms.ettForm,
                          w.forms.pluralForm,
                        ]
                          .filter(Boolean)
                          .join(' • ')}
                      </div>
                    )}
                  </div>
                  <AudioButton text={w.sv} rate={progress.settings.speechRate} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
