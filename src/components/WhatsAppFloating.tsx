import React, { useState } from 'react';
import { MessageSquare, X, Send, ShieldCheck, PhoneCall } from 'lucide-react';

export const WhatsAppFloating: React.FC = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('Hello Wasim Ahmad Khanday, I need help regarding CSC DOST form filing.');

  const whatsappPhone = "+917006833767";

  const handleOpenChat = () => {
    const encoded = encodeURIComponent(quickMsg);
    window.open(`https://wa.me/${whatsappPhone.replace(/[^0-9]/g, '')}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Interactive Tooltip Chat Popup */}
      {popupOpen && (
        <div className="mb-3 bg-white rounded-2xl shadow-2xl border border-slate-200 w-72 sm:w-80 overflow-hidden animate-scaleIn">
          <div className="bg-emerald-700 text-white p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white text-emerald-800 font-bold flex items-center justify-center text-xs shadow-sm">
                VLE
              </div>
              <div>
                <strong className="block text-xs font-bold font-poppins">Wasim Ahmad Khanday</strong>
                <span className="text-[10px] text-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping"></span>
                  Active Helpdesk VLE Node
                </span>
              </div>
            </div>
            <button onClick={() => setPopupOpen(false)} className="text-white/80 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 bg-slate-50 text-xs space-y-2.5">
            <div className="bg-emerald-100 text-emerald-900 p-2.5 rounded-xl rounded-tl-none border border-emerald-200 text-xs">
              👋 Namaste! Welcome to <strong>CSC DOST</strong> Helpdesk (+91 70068 33767). How can I assist with your application today?
            </div>

            <textarea
              rows={2}
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none resize-none bg-white font-sans"
            />

            <button
              onClick={handleOpenChat}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-xs shadow flex items-center justify-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Start WhatsApp Live Chat</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Main WhatsApp Button */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setPopupOpen(!popupOpen)}
        className="group relative bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center justify-center border-2 border-white focus:outline-none"
        title="WhatsApp Live Support (+91 70068 33767)"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        
        {/* Pulse Indicator */}
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full border-2 border-white flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-slate-900 rounded-full animate-ping"></span>
        </span>
      </button>

    </div>
  );
};
