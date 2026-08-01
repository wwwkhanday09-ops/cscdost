import React, { useState } from 'react';
import { X, Lock, ShieldCheck, UserCheck, Key, RefreshCw, CheckCircle2 } from 'lucide-react';
import { ApplicationToken } from '../types';

interface StaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: Record<string, ApplicationToken>;
  onUpdateTokenStatus: (tokenId: string, status: ApplicationToken['status'], note?: string) => void;
}

export const StaffModal: React.FC<StaffModalProps> = ({
  isOpen,
  onClose,
  tokens,
  onUpdateTokenStatus,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [vleId, setVleId] = useState('212515670018');
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (vleId.trim() === '212515670018' || passcode === 'csc123') {
      setIsAuthenticated(true);
    } else {
      setLoginError('Invalid VLE credentials. Use Node ID 212515670018 or passcode "csc123".');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base font-poppins">CSC Staff & VLE Operator Desk</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* VLE LOGIN FORM */
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-900 rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-lg">VLE Operator Authentication</h4>
              <p className="text-xs text-slate-500">Restricted to Village Level Entrepreneur ID: 212515670018</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 max-w-sm mx-auto">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">VLE Station ID</label>
                <input
                  type="text"
                  value={vleId}
                  onChange={(e) => setVleId(e.target.value)}
                  className="w-full text-sm font-mono font-bold border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Security Passcode</label>
                <input
                  type="password"
                  placeholder="Enter Passcode (Demo: csc123)"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              {loginError && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-xs py-3 rounded-lg shadow transition-colors"
              >
                Login to VLE Staff Management Desk
              </button>
            </form>
          </div>
        ) : (
          /* VLE DASHBOARD DISPATCH LOGS */
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">AUTHENTICATED VLE SESSION</span>
                <h4 className="font-bold text-base text-slate-900">Operator Lead: Wasim Ahmad Khanday</h4>
              </div>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="text-xs font-bold text-red-600 hover:underline"
              >
                Logout
              </button>
            </div>

            <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Token Application Queue ({Object.keys(tokens).length})</h5>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {(Object.values(tokens) as ApplicationToken[]).map((token: ApplicationToken) => (
                <div key={token.tokenId} className="p-3 border border-slate-200 rounded-xl bg-slate-50 text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono font-bold text-indigo-900">{token.tokenId}</span>
                    <span className="font-semibold text-slate-700">{token.applicantName} ({token.whatsappMobile})</span>
                  </div>

                  <div className="text-slate-600">
                    <strong>Service:</strong> {token.serviceName}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 gap-2">
                    <span className="text-[11px] font-bold text-slate-500">Update Status:</span>
                    <select
                      value={token.status}
                      onChange={(e) => onUpdateTokenStatus(token.tokenId, e.target.value as ApplicationToken['status'])}
                      className="text-xs font-bold border border-slate-300 rounded px-2 py-1 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="Received">Received</option>
                      <option value="Node Verified">Node Verified</option>
                      <option value="Processing at Department">Processing at Department</option>
                      <option value="Approved & Dispatched">Approved & Dispatched</option>
                      <option value="Action Required">Action Required</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
