import React from 'react';
import { PhoneCall, Clock, MessageSquare, ZoomIn, ZoomOut, RefreshCw, ShieldCheck } from 'lucide-react';
import { FontScale } from '../types';

interface TopBarProps {
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  onWhatsAppClick: () => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  fontScale,
  setFontScale,
  onWhatsAppClick,
  language,
  setLanguage,
}) => {
  return (
    <div id="top-utility-bar" className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        
        {/* Left Side: Helpdesk Contact Details */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-300">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="inline-block text-base leading-none select-none" aria-label="Indian Flag">🇮🇳</span>
            <span className="text-amber-400 font-semibold tracking-wide">CSC VLE HUB</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">Node ID: <strong className="text-slate-200 font-mono">212515670018</strong></span>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-slate-300">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
            <span>Helpdesk:</span>
            <a 
              href="tel:+917006833767" 
              id="top-helpdesk-phone"
              className="font-mono font-semibold text-white hover:text-emerald-400 transition-colors"
            >
              +91 70068 33767
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-sky-400" />
            <span>Hours: <strong className="text-slate-300 font-medium">09:00 AM to 08:30 PM</strong></span>
          </div>

          <div className="hidden xl:flex items-center gap-1 text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded-full font-medium text-[11px]">
            <ShieldCheck className="w-3 h-3" />
            <span>Govt Authorized Partner</span>
          </div>
        </div>

        {/* Right Side: Text Size Adjusters & WhatsApp Live Support */}
        <div className="flex items-center gap-3">
          
          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-800/90 rounded border border-slate-700/80 px-1.5 py-0.5">
            <button
              id="lang-btn-en"
              onClick={() => setLanguage('English')}
              className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                language === 'English' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ENG
            </button>
            <button
              id="lang-btn-hi"
              onClick={() => setLanguage('Hindi')}
              className={`px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                language === 'Hindi' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Text Size Adjusters (-A A +A) */}
          <div id="text-size-adjuster" className="flex items-center bg-slate-800 border border-slate-700 rounded overflow-hidden">
            <button
              id="btn-font-smaller"
              onClick={() => setFontScale('normal')}
              title="Reset Font Size (-A)"
              className={`px-2 py-1 text-[11px] font-bold border-r border-slate-700 transition-colors ${
                fontScale === 'normal' ? 'bg-indigo-700 text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              -A
            </button>
            <button
              id="btn-font-medium"
              onClick={() => setFontScale('large')}
              title="Medium Font Size (A)"
              className={`px-2 py-1 text-[12px] font-bold border-r border-slate-700 transition-colors ${
                fontScale === 'large' ? 'bg-indigo-700 text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              A
            </button>
            <button
              id="btn-font-larger"
              onClick={() => setFontScale('xlarge')}
              title="Increase Font Size (+A)"
              className={`px-2 py-1 text-[13px] font-bold transition-colors ${
                fontScale === 'xlarge' ? 'bg-indigo-700 text-white' : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              +A
            </button>
          </div>

          {/* WhatsApp Live Support Link */}
          <button
            id="whatsapp-live-support-btn"
            onClick={onWhatsAppClick}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-2.5 py-1 rounded shadow-sm hover:shadow transition-all active:scale-95 text-[11px]"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">WhatsApp</span> Live Support
          </button>
        </div>

      </div>
    </div>
  );
};
