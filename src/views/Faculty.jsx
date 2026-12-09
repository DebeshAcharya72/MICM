'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  ChevronRight,
  ShieldCheck,
  Award,
  BookOpen,
  FileText,
  Trophy,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { facultyData } from '../data/facultyData';
import { api } from '../services/api';
import FacultyCard from '../components/FacultyCard';

const RESEARCH_PUBLICATIONS = [
  {
    id: 1,
    type: 'Journal Paper',
    title: 'Digital Transformation of PACS in Eastern India: Operational Challenges & ERP Adoption Pathways',
    authors: 'Dr. P. Kannaiah & Dr. Pranaba Nanda Das',
    publication: 'Cooperative Perspective — National Journal of Cooperative Management, Vol. 59(2)',
    year: '2025',
    issn: 'ISSN: 0302-7767',
  },
  {
    id: 2,
    type: 'Book / Monograph',
    title: 'Cooperative Banking & Financial Inclusion: Structural Reforms and NABARD Refinance Models',
    authors: 'Dr. Dilip Kumar Mahapatra',
    publication: 'NCCT Academic Publishing Series, New Delhi',
    year: '2024',
    issn: 'ISBN: 978-81-948210-4-5',
  },
  {
    id: 3,
    type: 'Research Paper',
    title: 'Empowering Rural Women Through Dairy Cooperatives and Self-Help Group Federations in Odisha',
    authors: 'Dr. Sanjib Kumar Hota & Ms. Priyadarshini Dash',
    publication: 'Indian Cooperative Review, Vol. 62(1)',
    year: '2025',
    issn: 'ISSN: 0019-4581',
  },
  {
    id: 4,
    type: 'Case Study',
    title: 'Swayam Sakhi Farmer Producer Organization: A Cooperative Turnaround & Value-Chain Case Study',
    authors: 'MICM Faculty Research Cell (CGS Project)',
    publication: 'Centre for Governance Studies & Ministry of Cooperation Compendium',
    year: '2025',
    issn: 'Institutional Monograph',
  },
  {
    id: 5,
    type: 'Research Paper',
    title: 'Cost Accounting, NPA Recovery Dynamics & Credit Risk Scoring in District Central Cooperative Banks',
    authors: 'Dr. P.K. Upadhyaya & Dr. Dilip Kumar Mahapatra',
    publication: 'Journal of Rural Banking & Cooperative Finance, Vol. 18(4)',
    year: '2024',
    issn: 'ISSN: 2278-912X',
  },
  {
    id: 6,
    type: 'Policy Brief',
    title: 'Multi-State Cooperative Societies Amendment Act & Governance Accountability Frameworks',
    authors: 'Dr. Pranaba Nanda Das',
    publication: 'MICM Occasional Policy Paper Series, Bhubaneswar',
    year: '2026',
    issn: 'MICM-OPP-2026-03',
  },
];

const ACHIEVEMENTS = [
  {
    id: 1,
    badge: 'Institutional Excellence',
    title: 'ISO 9001:2015 Quality Management Certification',
    recipient: 'Madhusudan Institute of Co-operative Management (MICM)',
    awardedBy: 'STQC, Ministry of Electronics & IT, Government of India',
    year: '2025-26',
    description:
      'Recognized for maintaining standardized academic governance, transparent student services, and high-impact cooperative training delivery.',
  },
  {
    id: 2,
    badge: 'National Mission Milestone',
    title: '100% Target Achievement in PACS Computerization ERP Training',
    recipient: 'MICM Cooperative Training & IT Faculty Team',
    awardedBy: 'National Council for Cooperative Training (NCCT), New Delhi',
    year: '2025',
    description:
      'Successfully trained over 350+ Primary Agricultural Credit Society secretaries and data operators across Odisha in the 74-node campus ERP lab.',
  },
  {
    id: 3,
    badge: 'Academic Leadership Award',
    title: 'Best Cooperative Management Faculty Research Paper Award',
    recipient: 'Dr. P. Kannaiah & Faculty Research Wing',
    awardedBy: 'National Cooperative Conclave & CICTAB Symposium',
    year: '2025',
    description:
      'Honored for empirical field research on strengthening primary agricultural societies into multi-service rural economic hubs.',
  },
  {
    id: 4,
    badge: 'Defense Rehabilitation Recognition',
    title: 'Empanelled Nodal Institute of Excellence for DGR Resettlement Programmes',
    recipient: 'MICM Executive & DGR Training Cell',
    awardedBy: 'Directorate General Resettlement (DGR), Ministry of Defence',
    year: '2024-26',
    description:
      'Commended for sustained placement and entrepreneurship outcomes for retiring Indian Armed Forces personnel.',
  },
  {
    id: 5,
    badge: 'University Academic Merit',
    title: 'Consistent 95%+ Pass Rate & University Rank Holders in BPUT MBA',
    recipient: 'Department of Business Administration & Faculty Mentors',
    awardedBy: 'Biju Patnaik University of Technology (BPUT), Rourkela',
    year: '2024-25',
    description:
      'Continuous academic mentorship resulting in top university merit ranks and strong corporate & cooperative sector campus placements.',
  },
];

