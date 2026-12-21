import {useEffect, useState} from 'react';
import {Link} from './Router';

const CONSENT_KEY = 'yaa_cookie_consent_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 2500);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage failures
    }
    return undefined;
  }, []);

  const choose = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie preference notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-40 bg-white border border-[#DFE2E9] p-4 shadow-sm"
    >
      <div className="space-y-3">
        <p className="text-[12.5px] leading-relaxed text-[#52596A]">
          We use essential browser storage for navigation preferences. Optional analytics load only if you consent. See our{' '}
          <Link to="/privacy-policy" className="text-[#080131] font-medium underline underline-offset-2 hover:text-[#B85D00]">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="px-3.5 py-1.5 text-[12px] font-semibold text-white bg-[#080131] hover:bg-[#FF8E01] hover:text-[#080131] transition-colors whitespace-nowrap"
          >
            Accept optional
          </button>
          <button
            type="button"
            onClick={() => choose('essential')}
            className="px-3.5 py-1.5 text-[12px] font-semibold text-[#080131] border border-[#DFE2E9] hover:bg-[#F6F7F9] transition-colors whitespace-nowrap"
          >
            Essential only
          </button>
        </div>
      </div>
    </aside>
  );
}
