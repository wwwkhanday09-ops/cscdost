import React, { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { LiveTicker } from './components/LiveTicker';
import { HeroApplicationDesk } from './components/HeroApplicationDesk';
import { SarkariBulletinBoard } from './components/SarkariBulletinBoard';
import { ServicesDirectory } from './components/ServicesDirectory';
import { NodeLocationCard } from './components/NodeLocationCard';
import { Footer } from './components/Footer';
import { ReceiptModal } from './components/ReceiptModal';
import { StaffModal } from './components/StaffModal';
import { LegalModal } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import { WhatsAppFloating } from './components/WhatsAppFloating';

import { ALL_SERVICES, SARKARI_BULLETINS, INITIAL_SAMPLE_TOKENS } from './data/portalData';
import { FontScale, ApplicationToken } from './types';

export default function App() {
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [activeSection, setActiveSection] = useState<string>('hero-desk');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('pan-new');
  const [tokens, setTokens] = useState<Record<string, ApplicationToken>>(INITIAL_SAMPLE_TOKENS);
  const [activeReceiptToken, setActiveReceiptToken] = useState<ApplicationToken | null>(null);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [legalModalPolicy, setLegalModalPolicy] = useState<'Privacy Policy' | 'Terms of Use' | 'Hyperlink Policy' | 'Copyright Policy' | 'Disclaimer' | null>(null);
  const [language, setLanguage] = useState('English');

  // Smooth scroll to target element
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle new token creation from form submit
  const handleFormSubmit = (newToken: ApplicationToken) => {
    setTokens(prev => ({
      [newToken.tokenId]: newToken,
      ...prev,
    }));
  };

  // Handle service select from directory grid
  const handleSelectServiceFromDirectory = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setActiveSection('hero-desk');
    scrollToSection('hero-desk');
  };

  // Handle "Apply via Desk" click from Sarkari Bulletin Board
  const handleApplyFromBulletin = (jobTitle: string) => {
    // Look up if matching service exists or select closest
    const matchedService = ALL_SERVICES.find(s => 
      s.title.toLowerCase().includes(jobTitle.toLowerCase()) || 
      jobTitle.toLowerCase().includes(s.title.toLowerCase())
    );

    if (matchedService) {
      setSelectedServiceId(matchedService.id);
    } else {
      // Fallback to general SSC/Railway service
      setSelectedServiceId('pan-new');
    }

    setActiveSection('hero-desk');
    scrollToSection('hero-desk');
  };

  // Handle token status update from VLE staff modal
  const handleUpdateTokenStatus = (tokenId: string, status: ApplicationToken['status'], note?: string) => {
    setTokens(prev => {
      if (!prev[tokenId]) return prev;
      return {
        ...prev,
        [tokenId]: {
          ...prev[tokenId],
          status,
          vleNote: note || `Status updated to ${status} by VLE Operator Wasim Ahmad Khanday.`
        }
      };
    });
  };

  // Apply root font scale CSS class
  const getFontScaleClass = () => {
    switch (fontScale) {
      case 'large': return 'text-[15px]';
      case 'xlarge': return 'text-[16px]';
      default: return 'text-[14px]';
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-800 transition-all font-sans ${getFontScaleClass()}`}>
      
      {/* 1. Top Utility Bar */}
      <TopBar
        fontScale={fontScale}
        setFontScale={setFontScale}
        onWhatsAppClick={() => {
          const el = document.getElementById('floating-whatsapp-btn');
          if (el) el.click();
        }}
        language={language}
        setLanguage={setLanguage}
      />

      {/* 2. Main Header / Branding */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenStaffPortal={() => setIsStaffModalOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* 2b. Live Marquee Announcement Ticker */}
      <LiveTicker
        onBulletinClick={() => {
          setActiveSection('sarkari-bulletins');
          scrollToSection('sarkari-bulletins');
        }}
      />

      {/* Main Content Area */}
      <main>
        {/* 3. Hero Section / Digital Application & Appointment Desk */}
        <HeroApplicationDesk
          services={ALL_SERVICES}
          selectedServiceId={selectedServiceId}
          setSelectedServiceId={setSelectedServiceId}
          tokens={tokens}
          onFormSubmit={handleFormSubmit}
          onOpenReceipt={(token) => setActiveReceiptToken(token)}
        />

        {/* 4. Sarkari Exam & Jobs Bulletin Board */}
        <SarkariBulletinBoard
          bulletins={SARKARI_BULLETINS}
          onApplyForJob={handleApplyFromBulletin}
        />

        {/* 5. Comprehensive E-Services Directory */}
        <ServicesDirectory
          services={ALL_SERVICES}
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceFromDirectory}
        />

        {/* 6. Location & Contact Station */}
        <NodeLocationCard />
      </main>

      {/* 7. Footer & Legal Components */}
      <Footer
        onOpenLegalModal={(policy) => setLegalModalPolicy(policy)}
        onOpenStaffPortal={() => setIsStaffModalOpen(true)}
      />

      {/* Modals & Overlay Widgets */}
      <ReceiptModal
        token={activeReceiptToken}
        onClose={() => setActiveReceiptToken(null)}
      />

      <StaffModal
        isOpen={isStaffModalOpen}
        onClose={() => setIsStaffModalOpen(false)}
        tokens={tokens}
        onUpdateTokenStatus={handleUpdateTokenStatus}
      />

      <LegalModal
        policyType={legalModalPolicy}
        onClose={() => setLegalModalPolicy(null)}
      />

      <CookieBanner />

      <WhatsAppFloating />

    </div>
  );
}
