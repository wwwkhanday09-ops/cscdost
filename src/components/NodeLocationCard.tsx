import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Navigation, 
  ExternalLink, 
  Building, 
  Award, 
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export const NodeLocationCard: React.FC = () => {
  const mapAddress = "Main Market, District CSC Hub, Jammu & Kashmir - 192301";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;

  return (
    <section id="node-location" className="py-10 px-4 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="bg-amber-400 text-slate-900 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block shadow-sm">
            VERIFIED PHYSICAL CSC STATION
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins tracking-tight">
            Common Service Centre Node Information
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Visit our physical digital kiosk for biometric Aadhaar updates, e-KYC, and physical document attestation.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left 6 Columns: CSC Node Details Card */}
          <div className="lg:col-span-6 bg-white rounded-2xl shadow-md border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-900 text-amber-400 flex items-center justify-center font-extrabold text-lg shadow-sm">
                    CSC
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg font-poppins">Verified CSC Node Station</h3>
                    <p className="text-xs text-slate-500 font-mono">Node ID: <strong className="text-indigo-900">212515670018</strong></p>
                  </div>
                </div>

                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                  <span>ONLINE & ACTIVE</span>
                </span>
              </div>

              {/* Station Details */}
              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Authorized Village Level Entrepreneur (VLE):</strong>
                    <span className="text-slate-700 font-medium">Wasim Ahmad Khanday (Certified VLE ID: 212515670018)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Station Physical Address:</strong>
                    <span className="text-slate-700">CSC DOST Kiosk, Main Market, Near Bus Stand, District CSC Hub, Jammu & Kashmir - 192301</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Desk Operating Hours:</strong>
                    <span className="text-slate-700">Monday to Saturday: <strong>09:00 AM – 08:30 PM</strong> (Sunday Reserved)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Direct Citizen Helpdesk Hotline:</strong>
                    <a href="tel:+917006833767" className="text-indigo-900 font-mono font-bold hover:underline">
                      +91 70068 33767
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Official Email Support:</strong>
                    <a href="mailto:khanday09@gmail.com" className="text-indigo-900 font-mono hover:underline">
                      khanday09@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-4 h-4" /> Ministry of Electronics & IT Partner
              </span>
              <span className="font-mono">VLE Rev-2026.1</span>
            </div>

          </div>

          {/* Right 6 Columns: Interactive "Open in Google Maps" Card */}
          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 text-white flex flex-col justify-between relative overflow-hidden">
            
            {/* Map Visual Background Graphics */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base text-white font-poppins">Live Navigation & Maps Location</h3>
                </div>
                <span className="text-[10px] bg-indigo-800 text-indigo-200 border border-indigo-700 px-2 py-0.5 rounded font-mono">
                  GPS Active
                </span>
              </div>

              {/* Styled Mock Google Map Card Box */}
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-5 mb-4 relative backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold shadow-md shrink-0">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">CSC DOST VLE Hub #212515670018</h4>
                    <p className="text-xs text-slate-300">District CSC Hub, J&K</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Located near Bus Stand main market. Biometric e-KYC scanner and instant card printing machinery ready on premise.
                </p>

                <div className="flex items-center gap-2 text-[11px] text-amber-300 font-semibold bg-amber-950/60 p-2 rounded border border-amber-800/60">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Verified Google Business Listing • 4.9 ★★★★★ (1,240+ Reviews)</span>
                </div>
              </div>
            </div>

            {/* Direct Google Maps Navigation Button */}
            <div className="relative z-10 mt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="open-google-maps-btn"
                className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-slate-950 font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg hover:brightness-105 transition-all flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 fill-current text-slate-900" />
                <span>Open in Google Maps for Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
