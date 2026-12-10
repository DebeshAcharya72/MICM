"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Users,
  BookOpen,
  Award,
  CheckCircle2,
  ArrowRight,
  Calendar,
  ShieldCheck,
  Laptop,
  Sprout,
  Fish,
  Milk,
  Landmark,
  Clock,
  Building2,
  Compass,
  PhoneCall,
  Download, // <-- Added for DGR PDFs
} from "lucide-react";

const TRAINING_PROGRAMS = {
  cooperative: {
    slug: "cooperative",
    badge: "NCCT & Ministry of Cooperation Mandate",
    title: "Cooperative Training & Capacity Building",
    subtitle:
      "Comprehensive management, digital PACS ERP, and governance programmes empowering grassroots cooperative societies and state federations under the vision of Sahakar Se Samriddhi.",
    heroImage:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=80",
    duration: "2 to 5 Days (Modular & Residential)",
    mode: "On-Campus & Field Immersion",
    certification: "NCCT Authorized Certificate",
    overviewTitle: "Strengthening Cooperative Governance & Digital Readiness",
    overviewParagraphs: [
      "As a National Institute under the National Council for Cooperative Training (NCCT), Ministry of Cooperation, Government of India, MICM Bhubaneswar delivers targeted capacity-building interventions across Odisha and Eastern India.",
      "Our cooperative training modules bridge operational gaps in primary credit societies, cooperative banks, and apex federations—covering national PACS computerization ERP workflows, statutory audit standards, member equity governance, and multi-service business diversification.",
    ],
    keyModules: [
      "National PACS Computerization & ERP Operations",
      "Cooperative Societies Act, Bye-Laws & Statutory Audit",
      "Credit Appraisal, NPA Recovery & NABARD Refinance Norms",
      "Strategic Governance for Elected Boards of Directors (BoDs)",
      "Agri-Value Chain, Warehousing & FPO Integration",
      "Bookkeeping, Bank Reconciliation & Financial Transparency",
    ],
    targetAudience: [
      {
        title: "PACS & LAMPS Functionaries",
        desc: "Secretaries, accountants, and data operators managing primary credit and tribal multi-purpose societies.",
      },
      {
        title: "Cooperative Bank Officials",
        desc: "Branch managers, loan officers, and supervisors across StCB and District Central Cooperative Banks (DCCBs).",
      },
      {
        title: "Departmental Officers & Auditors",
        desc: "Assistant Registrars (ARCS), cooperative inspectors, and statutory auditors from the Directorate of Cooperation.",
      },
      {
        title: "Elected Board of Directors",
        desc: "Presidents, vice-presidents, and board members guiding cooperative policy and member welfare.",
      },
    ],
  },
  dairy: {
    slug: "dairy",
    badge: "Allied Cooperative Sector Mission",
    title: "Dairy Training & Cooperative Management",
    subtitle:
      "Specialized training for dairy cooperative societies, milk unions, and chilling plant managers focusing on clean milk production, cold chain logistics, and value-added dairy enterprise.",
    heroImage:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=80",
    duration: "3 to 5 Days (Classroom + Plant Visit)",
    mode: "Interactive Workshops & Field Visits",
    certification: "MICM / NCCT Certificate",
    overviewTitle:
      "Advancing White Revolution & Dairy Cooperative Value Chains",
    overviewParagraphs: [
      "Dairy cooperatives form the backbone of rural supplementary income across Odisha and Eastern India. MICM's Dairy Training wing equips milk union personnel and primary Dairy Cooperative Society (DCS) leaders with modern procurement, testing, and financial management skills.",
      "Participants gain hands-on insights into AMCU (Automatic Milk Collection Unit) transparency, cold-chain quality assurance, cattle feed economics, veterinary outreach coordination, and branding strategies in collaboration with apex federations such as OMFED.",
    ],
    keyModules: [
      "Clean Milk Production & Quality Testing Standards (FAT/SNF)",
      "Governance & Bookkeeping for Village Dairy Cooperative Societies",
      "Cold Chain Logistics, Chilling Centres & Bulk Milk Coolers",
      "Women Dairy Cooperative Leadership & SHG Integration",
      "Value-Added Dairy Processing, Packaging & Retail Marketing",
      "Fodder Management, Herd Health & Credit Linkages",
    ],
    targetAudience: [
      {
        title: "DCS Secretaries & Milk Testers",
        desc: "Village-level dairy society secretaries and collection centre operators managing daily procurement and member payouts.",
      },
      {
        title: "Milk Union Executives (OMFED / District Unions)",
        desc: "Procurement supervisors, extension officers, and plant managers overseeing route optimization and quality.",
      },
      {
        title: "Women Dairy Farmers & SHG Leaders",
        desc: "Rural women entrepreneurs leading all-women dairy cooperatives and community livestock enterprises.",
      },
      {
        title: "Animal Husbandry & Extension Cadres",
        desc: "Field officers facilitating KCC animal husbandry credit, insurance, and breed improvement schemes.",
      },
    ],
  },
  fishery: {
    slug: "fishery",
    badge: "Blue Economy & FFPO Development",
    title: "Fishery Training & Aquaculture Cooperatives",
    subtitle:
      "Empowering fishermen cooperative societies and Fish Farmer Producer Organizations (FFPOs) in scientific aquaculture, post-harvest handling, cold-chain marketing, and PMMSY schemes.",
    heroImage:
      "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=1800&q=80",
    duration: "3 to 5 Days (Theory + Reservoir/Cluster Visit)",
    mode: "Applied Management & Field Exposure",
    certification: "MICM / NCCT Certificate",
    overviewTitle: "Transforming Inland & Marine Fishery Cooperatives",
    overviewParagraphs: [
      "With Odisha's vast coastline, brackish water lagoons, and inland reservoirs, fishery cooperatives hold immense potential for sustainable livelihoods. MICM conducts focused capacity building for Fishermen Cooperative Societies (PFCS) and newly formed FFPOs.",
      "Training covers organizational governance, access to Pradhan Mantri Matsya Sampada Yojana (PMMSY) subsidies, hygienic post-harvest preservation, cooperative fish marketing, and working-capital management.",
    ],
    keyModules: [
      "Formation & Governance of Fish Farmer Producer Organizations (FFPOs)",
      "PMMSY, FFDA & Cooperative Credit Schemes for Aquaculture",
      "Scientific Inland, Reservoir & Brackish-Water Aquaculture Economics",
      "Post-Harvest Icing, Cold Chain & Export Quality Compliance",
      "Accounting, Audit & Democratic Management of PFCS",
      "Direct Market Linkages & Apex Federation (FISHFED) Integration",
    ],
    targetAudience: [
      {
        title: "Primary Fishermen Cooperative Societies (PFCS)",
        desc: "Secretaries, presidents, and managing committee members of inland, marine, and Chilika fishery cooperatives.",
      },
      {
        title: "FFPO Directors & CEOs",
        desc: "Office bearers of Fish Farmer Producer Organizations scaling collective input purchase and market access.",
      },
      {
        title: "Fishery Extension & Co-op Officials",
        desc: "Departmental fishery officers and cooperative inspectors supporting cluster development and lease management.",
      },
      {
        title: "Aquaculture Entrepreneurs & Youth",
        desc: "Progressive fish farmers adopting bio-floc, cage culture, and value-added fish processing enterprises.",
      },
    ],
  },
  dgr: {
    slug: "dgr",
    badge: "Ministry of Defence & NCCT Collaboration",
    title: "DGR Programmes (Directorate General Resettlement)",
    subtitle:
      "Dedicated resettlement certificate programmes empowering retiring and transitioning Indian Armed Forces personnel for successful second careers in corporate management, retail, and entrepreneurship.",
    heroImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80",
    duration: "12 to 24 Weeks (DGR Approved Batches)",
    mode: "Full-Time Classroom & Industry Projects",
    certification: "DGR & NCCT Joint Certificate",
    overviewTitle: "Transitioning Defense Leaders into Enterprise & Management",
    overviewParagraphs: [
      "Empanelled with the Directorate General Resettlement (DGR), Ministry of Defence, Government of India, MICM Bhubaneswar conducts specialized resettlement management courses tailored specifically for JCOs, ORs, and transitioning defense personnel.",
      "Leveraging their discipline, operational resilience, and leadership experience, our curriculum provides structured grounding in modern business administration, supply chain logistics, cooperative agribusiness, financial planning, and venture creation.",
    ],
    keyModules: [
      "Business Communication, Corporate Etiquette & MS Office Suite",
      "Supply Chain, Logistics & Warehouse Operations Management",
      "Retail Store Operations, Inventory & E-Commerce Fundamentals",
      "Entrepreneurship Development, MSME Loans & DPR Preparation",
      "Agri-Business, Dairy & Cooperative Enterprise Models",
      "Human Resource Supervision, Industrial Security & Labor Laws",
    ],
    targetAudience: [
      {
        title: "Retiring Army, Navy & Air Force Personnel",
        desc: "Service members in their final year of service nominated through Zila Sainik Boards / DGR portals.",
      },
      {
        title: "Ex-Servicemen (ESM) Entrepreneurs",
        desc: "Veterans planning to launch security agencies, retail franchises, transport logistics, or agri-ventures.",
      },
      {
        title: "Junior Commissioned Officers (JCOs / Equivalents)",
        desc: "Transitioning supervisory leaders seeking corporate administration and operations manager roles.",
      },
      {
        title: "Defense Welfare & Resettlement Nominees",
        desc: "Eligible dependents or ESM candidates sponsored under approved DGR resettlement schemes.",
      },
    ],
  },
  pmfby: {
    slug: "pmfby",
    badge: "Crop Insurance & Agricultural Risk Shield",
    title: "PMFBY Training (Pradhan Mantri Fasal Bima Yojana)",
    subtitle:
      "Technical and operational workshops for PACS, cooperative banks, and field functionaries on crop insurance enrollment, NCIP portal workflows, claim settlement, and farmer awareness.",
    heroImage:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80",
    duration: "2 to 3 Days (Intensive Hands-On)",
    mode: "Computer Lab & Regulatory Workshops",
    certification: "MICM / NCCT Completion Certificate",
    overviewTitle:
      "Strengthening Farmer Risk Coverage through Grassroots Institutions",
    overviewParagraphs: [
      "Primary Agricultural Credit Societies (PACS) and Cooperative Banks are the primary touchpoints for small and marginal farmers enrolling in the Pradhan Mantri Fasal Bima Yojana (PMFBY). Accurate data entry and timely premium remittance are critical to ensuring farmers receive rightful claim payouts.",
      "MICM's PMFBY Training equips cooperative functionaries with step-by-step mastery of the National Crop Insurance Portal (NCIP), Aadhaar seeding, land-record verification, Crop Cutting Experiments (CCE) coordination, and grievance redressal.",
    ],
    keyModules: [
      "PMFBY Operational Guidelines, Seasonality & Risk Coverage",
      "Live Walkthrough of the National Crop Insurance Portal (NCIP)",
      "Loanee & Non-Loanee Farmer Enrollment via PACS CSCs",
      "Premium Calculation, Subsidy Reconciliation & Cut-off Deadlines",
      "Yield Estimation, Crop Cutting Experiments (CCE) & Tech Integration",
      "Claim Settlement Tracking & Farmer Awareness Campaigns",
    ],
    targetAudience: [
      {
        title: "PACS Secretaries & CSC Operators",
        desc: "Village-level society staff handling seasonal Kharif and Rabi crop insurance enrollment on the NCIP portal.",
      },
      {
        title: "DCCB & Rural Cooperative Bank Staff",
        desc: "KCC loan officers and branch managers responsible for timely premium debit and declaration uploads.",
      },
      {
        title: "Agricultural & Cooperation Field Officers",
        desc: "Block-level coordinators overseeing Crop Cutting Experiments and insurer-farmer coordination.",
      },
      {
        title: "FPO Coordinators & Progressive Farmers",
        desc: "Community leaders guiding non-loanee farmers on voluntary crop insurance enrollment and weather-indexed cover.",
      },
    ],
  },
};

