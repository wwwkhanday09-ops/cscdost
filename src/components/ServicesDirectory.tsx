import React, { useState } from 'react';
import { 
  CreditCard, 
  Edit3, 
  Fingerprint, 
  ShieldCheck, 
  Vote, 
  Wheat, 
  HardHat, 
  FileCheck, 
  Award, 
  Globe, 
  Car, 
  Camera, 
  FileText, 
  Layers, 
  GraduationCap, 
  DownloadCloud, 
  Building2, 
  Briefcase, 
  Utensils,
  Search,
  Check,
  ArrowUpRight,
  Info
} from 'lucide-react';
import { ServiceItem, ServiceCategory } from '../types';

interface ServicesDirectoryProps {
  services: ServiceItem[];
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export const ServicesDirectory: React.FC<ServicesDirectoryProps> = ({
  services,
  selectedServiceId,
  onSelectService,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All Categories');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: ServiceCategory[] = [
    'All Categories',
    'CSC Government Services',
    'Digital & Cyber Services',
    'Education & Admissions',
    'Business Registrations'
  ];

  // Icon Resolver
  const renderServiceIcon = (name: string) => {
    switch (name) {
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-indigo-700" />;
      case 'Edit3': return <Edit3 className="w-5 h-5 text-indigo-700" />;
      case 'Fingerprint': return <Fingerprint className="w-5 h-5 text-blue-700" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-700" />;
      case 'Vote': return <Vote className="w-5 h-5 text-amber-700" />;
      case 'Wheat': return <Wheat className="w-5 h-5 text-amber-800" />;
      case 'HardHat': return <HardHat className="w-5 h-5 text-slate-800" />;
      case 'FileCheck': return <FileCheck className="w-5 h-5 text-teal-700" />;
      case 'Award': return <Award className="w-5 h-5 text-purple-700" />;
      case 'Globe': return <Globe className="w-5 h-5 text-sky-700" />;
      case 'Car': return <Car className="w-5 h-5 text-indigo-700" />;
      case 'Camera': return <Camera className="w-5 h-5 text-pink-700" />;
      case 'FileText': return <FileText className="w-5 h-5 text-slate-700" />;
      case 'Layers': return <Layers className="w-5 h-5 text-indigo-700" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-blue-700" />;
      case 'DownloadCloud': return <DownloadCloud className="w-5 h-5 text-teal-700" />;
      case 'Building2': return <Building2 className="w-5 h-5 text-slate-800" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-indigo-800" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-orange-700" />;
      default: return <FileText className="w-5 h-5 text-indigo-700" />;
    }
  };

  // Filter Services
  const filteredServices = services.filter((srv) => {
    const matchCat = activeCategory === 'All Categories' || srv.category === activeCategory;
    const matchSearch = searchTerm === '' || 
      srv.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      srv.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="eservices-directory" className="py-10 px-4 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider">
                CSC E-SERVICES DIRECTORY
              </span>
              <span className="text-slate-500 text-xs font-semibold">100% Verified Govt Rates</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins tracking-tight">
              Comprehensive E-Services Catalogue
            </h2>
            <p className="text-slate-600 text-sm mt-0.5">
              Transparent Pricing, Fast Turnaround Time & Direct Online Application Booking
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search services (e.g. PAN, Aadhaar, Domicile)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div id="eservices-category-tabs" className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`cat-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-slate-900 text-amber-300 shadow-md ring-2 ring-slate-800'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const isSelected = selectedServiceId === service.id;

            return (
              <div
                key={service.id}
                className={`bg-white rounded-2xl border transition-all p-5 flex flex-col justify-between group relative ${
                  isSelected
                    ? 'border-indigo-600 shadow-lg ring-2 ring-indigo-500/20 bg-indigo-50/20'
                    : 'border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Header & Badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {renderServiceIcon(service.iconName)}
                    </div>

                    {service.popular && (
                      <span className="bg-amber-100 text-amber-800 border border-amber-300 font-bold text-[10px] px-2 py-0.5 rounded-full">
                        POPULAR
                      </span>
                    )}
                  </div>

                  {/* Title & Category */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    {service.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-indigo-900 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                {/* Pricing & Turnaround Breakdown */}
                <div>
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1.5 mb-4">
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Government Fee:</span>
                      <strong className="text-slate-900 font-mono">
                        {service.govtFee === 0 ? '₹0 (Free)' : `₹${service.govtFee}`}
                      </strong>
                    </div>

                    <div className="flex justify-between items-center text-slate-600">
                      <span>CSC Service Charge:</span>
                      <strong className="text-slate-900 font-mono">₹{service.portalFee}</strong>
                    </div>

                    <div className="flex justify-between items-center pt-1.5 border-t border-slate-200 text-indigo-900 font-bold">
                      <span>Turnaround Time:</span>
                      <span className="text-emerald-700">{service.turnaround}</span>
                    </div>
                  </div>

                  {/* Select Service Button */}
                  <button
                    id={`select-service-${service.id}`}
                    onClick={() => onSelectService(service.id)}
                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-900 hover:bg-indigo-900 text-white shadow-sm'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Selected in Desk Form</span>
                      </>
                    ) : (
                      <>
                        <span>Select Service & Apply</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
