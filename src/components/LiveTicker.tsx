import React from 'react';
import { Bell, Flame, AlertCircle } from 'lucide-react';

interface LiveTickerProps {
  onBulletinClick: (bulletinId?: string) => void;
}

export const LiveTicker: React.FC<LiveTickerProps> = ({ onBulletinClick }) => {
  const announcements = [
    "📢 SSC CGL 2026 Official Notification Released — Apply before August 25, 2026 at CSC DOST Desk!",
    "⚡ Railway RRB NTPC Non-Technical 11,558 Posts Application Active — Fee Subsidy for SC/ST Candidate Cards!",
    "🟢 Ayushman Bharat Golden Card Free Verification Camp active today at CSC Node 212515670018!",
    "📝 UPSC Civil Services Prelims 2026 Admit Card Download & Fast Printout Link Online Now!",
    "🌾 PM Kisan Samman Nidhi 17th Kist Land Record Mapping & Biometric e-KYC Slot Booking Open!",
  ];

  return (
    <div className="bg-amber-500 text-slate-950 font-semibold text-xs py-2 px-4 shadow-sm border-b border-amber-600 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        
        {/* Fixed Ticker Label */}
        <div className="flex items-center gap-1.5 bg-slate-900 text-amber-300 font-extrabold px-2.5 py-1 rounded text-[11px] uppercase tracking-wider shrink-0 shadow-sm">
          <Flame className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          <span>LATEST NEWS:</span>
        </div>

        {/* Scrolling News Ticker Bar */}
        <div className="flex-1 overflow-hidden whitespace-nowrap relative">
          <div className="inline-block animate-marquee hover:pause cursor-pointer text-slate-900 font-bold" onClick={() => onBulletinClick()}>
            {announcements.map((text, idx) => (
              <span key={idx} className="inline-flex items-center gap-2 mr-10 hover:text-indigo-900 transition-colors">
                <span className="text-slate-800">{text}</span>
                <span className="text-amber-900 font-extrabold">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Quick Bulletin Jump Button */}
        <button
          onClick={() => onBulletinClick()}
          className="shrink-0 text-[11px] bg-slate-900 hover:bg-indigo-900 text-white font-bold px-2.5 py-1 rounded transition-colors hidden sm:block"
        >
          View All Bulletins →
        </button>

      </div>
    </div>
  );
};
