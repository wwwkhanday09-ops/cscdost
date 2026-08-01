import React from 'react';
import { X, Printer, CheckCircle2, QrCode, Download, ShieldCheck, Share2 } from 'lucide-react';
import { ApplicationToken } from '../types';

interface ReceiptModalProps {
  token: ApplicationToken | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ token, onClose }) => {
  if (!token) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-950 text-white p-4 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base font-poppins">Official CSC e-Receipt</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Printable Content */}
        <div id="printable-receipt" className="p-6 text-slate-800 space-y-4">
          
          {/* CSC Header Logo & Stamp */}
          <div className="text-center pb-4 border-b border-slate-200">
            <div className="inline-block bg-indigo-900 text-amber-400 font-extrabold text-sm px-3 py-1 rounded mb-1">
              CSC DOST • VLE NODE #212515670018
            </div>
            <h2 className="font-bold text-lg text-slate-900">COMMON SERVICES CENTRE PORTAL</h2>
            <p className="text-xs text-slate-500 font-serif italic">Ministry of Electronics & IT, Govt of India Authorized Desk</p>
          </div>

          {/* Token ID Banner */}
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl p-3 text-center">
            <span className="text-[10px] text-emerald-800 uppercase font-extrabold tracking-widest block">Allocated Application Token ID</span>
            <div className="text-xl font-mono font-extrabold text-emerald-900 tracking-wider my-0.5">
              {token.tokenId}
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">Status: {token.status}</span>
          </div>

          {/* Receipt Details Table */}
          <div className="text-xs space-y-2 border border-slate-200 rounded-xl p-4 bg-slate-50 font-sans">
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Applicant Name:</span>
              <strong className="text-slate-900 font-bold">{token.applicantName}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">WhatsApp Mobile:</span>
              <strong className="text-slate-900 font-mono">{token.whatsappMobile}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Service Category:</span>
              <strong className="text-slate-900">{token.category}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">E-Service Applied:</span>
              <strong className="text-indigo-900 text-right max-w-[220px]">{token.serviceName}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Submission Date & Time:</span>
              <span className="text-slate-800 font-mono">{token.submittedAt}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Estimated Turnaround:</span>
              <span className="text-emerald-700 font-semibold">{token.estimatedCompletion}</span>
            </div>
          </div>

          {/* Fee Itemization */}
          <div className="bg-slate-900 text-white rounded-xl p-3 text-xs space-y-1 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Government Prescribed Fee:</span>
              <span>₹{token.govtFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CSC Processing Charge:</span>
              <span>₹{token.portalFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">GST (18%):</span>
              <span>₹{token.gstFee}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-700 text-sm font-sans font-bold">
              <span className="text-amber-300">Total Paid Amount:</span>
              <span className="text-emerald-400 text-base font-mono font-extrabold">₹{token.totalFee}</span>
            </div>
          </div>

          {/* QR Code & VLE Attestation */}
          <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl bg-white">
            <div className="flex items-center gap-3">
              {/* Simulated QR Code Graphic */}
              <div className="w-16 h-16 bg-slate-900 text-white p-1 rounded flex items-center justify-center shrink-0">
                <QrCode className="w-14 h-14" />
              </div>
              <div className="text-[10px] text-slate-600">
                <strong className="block text-slate-900 font-bold">Digital India Security Seal</strong>
                <span>Scan QR code at any CSC kiosk to verify authenticity.</span>
                <span className="block font-mono text-[9px] text-slate-400 mt-1">Authorized VLE: Wasim Ahmad Khanday</span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-end gap-2 print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            id="print-receipt-btn"
            className="px-5 py-2 bg-indigo-900 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt / Save PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
