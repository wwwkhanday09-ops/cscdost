import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Search, 
  Calculator, 
  Send, 
  QrCode, 
  Clock, 
  AlertCircle, 
  FileText,
  Sparkles,
  ArrowRight,
  Printer,
  Copy,
  Check
} from 'lucide-react';
import { ServiceItem, ApplicationToken } from '../types';

interface HeroApplicationDeskProps {
  services: ServiceItem[];
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  tokens: Record<string, ApplicationToken>;
  onFormSubmit: (token: ApplicationToken) => void;
  onOpenReceipt: (token: ApplicationToken) => void;
}

export const HeroApplicationDesk: React.FC<HeroApplicationDeskProps> = ({
  services,
  selectedServiceId,
  setSelectedServiceId,
  tokens,
  onFormSubmit,
  onOpenReceipt,
}) => {
  // Form State
  const [applicantName, setApplicantName] = useState('');
  const [whatsappMobile, setWhatsappMobile] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [category, setCategory] = useState<'General/OBC' | 'SC/ST/EWS/PwD'>('General/OBC');
  
  // Tracker State
  const [searchTokenId, setSearchTokenId] = useState('');
  const [trackerResult, setTrackerResult] = useState<ApplicationToken | null>(null);
  const [trackerError, setTrackerError] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Active Service Lookup
  const activeService = services.find(s => s.id === selectedServiceId) || services[0];

  // Dynamic Fee Calculation
  const baseGovtFee = activeService ? activeService.govtFee : 0;
  // Apply category concession logic (e.g. SC/ST gets 50% discount on Govt Exam Fees if > 0)
  const effectiveGovtFee = (category === 'SC/ST/EWS/PwD' && baseGovtFee > 100) 
    ? Math.round(baseGovtFee * 0.5) 
    : baseGovtFee;
  
  const portalFee = activeService ? activeService.portalFee : 30;
  const gstFee = Math.round(portalFee * 0.18); // 18% GST on CSC convenience charge
  const totalFee = effectiveGovtFee + portalFee + gstFee;

  // Handle Application Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!applicantName || !whatsappMobile) {
      alert('Please fill in Applicant Name and WhatsApp Mobile Number.');
      return;
    }

    // Generate unique Token ID
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const generatedTokenId = `CSC-${randomNum}-${activeService.id.substring(0, 3).toUpperCase()}`;

    const nowStr = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const newToken: ApplicationToken = {
      tokenId: generatedTokenId,
      applicantName,
      whatsappMobile,
      email: email || `${applicantName.toLowerCase().replace(/\s+/g, '.')}@cscdost.in`,
      dob: dob || '2000-01-01',
      serviceId: activeService.id,
      serviceName: activeService.title,
      category,
      govtFee: effectiveGovtFee,
      portalFee,
      gstFee,
      totalFee,
      submittedAt: nowStr,
      status: 'Received',
      estimatedCompletion: activeService.turnaround,
      vleNote: 'Application submitted successfully to CSC Node 212515670018. Document verification pending.'
    };

    onFormSubmit(newToken);
    onOpenReceipt(newToken);

    // Reset Form
    setApplicantName('');
    setWhatsappMobile('');
    setEmail('');
    setDob('');
  };

  // Handle Token Tracking Search
  const handleTrackerSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackerError(null);
    setTrackerResult(null);

    const query = searchTokenId.trim().toUpperCase();

    if (!query) {
      setTrackerError('Please enter a valid Token ID (e.g. CSC-9842-SRK).');
      return;
    }

    // Lookup token in tokens state
    if (tokens[query]) {
      setTrackerResult(tokens[query]);
    } else {
      // Check partial match
      const matchedKey = Object.keys(tokens).find(k => k.toUpperCase().includes(query));
      if (matchedKey && tokens[matchedKey]) {
        setTrackerResult(tokens[matchedKey]);
      } else {
        setTrackerError(`Token ID "${query}" not found in system records. Try sample tokens below or check your receipt.`);
      }
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <section id="hero-desk" className="py-8 px-4 bg-gradient-to-b from-slate-100 via-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading Badge */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 pb-4 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-indigo-900 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider">
                Apex Secure Portal
              </span>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-600" />
                SECURE SSL - Gateway Active
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins tracking-tight">
              Digital Application & Appointment Desk
            </h2>
            <p className="text-slate-600 text-sm mt-0.5">
              Instant Online Government Form Filing, Sarkari Jobs Apply, and PVC e-Services Verification
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-900 font-bold flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-amber-900 block">Verified CSC Desk #212515670018</span>
              <span className="text-amber-700">Official VLE Desk Lead: Wasim Ahmad Khanday</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Application Form (Left) & Token Tracker / Fast Quick Launch (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left 7 Columns: Application Form Section */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-base font-poppins">Official Application Form</h3>
              </div>
              <span className="text-xs text-indigo-200 font-mono">Form Ref: CSC-2026-v4</span>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              
              {/* Applicant Name & WhatsApp Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="applicant-name" className="block text-xs font-bold text-slate-700 mb-1">
                    Applicant Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="applicant-name"
                    required
                    placeholder="e.g. Wasim Ahmad"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">Must match Aadhaar records</span>
                </div>

                <div>
                  <label htmlFor="whatsapp-mobile" className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="whatsapp-mobile"
                    required
                    placeholder="e.g. +91 70068 33767"
                    value={whatsappMobile}
                    onChange={(e) => setWhatsappMobile(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono"
                  />
                  <span className="text-[10px] text-emerald-600 font-medium mt-1 block">For instant SMS/WhatsApp Token Receipts</span>
                </div>
              </div>

              {/* Email & Date of Birth */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="applicant-email" className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="applicant-email"
                    placeholder="e.g. applicant@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="applicant-dob" className="block text-xs font-bold text-slate-700 mb-1">
                    Date of Birth (Aadhaar Records)
                  </label>
                  <input
                    type="date"
                    id="applicant-dob"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-mono"
                  />
                </div>
              </div>

              {/* Service Selector Dropdown */}
              <div>
                <label htmlFor="service-selector" className="block text-xs font-bold text-slate-700 mb-1">
                  Select Required E-Service or Exam Form <span className="text-red-500">*</span>
                </label>
                <select
                  id="service-selector"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full text-sm font-semibold border-2 border-indigo-200 bg-indigo-50/50 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-600 outline-none transition-all text-indigo-950"
                >
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title} ({srv.category}) — Govt Fee ₹{srv.govtFee}
                    </option>
                  ))}
                </select>
                
                {/* Active Service Doc Helper */}
                {activeService && activeService.requiredDocs && (
                  <div className="mt-2 text-[11px] text-slate-600 bg-slate-50 p-2 rounded border border-slate-200 flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-800">Required Documents:</strong> {activeService.requiredDocs.join(', ')}
                    </div>
                  </div>
                )}
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Applicant Category (Determines Concession Fee)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCategory('General/OBC')}
                    className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center ${
                      category === 'General/OBC'
                        ? 'bg-indigo-900 text-white border-indigo-900 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    General / OBC / Unreserved
                  </button>

                  <button
                    type="button"
                    onClick={() => setCategory('SC/ST/EWS/PwD')}
                    className={`p-2.5 rounded-lg border text-xs font-bold transition-all text-center ${
                      category === 'SC/ST/EWS/PwD'
                        ? 'bg-indigo-900 text-white border-indigo-900 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    SC / ST / EWS / PwD / Female
                  </button>
                </div>
              </div>

              {/* DYNAMIC FEE CALCULATOR BOX */}
              <div id="dynamic-fee-calculator" className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Transparent Dynamic Fee Calculator
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded font-mono">
                    Node Rate Locked
                  </span>
                </div>

                <div className="space-y-2 text-xs text-slate-300 font-mono">
                  <div className="flex justify-between items-center">
                    <span>Govt Prescribed Fee ({category}):</span>
                    <span className="font-semibold text-slate-100">
                      {effectiveGovtFee === 0 ? <span className="text-emerald-400 font-bold">₹0 (Exempt)</span> : `₹${effectiveGovtFee}`}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span>CSC Node Portal Charge (Fixed):</span>
                    <span className="font-semibold text-slate-100">₹{portalFee}</span>
                  </div>

                  <div className="flex justify-between items-center text-slate-400 text-[11px]">
                    <span>GST (18% on CSC Charge):</span>
                    <span>₹{gstFee}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm font-sans font-bold">
                    <span className="text-amber-300">TOTAL PAYABLE AMOUNT:</span>
                    <span className="text-xl text-emerald-400 font-extrabold font-mono">
                      ₹{totalFee}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submit Application Button */}
              <button
                type="submit"
                id="submit-application-btn"
                className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-600 text-white font-extrabold text-base py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 group active:scale-[0.99]"
              >
                <span>Submit Application & Proceed to Payment</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Encrypted 256-bit SSL transaction verified by CSC e-Governance Ltd.</span>
              </div>

            </form>
          </div>

          {/* Right 5 Columns: Application Tracker Widget & Sample Token Desk */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* APPLICATION TRACKER WIDGET */}
            <div id="application-tracker-widget" className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-amber-400" />
                    <h3 className="font-bold text-base font-poppins">Application Tracker Widget</h3>
                  </div>
                  <span className="text-[10px] bg-amber-400 text-slate-900 font-extrabold px-2 py-0.5 rounded">
                    REAL-TIME
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Enter your assigned Token ID or Application Reference number to check filing status.
                </p>
              </div>

              <div className="p-5">
                <form onSubmit={handleTrackerSearch} className="space-y-3">
                  <div>
                    <label htmlFor="token-tracker-input" className="block text-xs font-bold text-slate-700 mb-1">
                      Enter Token ID
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="token-tracker-input"
                        placeholder="e.g. CSC-9842-SRK"
                        value={searchTokenId}
                        onChange={(e) => setSearchTokenId(e.target.value)}
                        className="flex-1 text-sm font-mono uppercase font-bold border border-slate-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                      />
                      <button
                        type="submit"
                        id="track-token-submit-btn"
                        className="bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>Track</span>
                      </button>
                    </div>
                  </div>
                </form>

                {/* Sample Test Tokens Helper */}
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-500 block mb-1">Try Test Tokens:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(tokens).map((tokKey) => (
                      <button
                        key={tokKey}
                        onClick={() => {
                          setSearchTokenId(tokKey);
                          setTrackerResult(tokens[tokKey]);
                          setTrackerError(null);
                        }}
                        className="text-[11px] font-mono font-bold bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-900 border border-slate-200 px-2 py-1 rounded transition-colors"
                      >
                        {tokKey}
                      </button>
                    ))}
                  </div>
                </div>

                {/* TRACKER SEARCH RESULT DISPLAY */}
                {trackerError && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>{trackerError}</div>
                  </div>
                )}

                {trackerResult && (
                  <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase tracking-wider font-bold">Token ID</span>
                        <div className="flex items-center gap-1">
                          <span className="font-mono font-extrabold text-sm text-indigo-900">{trackerResult.tokenId}</span>
                          <button
                            onClick={() => copyToClipboard(trackerResult.tokenId)}
                            className="text-slate-400 hover:text-indigo-600 p-1"
                            title="Copy Token"
                          >
                            {copiedToken === trackerResult.tokenId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                        trackerResult.status === 'Approved & Dispatched'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : trackerResult.status === 'Processing at Department'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-blue-100 text-blue-800 border-blue-300'
                      }`}>
                        {trackerResult.status}
                      </span>
                    </div>

                    <div className="text-xs space-y-1.5 text-slate-700">
                      <div>
                        <strong className="text-slate-900">Applicant:</strong> {trackerResult.applicantName}
                      </div>
                      <div>
                        <strong className="text-slate-900">Service:</strong> {trackerResult.serviceName}
                      </div>
                      <div>
                        <strong className="text-slate-900">Submitted On:</strong> {trackerResult.submittedAt}
                      </div>
                      <div>
                        <strong className="text-slate-900">Total Fee Paid:</strong> ₹{trackerResult.totalFee}
                      </div>
                      <div>
                        <strong className="text-slate-900">Estimated Delivery:</strong> {trackerResult.estimatedCompletion}
                      </div>
                    </div>

                    {/* VLE Status Note */}
                    {trackerResult.vleNote && (
                      <div className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg text-xs text-indigo-900">
                        <strong className="block text-[10px] text-indigo-700 font-bold uppercase tracking-wider">CSC Node Update:</strong>
                        {trackerResult.vleNote}
                      </div>
                    )}

                    {/* Open Full Receipt Trigger */}
                    <button
                      onClick={() => onOpenReceipt(trackerResult)}
                      className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 mt-2"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>View Official Digital Receipt & QR</span>
                    </button>
                  </div>
                )}

              </div>
            </div>

            {/* QUICK CSC DESK STATS & GUARANTEE */}
            <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-950 text-white rounded-2xl p-5 shadow-lg border border-indigo-800">
              <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                CSC DOST Operating Guarantee
              </h4>
              <ul className="text-xs text-blue-100 space-y-2.5">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1 shrink-0"></span>
                  <span><strong>Instant Token Generation:</strong> Every submission receives a verified digital receipt.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1 shrink-0"></span>
                  <span><strong>WhatsApp Confirmation:</strong> Live tracking link dispatched directly to your mobile.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1 shrink-0"></span>
                  <span><strong>Zero Hidden Charges:</strong> All government and portal rates explicitly broken down.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
