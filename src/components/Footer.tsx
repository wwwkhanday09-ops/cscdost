import React, { useState, useEffect } from 'react';
import { ShieldCheck, Eye, Lock, ArrowUp, UserCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenLegalModal: (policy: 'Privacy Policy' | 'Terms of Use' | 'Hyperlink Policy' | 'Copyright Policy' | 'Disclaimer') => void;
  onOpenStaffPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegalModal, onOpenStaffPortal }) => {
  const [visitorCount, setVisitorCount] = useState(24958102);

  // Increment hit counter periodically to simulate live traffic
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-300 text-xs border-t-4 border-indigo-900 pt-10 pb-16 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Grid: Branding, Services Quick Links, Visitor Counter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          
          {/* Col 1: Portal Brand & VLE ID */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center">
                CSC
              </div>
              <span className="font-extrabold text-base text-white tracking-tight font-poppins">CSC DOST PORTAL</span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Authorized Common Services Centre Digital Shop providing online sarkari application filing, exam hall tickets, PAN card updates, and e-KYC services across Digital India.
            </p>

            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-slate-300 font-mono text-[11px] space-y-1">
              <div>VLE Station ID: <strong className="text-amber-400">212515670018</strong></div>
              <div>Authorized VLE Lead: <strong className="text-white">Wasim Ahmad Khanday</strong></div>
              <div>Helpdesk Contact: <a href="tel:+917006833767" className="text-emerald-400 font-bold hover:underline">+91 70068 33767</a></div>
            </div>
          </div>

          {/* Col 2: Legal Navigation Links */}
          <div className="lg:col-span-4 space-y-2">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider mb-3 text-amber-300">
              Government Portal Policies
            </h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li>
                <button onClick={() => onOpenLegalModal('Privacy Policy')} className="hover:text-amber-300 transition-colors">
                  • Privacy Policy (DPDP Act Compliant)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('Terms of Use')} className="hover:text-amber-300 transition-colors">
                  • Terms & Conditions of Service
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('Hyperlink Policy')} className="hover:text-amber-300 transition-colors">
                  • Official Hyperlink Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('Copyright Policy')} className="hover:text-amber-300 transition-colors">
                  • Copyright Policy & Attribution
                </button>
              </li>
              <li>
                <button onClick={() => onOpenLegalModal('Disclaimer')} className="hover:text-amber-300 transition-colors">
                  • Government Service Disclaimer
                </button>
              </li>
              <li className="pt-1">
                <button onClick={onOpenStaffPortal} className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Staff Admin Login Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Visitor Hits Counter Widget */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider mb-3 text-amber-300">
              Visitor Statistics
            </h4>

            {/* Live Counter Box */}
            <div id="visitor-hits-counter-widget" className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-2 shadow-inner">
              <div className="flex items-center justify-center gap-1.5 text-slate-400 text-[11px] uppercase font-bold">
                <Eye className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Live Portal Hits Counter</span>
              </div>

              <div className="text-2xl font-mono font-extrabold text-amber-400 tracking-wider bg-black/50 py-1.5 px-3 rounded-lg border border-slate-800">
                {visitorCount.toLocaleString()}
              </div>

              <span className="text-[10px] text-emerald-400 font-medium block">
                ● Live Updates Active • Digital India Hub
              </span>
            </div>

            <button
              onClick={scrollToTop}
              className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 py-2 rounded-lg font-bold transition-colors flex items-center justify-center gap-1 text-[11px]"
            >
              <ArrowUp className="w-3.5 h-3.5" /> Back To Top
            </button>
          </div>

        </div>

        {/* Bottom Official Copyright Notice */}
        <div className="pt-2 text-center text-slate-400 text-[11px] space-y-2">
          <p id="official-copyright-text" className="font-mono text-slate-300 font-semibold">
            © 2026 Verified Common Service Centre ID :- 212515670018. All Rights Reserved. Author: Wasim Ahmad Khanday
          </p>
          <p className="text-slate-500 text-[10px]">
            Designed and developed for Ministry of Electronics & IT (MeitY) CSC e-Governance initiative.
          </p>
        </div>

      </div>
    </footer>
  );
};
