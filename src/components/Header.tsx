import React, { useState } from 'react';
import { Menu, X, Shield, Lock, Bell, Sparkles, UserCheck, ChevronRight, Award } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenStaffPortal: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  onOpenStaffPortal,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header id="main-header" className="bg-white border-b-2 border-indigo-900 shadow-md sticky top-0 z-40">
      
      {/* Top Branding Banner with Deep Indigo Accent Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white py-3 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('hero-desk')}>
            {/* Custom Emblem Emblem Icon */}
            <div className="relative flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-lg border-2 border-amber-400 p-1.5 transform group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-gradient-to-br from-indigo-700 via-blue-800 to-indigo-900 rounded-lg flex flex-col items-center justify-center text-amber-300 font-extrabold text-sm leading-tight text-center">
                <span>CSC</span>
                <span className="text-[10px] text-emerald-300 tracking-wider">DOST</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center" title="Active VLE Centre">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight font-poppins text-white flex items-center gap-1.5">
                  CSC DOST <span className="text-xs bg-amber-400 text-slate-900 font-extrabold px-2 py-0.5 rounded tracking-wide font-sans">CSC VLE HUB</span>
                </h1>
              </div>
              <p className="text-xs text-blue-200 font-medium italic flex items-center gap-1">
                <span>"A Digital Shop for Digital India"</span>
                <span className="text-amber-300 font-semibold text-[11px] not-italic">| Authorized Desk</span>
              </p>
            </div>
          </div>

          {/* Official Digital India & Government Branding */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/15">
            <div className="flex items-center gap-2">
              {/* Digital India Stylized Emblem */}
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 font-extrabold text-xs">
                🇮🇳
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-amber-300 tracking-wider uppercase">Digital India</div>
                <div className="text-[10px] text-slate-200">Power To Empower</div>
              </div>
            </div>

            <div className="h-6 w-px bg-blue-700/60 hidden sm:block"></div>

            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] uppercase tracking-widest text-blue-200">VLE Code</span>
              <span className="text-xs font-mono font-bold text-emerald-300">212515670018</span>
            </div>
          </div>

        </div>
      </div>

      {/* Primary Navigation Menu */}
      <div className="bg-slate-100 border-t border-slate-200 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Desktop Navigation Links */}
          <nav id="main-nav-menu" className="hidden md:flex items-center space-x-1 py-1">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('hero-desk')}
              className={`px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeSection === 'hero-desk'
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200 hover:text-indigo-900'
              }`}
            >
              <span>Home</span>
            </button>

            <button
              id="nav-link-eservices"
              onClick={() => handleNavClick('eservices-directory')}
              className={`px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeSection === 'eservices-directory'
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200 hover:text-indigo-900'
              }`}
            >
              <span>E-Services</span>
            </button>

            <button
              id="nav-link-bulletins"
              onClick={() => handleNavClick('sarkari-bulletins')}
              className={`px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeSection === 'sarkari-bulletins'
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200 hover:text-indigo-900'
              }`}
            >
              <span>Sarkari Bulletins</span>
            </button>

            <button
              id="nav-link-node-info"
              onClick={() => handleNavClick('node-location')}
              className={`px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeSection === 'node-location'
                  ? 'bg-indigo-900 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200 hover:text-indigo-900'
              }`}
            >
              <span>CSC Centre Info</span>
            </button>

            <button
              id="nav-link-staff"
              onClick={onOpenStaffPortal}
              className="px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider text-slate-700 hover:bg-indigo-100 hover:text-indigo-900 transition-all flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5 text-indigo-700" />
              <span>Staff Portal</span>
            </button>
          </nav>

          {/* Right Side: Blinking "🔴 LIVE UPDATE" Badge */}
          <div className="flex items-center gap-2 py-2">
            <button
              id="live-update-badge"
              onClick={() => handleNavClick('sarkari-bulletins')}
              className="group flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm transition-all animate-pulse"
              title="Click to view active Govt exam notifications"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              <span className="tracking-wide">🔴 LIVE UPDATE</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-indigo-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-nav-dropdown" className="md:hidden py-3 border-t border-slate-200 space-y-1.5">
            <button
              onClick={() => handleNavClick('hero-desk')}
              className="w-full text-left px-4 py-2 font-bold text-sm text-slate-800 hover:bg-indigo-50 hover:text-indigo-900 rounded"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('eservices-directory')}
              className="w-full text-left px-4 py-2 font-bold text-sm text-slate-800 hover:bg-indigo-50 hover:text-indigo-900 rounded"
            >
              E-Services Directory
            </button>
            <button
              onClick={() => handleNavClick('sarkari-bulletins')}
              className="w-full text-left px-4 py-2 font-bold text-sm text-slate-800 hover:bg-indigo-50 hover:text-indigo-900 rounded"
            >
              Sarkari Job Bulletins
            </button>
            <button
              onClick={() => handleNavClick('node-location')}
              className="w-full text-left px-4 py-2 font-bold text-sm text-slate-800 hover:bg-indigo-50 hover:text-indigo-900 rounded"
            >
              CSC Node Location
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenStaffPortal(); }}
              className="w-full text-left px-4 py-2 font-bold text-sm text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded flex items-center gap-2"
            >
              <UserCheck className="w-4 h-4" />
              Staff / VLE Login Desk
            </button>
          </div>
        )}

      </div>
    </header>
  );
};