export default function TrainingDetail({ slug }) {
  const cleanSlug = String(slug || "cooperative").toLowerCase();
  const data = TRAINING_PROGRAMS[cleanSlug];

  if (!data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50 py-20 px-4 text-center">
        <BookOpen className="w-14 h-14 text-slate-300 mb-4" />
        <h1 className="font-serif text-2xl font-bold text-slate-800">
          Training Programme Not Found
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-md">
          The requested training wing could not be located. Please choose from
          our active training tracks below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {Object.values(TRAINING_PROGRAMS).map((prog) => (
            <Link
              key={prog.slug}
              href={`/training/${prog.slug}`}
              className="px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded text-xs font-bold transition-colors"
            >
              {prog.title}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* ========================================================
          1. HERO BANNER
      ======================================================== */}
      <section className="relative py-20 sm:py-24 bg-[#0B1B3D] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${data.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B3D] via-[#0B1B3D]/95 to-[#0288D1]/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-5">
            <Link href="/" className="hover:text-[#FFC107] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href="/training"
              className="hover:text-[#FFC107] transition-colors"
            >
              Training
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#FFC107]">{data.title}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFC107]" />
              <span>{data.badge}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-extrabold tracking-tight leading-tight">
              {data.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              {data.subtitle}
            </p>

            {/* Quick Spec Badges */}
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-200">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <Clock className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>{data.duration}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <Compass className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>{data.mode}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                <Award className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>{data.certification}</span>
              </span>
            </div>

            {/* Primary CTA Button */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?programme=${encodeURIComponent(data.title)}`}
                className="bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] px-6 py-3 rounded-lg shadow font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform hover:scale-102"
              >
                <span>Nominate / Apply</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/training-calendar"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-5 py-3 rounded-lg font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Training Calendar</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. OVERVIEW OF THE TRAINING
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#0288D1] bg-sky-50 border border-sky-200 px-3 py-1 rounded-md">
                Programme Overview
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D]">
                {data.overviewTitle}
              </h2>
              {data.overviewParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-slate-600 leading-relaxed text-sm sm:text-base"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-serif text-lg font-bold text-[#0B1B3D] mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0288D1]" />
                <span>Core Training Modules</span>
              </h3>
              <ul className="space-y-3">
                {data.keyModules.map((mod, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== 
          2.5 DGR SPECIFIC COURSES (Only shows for DGR)
      ======================================================== */}
      {cleanSlug === "dgr" && (
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                Directorate General Resettlement (DGR) Courses
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D] mt-3">
                Approved DGR Certificate Programmes
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Download the official syllabi for the specialized resettlement
                courses conducted at MICM Bhubaneswar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Course 1 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-lg hover:shadow-md transition-shadow gap-4">
                <div className="font-bold text-sm text-[#0B1B3D]">
                  Certificate Course in Small Business / Rural Entrepreneurship
                </div>
                <a
                  href="https://www.micm.ac.in/wp-content/uploads/2025/06/MC.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>

              {/* Course 2 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-lg hover:shadow-md transition-shadow gap-4">
                <div className="font-bold text-sm text-[#0B1B3D]">
                  Certificate Course in Retail Management Through
                  Entrepreneurship Model
                </div>
                <a
                  href="https://www.micm.ac.in/wp-content/uploads/2024/01/Retail-Mangement-syllabus.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>

              {/* Course 3 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-lg hover:shadow-md transition-shadow gap-4">
                <div className="font-bold text-sm text-[#0B1B3D]">
                  Certificate Course in Resettlement 'O' Level
                </div>
                <a
                  href="https://www.micm.ac.in/wp-content/uploads/2024/01/Certificate-Course-in-Resettlement-%E2%80%98O-Level.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>

              {/* Course 4 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-lg hover:shadow-md transition-shadow gap-4">
                <div className="font-bold text-sm text-[#0B1B3D]">
                  Certificate Course in Computer Applications and Accounting
                  Management
                </div>
                <a
                  href="https://www.micm.ac.in/wp-content/uploads/2024/01/COMPUTER-APPLICATION-AND-ACCOUNTING-MAGEMENT-1.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          3. TARGET AUDIENCE
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0288D1] bg-sky-100/70 px-3 py-1 rounded-full">
              Who Should Attend
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D] mt-3">
              Target Audience &amp; Eligible Nominees
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Designed for operational personnel, institutional leaders, and
              government/federation stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.targetAudience.map((aud, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#0288D1] flex items-center justify-center mb-4">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#0B1B3D]">
                    {aud.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {aud.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. CALL-TO-ACTION BANNER
      ======================================================== */}
      <section className="py-14 bg-gradient-to-r from-[#0B1B3D] to-[#0288D1] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold">
              Ready to Nominate Officials or Apply for This Programme?
            </h3>
            <p className="text-sm text-slate-200 mt-1.5 max-w-2xl">
              Submit institutional nominations, batch requests, or individual
              enquiries directly to the MICM Bhubaneswar Training Division.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href={`/contact?programme=${encodeURIComponent(data.title)}`}
              className="bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] font-extrabold px-6 py-3 rounded-lg text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-transform hover:scale-102"
            >
              <span>Nominate / Apply</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/apply"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold px-5 py-3 rounded-lg text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-amber-300" />
              <span>Online Application Portal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
