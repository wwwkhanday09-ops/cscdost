import React, { useState, useEffect } from 'react';
import { Cookie, Check, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('csc_dost_cookie_consent');
    if (!consent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('csc_dost_cookie_consent', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div id="cookie-consent-banner" className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 text-slate-100 backdrop-blur-md border-t-2 border-indigo-500 py-3.5 px-4 shadow-2xl animate-slideUp">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-800 text-amber-300 flex items-center justify-center shrink-0">
            <Cookie className="w-4 h-4" />
          </div>
          <p className="text-slate-300 leading-snug">
            We use secure essential browser storage to remember your dynamic application tokens, font scale preferences, and active portal sessions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="accept-cookies-btn"
            onClick={handleAccept}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2 rounded-lg shadow transition-all flex items-center gap-1 text-xs"
          >
            <Check className="w-4 h-4" />
            <span>I Accept</span>
          </button>
        </div>

      </div>
    </div>
  );
};
