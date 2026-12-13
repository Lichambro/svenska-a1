import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakSwedish, isSpeechSupported } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  rate?: number;
  showSlow?: boolean;
  size?: 'sm' | 'md';
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  rate = 0.92,
  showSlow = false,
  size = 'md',
}) => {
  const [speakingMode, setSpeakingMode] = useState<'none' | 'normal' | 'slow'>('none');

  if (!isSpeechSupported()) return null;

  const handlePlay = (e: React.MouseEvent, mode: 'normal' | 'slow') => {
    e.stopPropagation();
    const chosenRate = mode === 'slow' ? 0.62 : rate;
    speakSwedish(text, chosenRate, {
      onStart: () => setSpeakingMode(mode),
      onEnd: () => setSpeakingMode('none'),
    });
  };

  return (
    <div className="row-wrap" style={{ gap: 6, flexShrink: 0 }}>
      <button
        type="button"
        className={`audio-btn ${speakingMode === 'normal' ? 'speaking' : ''}`}
        style={size === 'sm' ? { width: 34, height: 34, minWidth: 34 } : undefined}
        onClick={(e) => handlePlay(e, 'normal')}
        aria-label={`Озвучити: ${text}`}
        title="Озвучити шведською"
      >
        <Volume2 size={size === 'sm' ? 16 : 19} />
      </button>
      {showSlow && (
        <button
          type="button"
          className={`audio-btn slow ${speakingMode === 'slow' ? 'speaking' : ''}`}
          style={size === 'sm' ? { height: 34 } : undefined}
          onClick={(e) => handlePlay(e, 'slow')}
          aria-label={`Повільно: ${text}`}
          title="Повільна вимова"
        >
          0.6×
        </button>
      )}
    </div>
  );
};
