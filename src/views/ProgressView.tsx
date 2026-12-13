import React, { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Flame,
  Info,
  Moon,
  Sun,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  allWords,
  FACEBOOK_GROUP_URL,
  YOUTUBE_PLAYLIST_URL,
} from '../data/course';
import type { AppSettings, UserProgress } from '../types/course';
import { loadSwedishVoices, speakSwedish } from '../utils/speech';

interface ProgressViewProps {
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onImportProgress: (data: UserProgress) => void;
  onResetProgress: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onUpdateSettings,
  onImportProgress,
  onResetProgress,
}) => {
  const [svVoices, setSvVoices] = useState<string[]>([]);
  const [importMsg, setImportMsg] = useState<string>('');

  useEffect(() => {
    const refresh = () => {
      setSvVoices(loadSwedishVoices().map((v) => `${v.name} (${v.lang})`));
    };
    refresh();
    window.speechSynthesis?.addEventListener?.('voiceschanged', refresh);
    return () => {
      window.speechSynthesis?.removeEventListener?.('voiceschanged', refresh);
    };
  }, []);

  const masteredCount = Object.values(progress.srs).filter((r) => r.interval >= 3).length;
  const seenCount = Object.keys(progress.srs).length;
  const goalPct = Math.min(
    100,
    Math.round((progress.todayReviewed / Math.max(1, progress.settings.dailyGoal)) * 100)
  );

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `svenska-a1-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProgress;
        if (Array.isArray(parsed.completedDays) && typeof parsed.srs === 'object') {
          onImportProgress(parsed);
          setImportMsg('Прогрес успішно відновлено!');
        } else {
          setImportMsg('Невірний формат файлу.');
        }
      } catch {
        setImportMsg('Не вдалося прочитати JSON-файл.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 20 }}>Прогрес і налаштування</h2>
        <div className="brand-sub">Ваша статистика, звук на iPhone та резервна копія</div>
      </div>

      {/* Daily goal card */}
      <div className="card">
        <div className="row-between">
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
              ДЕННА ЦІЛЬ
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              {progress.todayReviewed} / {progress.settings.dailyGoal} карток і вправ
            </div>
          </div>
          <div className="stat-pill gold">
            <Flame size={16} /> {progress.streak} дн.
          </div>
        </div>
        <div className="progress-track light">
          <div className="progress-fill blue" style={{ width: `${goalPct}%` }} />
        </div>
      </div>

      {/* Stats grid */}
      <div className="choice-grid">
        <div className="card">
          <div className="brand-sub">Пройдено уроків</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--blue)' }}>
            {progress.completedDays.length} <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/ 80</span>
          </div>
        </div>
        <div className="card">
          <div className="brand-sub">Вивчено в SRS</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--green)' }}>
            {masteredCount} <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/ {allWords.length}</span>
          </div>
        </div>
        <div className="card">
          <div className="brand-sub">Переглянуто слів</div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{seenCount}</div>
        </div>
        <div className="card">
          <div className="brand-sub">Пройдено тренажерів</div>
          <div style={{ fontSize: 24, fontWeight: 800 }}>{progress.drillsCompleted}</div>
        </div>
      </div>

      {/* Audio & Display Settings */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <strong style={{ fontSize: 16 }}>Звук та інтерфейс</strong>

        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Швидкість шведської вимови</div>
            <div className="brand-sub">Повільніше зручніше на старті A1</div>
          </div>
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className={`chip ${progress.settings.speechRate < 0.8 ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ speechRate: 0.72 })}
            >
              0.7×
            </button>
            <button
              type="button"
              className={`chip ${progress.settings.speechRate >= 0.8 ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ speechRate: 0.92 })}
            >
              0.9×
            </button>
          </div>
        </div>

        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Автоозвучка нової картки</div>
            <div className="brand-sub">Озвучувати при показі в SRS</div>
          </div>
          <button
            type="button"
            className={`chip ${progress.settings.autoSpeak ? 'active' : ''}`}
            onClick={() => onUpdateSettings({ autoSpeak: !progress.settings.autoSpeak })}
          >
            {progress.settings.autoSpeak ? 'Увімкнено' : 'Вимкнено'}
          </button>
        </div>

        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Денна ціль</div>
          </div>
          <div className="row-wrap" style={{ gap: 6 }}>
            {[5, 10, 20, 30].map((g) => (
              <button
                key={g}
                type="button"
                className={`chip ${progress.settings.dailyGoal === g ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ dailyGoal: g })}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="row-between">
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Тема оформлення</div>
          </div>
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className={`chip ${progress.settings.theme === 'auto' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ theme: 'auto' })}
            >
              Авто
            </button>
            <button
              type="button"
              className={`chip ${progress.settings.theme === 'light' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ theme: 'light' })}
            >
              <Sun size={13} /> Світла
            </button>
            <button
              type="button"
              className={`chip ${progress.settings.theme === 'dark' ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ theme: 'dark' })}
            >
              <Moon size={13} /> Темна
            </button>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          <button
            type="button"
            className="btn btn-soft btn-block"
            onClick={() =>
              speakSwedish('Hej! Hur är läget? Jag lär mig svenska.', progress.settings.speechRate)
            }
          >
            <Volume2 size={17} /> Перевірити шведську озвучку (sv-SE)
          </button>
          <div className="brand-sub" style={{ marginTop: 6 }}>
            {svVoices.length > 0
              ? `Знайдено голоси: ${svVoices.slice(0, 3).join(', ')}`
              : 'Використовується системний голос sv-SE (на iPhone переконайтеся, що перемикач беззвучного режиму не блокує медіа).'}
          </div>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <strong style={{ fontSize: 16 }}>Резервна копія прогресу</strong>
        <div className="choice-grid">
          <button type="button" className="btn btn-outline btn-sm" onClick={handleExport}>
            <Download size={15} /> Експорт JSON
          </button>
          <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
            <Upload size={15} /> Імпорт JSON
            <input type="file" accept="application/json" hidden onChange={handleImport} />
          </label>
        </div>
        {importMsg && <div className="feedback-banner ok">{importMsg}</div>}
        <button
          type="button"
          className="btn btn-sm"
          style={{ background: 'var(--red-bg)', color: 'var(--red)', marginTop: 4 }}
          onClick={() => {
            if (window.confirm('Скинути весь прогрес і картки SRS?')) {
              onResetProgress();
            }
          }}
        >
          <Trash2 size={15} /> Скинути весь прогрес
        </button>
      </div>

      {/* Attribution */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="row-wrap" style={{ gap: 6 }}>
          <Info size={16} color="var(--blue)" />
          <strong style={{ fontSize: 15 }}>Про курс «Fem ord per dag – A1»</strong>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
          Матеріал курсу (Dag 1–80) створений <strong>Marie Rödemark</strong>. Вільне
          використання для особистого навчання, шкіл, мовних груп і волонтерів (без
          комерційного продажу). У цій веб-версії виправлено окремі неточності машинного
          перекладу та зведено граматику в єдиний довідник.
        </p>
        <div className="row-wrap" style={{ marginTop: 4 }}>
          <a
            href={YOUTUBE_PLAYLIST_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-soft btn-sm"
            style={{ textDecoration: 'none' }}
          >
            <ExternalLink size={14} /> YouTube плейлист
          </a>
          <a
            href={FACEBOOK_GROUP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-soft btn-sm"
            style={{ textDecoration: 'none' }}
          >
            <ExternalLink size={14} /> Svenska för Nyanlända
          </a>
        </div>
      </div>
    </div>
  );
};
