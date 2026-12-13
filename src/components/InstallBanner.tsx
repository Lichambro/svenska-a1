import React, { useEffect, useState } from 'react';
import { Share, PlusSquare, X } from 'lucide-react';

const DISMISS_KEY = 'svenska-a1-install-dismissed';

export const InstallBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
      const ua = window.navigator.userAgent;
      const isIOS = /iPhone|iPad|iPod/i.test(ua);
      const isStandalone =
        (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
        window.matchMedia('(display-mode: standalone)').matches;
      if (isIOS && !isStandalone) {
        setVisible(true);
      }
    } catch {
      // ignore
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="install-banner" role="region" aria-label="Встановлення на iPhone">
      <div>
        <h4>Додайте тренажер на екран iPhone</h4>
        <p>
          Натисніть{' '}
          <Share size={14} style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
          <strong>Поділитися</strong> в Safari, а потім{' '}
          <PlusSquare size={14} style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
          <strong>«На початковий екран»</strong> — і курс працюватиме навіть офлайн.
        </p>
      </div>
      <button
        type="button"
        className="install-close"
        onClick={dismiss}
        aria-label="Закрити підказку"
      >
        <X size={18} />
      </button>
    </div>
  );
};