export default function Faculty() {
  const [facultyList, setFacultyList] = useState(facultyData);
  const [activeTab, setActiveTab] = useState('directory');

  useEffect(() => {
    const loadFaculty = async () => {
      try {
        const remote = await api.getFaculty();
        if (remote && Array.isArray(remote) && remote.length > 0) {
          setFacultyList(remote);
        }
      } catch (err) {
        console.warn('Could not load remote faculty list:', err);
      }
    };
    loadFaculty();
  }, []);

  const tabs = [
    {
      id: 'directory',
      label: 'Faculty Directory',
      icon: Users,
      count: facultyList.length,
    },
    {
      id: 'research',
      label: 'Research & Publications',
      icon: BookOpen,
      count: RESEARCH_PUBLICATIONS.length,
    },
    {
      id: 'achievements',
      label: 'Achievements',
      icon: Trophy,
      count: ACHIEVEMENTS.length,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative py-20 sm:py-24 bg-brand-navy overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/80"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <nav className="flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-slate-300 mb-4">
            <Link href="/" className="hover:text-brand-yellow transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-yellow">Faculty &amp; Research</span>
          </nav>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our Faculty Members
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            The distinguished academic leadership, published researchers, and teaching fraternity at Madhusudan Institute of Co-operative Management, Bhubaneswar.
          </p>

          <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <Users className="w-4 h-4 text-brand-yellow" />
              Institutional Faculty Directory
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              <ShieldCheck className="w-4 h-4 text-brand-yellow" />
              NCCT &amp; BPUT Academic Norms
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================
          SUB-TABS BAR
      ======================================================== */}
      <div className="bg-slate-50 border-b border-slate-200 sticky top-[41px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#0B1B3D] text-[#FFC107] shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-[#0288D1]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                    isActive
                      ? 'bg-[#FFC107] text-[#0B1B3D]'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================
          TAB 1: FACULTY DIRECTORY
      ======================================================== */}
      {activeTab === 'directory' && (
        <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-navy bg-brand-yellow/20 px-3.5 py-1 rounded-full">
              Academic Mentorship
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-slate mt-3">
              Academic &amp; Administrative Staff
            </h2>
            <p className="text-sm sm:text-base text-brand-body mt-3 leading-relaxed">
              Committed to fostering analytical depth, managerial responsibility, and cooperative governance across all academic endeavors. Click any profile card to view detailed credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyList.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>

          <div className="mt-16 p-6 rounded-2xl bg-brand-light border border-slate-200 text-center max-w-3xl mx-auto">
            <p className="text-xs text-brand-body leading-relaxed">
              Faculty positions and departmental responsibilities at MICM are established in conformity with the guidelines of the{' '}
              <strong>National Council for Cooperative Training (NCCT)</strong>, Ministry of Co-operation, Government of India, and{' '}
              <strong>Biju Patnaik University of Technology (BPUT)</strong>.
            </p>
          </div>
        </section>
      )}

      {/* ========================================================
          TAB 2: RESEARCH & PUBLICATIONS
      ======================================================== */}
      {activeTab === 'research' && (
        <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0288D1] bg-sky-100 px-3.5 py-1 rounded-full">
              Scholarly Contributions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-slate mt-3">
              Research Papers, Books &amp; Case Studies
            </h2>
            <p className="text-sm sm:text-base text-brand-body mt-3 leading-relaxed">
              Peer-reviewed journal articles, monographs, and cooperative sector case studies authored by MICM Bhubaneswar faculty members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_PUBLICATIONS.map((pub) => (
              <div
                key={pub.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-50 text-[#0288D1] border border-sky-100">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{pub.type}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      <span>{pub.year}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#0B1B3D] leading-snug">
                    {pub.title}
                  </h3>

                  <p className="mt-2.5 text-xs font-bold text-slate-700">
                    Author(s): <span className="text-[#0288D1]">{pub.authors}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {pub.publication}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>{pub.issn}</span>
                  <span className="text-emerald-700 font-sans font-bold">
                    Peer Reviewed / Institutional
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================
          TAB 3: ACHIEVEMENTS
      ======================================================== */}
      {activeTab === 'achievements' && (
        <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
              Honours &amp; Milestones
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-slate mt-3">
              Faculty &amp; Institutional Achievements
            </h2>
            <p className="text-sm sm:text-base text-brand-body mt-3 leading-relaxed">
              National awards, quality certifications, and academic distinctions conferred upon MICM faculty and training divisions.
            </p>
          </div>

          <div className="space-y-5 max-w-4xl mx-auto">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-amber-300 hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#0B1B3D] bg-amber-100 px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>{ach.badge}</span>
                    </span>
                    <span className="text-xs font-bold text-slate-500">
                      {ach.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#0B1B3D]">
                    {ach.title}
                  </h3>
                  <p className="text-xs font-bold text-[#0288D1] mt-1">
                    Recipient: {ach.recipient} &bull; Conferred by {ach.awardedBy}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
