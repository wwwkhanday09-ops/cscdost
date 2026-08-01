import React, { useState } from 'react';
import { 
  Briefcase, 
  FileCheck2, 
  Award, 
  Key, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  ArrowRight, 
  Sparkles,
  Search,
  ExternalLink,
  Calendar
} from 'lucide-react';
import { BulletinItem, BulletinCategory } from '../types';

interface SarkariBulletinBoardProps {
  bulletins: BulletinItem[];
  onApplyForJob: (jobTitle: string) => void;
}

export const SarkariBulletinBoard: React.FC<SarkariBulletinBoardProps> = ({
  bulletins,
  onApplyForJob,
}) => {
  const [activeCategory, setActiveCategory] = useState<BulletinCategory>('Latest Jobs');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: { name: BulletinCategory; icon: React.ReactNode; count: number }[] = [
    { name: 'Latest Jobs', icon: <Briefcase className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Latest Jobs').length },
    { name: 'Admit Cards', icon: <FileCheck2 className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Admit Cards').length },
    { name: 'Results', icon: <Award className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Results').length },
    { name: 'Answer Keys', icon: <Key className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Answer Keys').length },
    { name: 'Syllabus', icon: <BookOpen className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Syllabus').length },
    { name: 'Admissions', icon: <GraduationCap className="w-4 h-4" />, count: bulletins.filter(b => b.category === 'Admissions').length },
  ];

  // Filter items by active category and search filter
  const filteredItems = bulletins.filter((item) => {
    const matchesCat = item.category === activeCategory;
    const matchesSearch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.organization.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="sarkari-bulletins" className="py-10 px-4 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                🔴 SARKARI BULLETIN BOARD
              </span>
              <span className="text-slate-500 text-xs font-semibold">Updated Hourly</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-poppins tracking-tight">
              Sarkari Exam, Recruitment & Results Desk
            </h2>
            <p className="text-slate-600 text-sm mt-0.5">
              Verified Government Exam Notifications, Admit Cards & Results for Digital India Aspirants
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search exams, recruitment..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg pl-9 pr-3 py-2 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        {/* Tabbed Interface */}
        <div id="bulletin-board-tabs" className="flex items-center gap-1 overflow-x-auto pb-3 mb-6 border-b border-slate-200 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.name}
              id={`tab-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                activeCategory === cat.name
                  ? 'bg-indigo-900 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeCategory === cat.name ? 'bg-amber-400 text-slate-900' : 'bg-slate-100 text-slate-600'
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Bulletin List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 p-6">
              <p className="text-slate-500 text-sm font-semibold">No active notifications found under "{activeCategory}".</p>
              <button
                onClick={() => setSearchTerm('')}
                className="mt-2 text-indigo-700 font-bold text-xs underline"
              >
                Clear Search Filter
              </button>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Decorative Accent Top Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  item.isNew ? 'bg-gradient-to-r from-red-500 to-amber-500' : 'bg-indigo-900'
                }`}></div>

                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      {item.organization}
                    </span>

                    {item.isNew && (
                      <span className="bg-red-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded shadow-sm animate-pulse flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" /> NEW
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-indigo-900 transition-colors mb-3">
                    {item.title}
                  </h3>

                  {/* Key Metadata Table */}
                  <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4 font-sans">
                    {item.totalPosts && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Total Posts:</span>
                        <strong className="text-slate-900 font-mono">{item.totalPosts}</strong>
                      </div>
                    )}
                    {item.qualification && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Eligibility:</span>
                        <strong className="text-slate-900">{item.qualification}</strong>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-slate-500">Fee Details:</span>
                      <strong className="text-emerald-700 font-medium">{item.feeInfo}</strong>
                    </div>
                    {item.lastDate !== 'N/A' && (
                      <div className="flex justify-between pt-1 border-t border-slate-200 text-red-600 font-semibold">
                        <span className="flex items-center gap-1 text-[11px]">
                          <Clock className="w-3 h-3" /> Last Date:
                        </span>
                        <span className="font-mono">{item.lastDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Direct Apply Trigger Button */}
                <button
                  id={`apply-btn-${item.id}`}
                  onClick={() => onApplyForJob(item.title)}
                  className="w-full bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2 group-hover:shadow"
                >
                  <span>Apply via CSC Desk</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
