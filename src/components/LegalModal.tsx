import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  policyType: 'Privacy Policy' | 'Terms of Use' | 'Hyperlink Policy' | 'Copyright Policy' | 'Disclaimer' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-indigo-950 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base font-poppins">{policyType}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-indigo-900 text-indigo-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-xs text-slate-700 leading-relaxed space-y-3 font-sans max-h-96 overflow-y-auto">
          <div className="p-2.5 bg-slate-100 rounded-lg border border-slate-200 font-mono text-[11px]">
            Official CSC DOST Governance Document • Node ID: 212515670018
          </div>

          {policyType === 'Privacy Policy' && (
            <>
              <p>
                CSC DOST Common Services Centre Portal strictly adheres to the Digital Personal Data Protection Act (DPDP) standards. All applicant details submitted via the Digital Application & Appointment Desk (Name, WhatsApp Mobile, Email, Aadhaar records) are processed exclusively for government e-filing.
              </p>
              <p>
                No user data is rented or sold to external marketing agencies. Data transmission uses 256-bit SSL encryption.
              </p>
            </>
          )}

          {policyType === 'Terms of Use' && (
            <>
              <p>
                By accessing the CSC DOST portal, users agree that government application fees are fixed as prescribed by respective departments (SSC, NSDL, UPSC, State Revenue), while CSC service charges cover digital desk processing, typing, document formatting, and SMS/WhatsApp notifications.
              </p>
              <p>
                Verification of documents is conducted by certified VLE Wasim Ahmad Khanday prior to final department submission.
              </p>
            </>
          )}

          {policyType === 'Hyperlink Policy' && (
            <>
              <p>
                Links to external government portals (e.g., ssc.gov.in, uidai.gov.in, pmkisan.gov.in) are provided for direct verification and user convenience. CSC DOST is an authorized Village Level Entrepreneur (VLE) facilitation node.
              </p>
            </>
          )}

          {policyType === 'Copyright Policy' && (
            <>
              <p>
                © 2026 Verified Common Service Centre ID :- 212515670018. All Rights Reserved. Author: Wasim Ahmad Khanday.
              </p>
              <p>
                Digital India and CSC e-Governance insignia are registered trademarks utilized under official VLE partner framework.
              </p>
            </>
          )}

          {policyType === 'Disclaimer' && (
            <>
              <p>
                CSC DOST operates as a physical and digital Common Service Kiosk under VLE ID 212515670018. Final approvals for government certificates, PAN cards, or job selections rest with the respective government issuing authorities.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-900 text-white rounded-lg font-bold text-xs hover:bg-indigo-800 transition-colors"
          >
            Acknowledge & Close
          </button>
        </div>

      </div>
    </div>
  );
};
