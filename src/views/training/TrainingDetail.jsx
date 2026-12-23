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
  Clock,
  Compass,
  PhoneCall,
  Download,
  IndianRupee,
  MapPin,
  FileCheck2,
  Sparkles,
} from "lucide-react";

const DGR_COMMON_INFO = {
  fee: "₹20,800.00 per participant",
  vacancies: "50 per course",
  location: "MICM, Bhubaneswar, Odisha",
  nsqf: "Non-NSQF (Yes)",
  institute: "MICM Bhubaneswar",
  evaluation: "Assignment, G.D. and Examination",
};

const DGR_GENERAL_FACILITIES = [
  "Study materials and Study Kit",
  "Hostel facility at subsidised rates",
  "Academic Environment by experts of Academia and Industry invited from other Organisations of repute",
  "Pedagogy: Lecture, Case studies, Study Visit and Computer Applications",
  "Library Facility: Books and Journals",
  "Special sessions on CV Writing & Mock Interview to make them Industry Ready",
];

const DGR_COURSES_2027_28 = [
  {
    code: "DGR-01",
    title: "Certificate Course in Small Business and Rural Entrepreneurship",
    duration: "14 Weeks",
    dates: "08.04.2027 to 15.07.2027",
    curriculum:
      "Small Business: Concept, Modalities, MSME Schemes, Project preparation & approval process, Legal aspects. Rural Entrepreneurship: Concept, opportunities of need-based and innovative business, Market identification & Marketing Strategies, Computerisation, Investment Portfolios, Accounting and Auditing. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf: "https://www.micm.ac.in/wp-content/uploads/2025/06/MC.pdf",
  },
  {
    code: "DGR-02",
    title:
      "Certificate Course in Retail Management through Entrepreneurship Model",
    duration: "14 Weeks",
    dates: "20.06.2027 to 26.09.2027",
    curriculum:
      "Retail Management: Theory and practice, Modalities, MSME Schemes, Legal aspects. Entrepreneurship: Concept, opportunities of need-based and innovative business, Market identification & Marketing Strategies, Computerisation, Investment Portfolios, Accounting and Auditing. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf:
      "https://www.micm.ac.in/wp-content/uploads/2024/01/Retail-Mangement-syllabus.pdf",
  },
  {
    code: "DGR-03",
    title:
      "Certificate Course in Financial Accounting using Tally in Retail Management through Entrepreneurship Model",
    duration: "14 Weeks",
    dates: "09.07.2027 to 15.10.2027",
    curriculum:
      "Financial Accounting: Concept of Double Entry System, Day-book, Ledger, Journal, Trial Balance, Balance-Sheet Preparation, Management Accounting, Audit Compliance. Entrepreneurship: opportunities of need-based and innovative Retail business, Digital marketing, retailing and Accounts keeping using Tally. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf: null,
  },
  {
    code: "DGR-04",
    title:
      "Certificate Course in Computer Application and Accounting Management",
    duration: "12 Weeks",
    dates: "04.09.2027 to 27.11.2027",
    curriculum:
      "Accounting Management: Double Entry System, Day-book, Ledger, Journal, Trial Balance, Balance-Sheet, Management Accounting & Audit Compliance. Computer Application: Basics, Word, Excel, PowerPoint, Keeping Records, Web-based searching. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf:
      "https://www.micm.ac.in/wp-content/uploads/2024/01/COMPUTER-APPLICATION-AND-ACCOUNTING-MAGEMENT-1.pdf",
  },
  {
    code: "DGR-05",
    title: "Certificate Course in Retail Management",
    duration: "12 Weeks",
    dates: "05.11.2027 to 28.01.2028",
    curriculum:
      "Retail Business: Concept, Modalities, MSME Scheme, Project preparation & approval, Legal aspects. Rural Entrepreneurship & Marketing Strategies. Computer Application: Basics, Word, Excel, PowerPoint, Keeping Records, Web-Based searching. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf: null,
  },
  {
    code: "DGR-06",
    title:
      "Certificate Course in Agriculture and Allied (Dairy, Fishery, Poultry) Business Management",
    duration: "14 Weeks",
    dates: "02.01.2028 to 26.03.2028",
    curriculum:
      "Agricultural Business: Concept, Business Opportunities for Agricultural and Horticultural produces, Warehousing, Central & State Govt Schemes, Project preparation, Finance, Marketing, Legal & Accounting aspects. Allied Business: Dairy, Fishery and Poultry farming business—Production, preservation, value addition and Marketing. Evaluation: Assignment, G.D. and Examination.",
    syllabusPdf: null,
  },
];

const DGR_OFFICIAL_SYLLABUS_PDFS = [
  {
    title: "Certificate Course in Small Business / Rural Entrepreneurship",
    url: "https://www.micm.ac.in/wp-content/uploads/2025/06/MC.pdf",
  },
  {
    title:
      "Certificate Course in Retail Management Through Entrepreneurship Model",
    url: "https://www.micm.ac.in/wp-content/uploads/2024/01/Retail-Mangement-syllabus.pdf",
  },
  {
    title: "Certificate Course in Resettlement 'O' Level",
    url: "https://www.micm.ac.in/wp-content/uploads/2024/01/Certificate-Course-in-Resettlement-%E2%80%98O-Level.pdf",
  },
  {
    title:
      "Certificate Course in Computer Applications and Accounting Management",
    url: "https://www.micm.ac.in/wp-content/uploads/2024/01/COMPUTER-APPLICATION-AND-ACCOUNTING-MAGEMENT-1.pdf",
  },
];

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
      "Dedicated resettlement certificate programmes empowering retiring and transitioning Indian Armed Forces personnel for successful second careers in corporate management, retail, accounting, and agri-business entrepreneurship.",
    heroImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80",
    duration: "12 to 14 Weeks (2027-28 Proposed Batches)",
    mode: "Full-Time Classroom, Case Studies & Study Visits",
    certification: "DGR & NCCT Joint Certificate",
    overviewTitle: "Transitioning Defense Leaders into Enterprise & Management",
    overviewParagraphs: [
      "Empanelled with the Directorate General Resettlement (DGR), Ministry of Defence, Government of India, MICM Bhubaneswar conducts specialized resettlement management courses tailored specifically for JCOs, ORs, and transitioning defense personnel.",
      "Leveraging their discipline, operational resilience, and leadership experience, our 2027-28 certificate courses provide structured grounding in modern small business management, retail operations, Tally financial accounting, computer applications, MSME project preparation, and agri-allied entrepreneurship.",
    ],
    keyModules: [
      "Small Business, MSME Schemes & DPR Approval Process",
      "Retail Store Management & Digital Marketing Strategies",
      "Financial Accounting using Tally & Audit Compliance",
      "Computer Applications (Word, Excel, PowerPoint & Web Records)",
      "Agriculture, Dairy, Fishery & Poultry Enterprise Models",
      "CV Writing, Mock Interviews & Industry Placement Readiness",
    ],
    targetAudience: [
      {
        title: "Retiring Army, Navy & Air Force Personnel",
        desc: "Service members in their final year of service nominated through Zila Sainik Boards / DGR portals.",
      },
      {
        title: "Ex-Servicemen (ESM) Entrepreneurs",
        desc: "Veterans planning to launch retail franchises, MSME ventures, accounting services, or agri-allied enterprises.",
      },
      {
        title: "Junior Commissioned Officers (JCOs / Equivalents)",
        desc: "Transitioning supervisory leaders seeking corporate administration, accounts, and operations manager roles.",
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
          2.5 DGR SPECIFIC CERTIFICATE COURSES (2027-28) & SYLLABI
      ======================================================== */}
      {cleanSlug === "dgr" && (
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Section Heading */}
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full">
                Proposed DGR Certificate Courses (2027–28)
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D] mt-3">
                DGR Approved Resettlement Certificate Courses (2027–28)
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                6 specialized resettlement courses conducted at MICM Bhubaneswar
                with standardized tuition fee, hostel support, and DGR
                evaluation framework.
              </p>
            </div>

            {/* Common Fee, Seats, Location & NSQF Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0288D1] flex items-center gap-1.5">
                  <IndianRupee className="w-3.5 h-3.5" />
                  <span>Common Course Fee</span>
                </div>
                <div className="mt-1 font-serif text-lg font-extrabold text-[#0B1B3D]">
                  {DGR_COMMON_INFO.fee}
                </div>
              </div>
              <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Vacancies / Seats</span>
                </div>
                <div className="mt-1 font-serif text-lg font-extrabold text-[#0B1B3D]">
                  {DGR_COMMON_INFO.vacancies}
                </div>
              </div> */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0288D1]" />
                  <span>Training Location</span>
                </div>
                <div className="mt-1 font-bold text-sm text-[#0B1B3D]">
                  {DGR_COMMON_INFO.location}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>NSQF Alignment</span>
                </div>
                <div className="mt-1 font-bold text-sm text-[#0B1B3D]">
                  {DGR_COMMON_INFO.nsqf}
                </div>
              </div>
              <div className="bg-[#0B1B3D] text-white border border-[#1a3365] rounded-xl p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#FFC107]">
                  Conducting Institute
                </div>
                <div className="mt-1 font-bold text-sm text-white">
                  {DGR_COMMON_INFO.institute}
                </div>
                <div className="text-[11px] text-slate-300 mt-0.5">
                  NCCT, Ministry of Cooperation
                </div>
              </div>
            </div>

            {/* 6 Proposed Courses Cards + Schedule Table */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {DGR_COURSES_2027_28.map((course, idx) => (
                <div
                  key={course.code}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded bg-[#0B1B3D] text-[#FFC107] text-[11px] font-mono font-extrabold">
                        Course {idx + 1} &bull; {course.code}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-100 text-[#0B1B3D] border border-sky-200">
                          <Clock className="w-3 h-3 text-[#0288D1]" />
                          <span>{course.duration}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                          <Calendar className="w-3 h-3" />
                          <span>{course.dates}</span>
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B3D] leading-snug">
                      {course.title}
                    </h3>

                    <div className="mt-3 bg-white border border-slate-200 rounded-xl p-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0288D1] mb-1.5">
                        Subject / Objective &amp; Curriculum
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {course.curriculum}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 font-semibold">
                      {/* <span>
                        Seats: <strong className="text-[#0B1B3D]">50</strong>
                      </span>
                      <span>
                        Fee:{" "}
                        <strong className="text-emerald-700">₹20,800.00</strong>
                      </span> */}
                      <span>
                        NSQF:{" "}
                        <strong className="text-[#0B1B3D]">
                          Non-NSQF (Yes)
                        </strong>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {course.syllabusPdf && (
                        <a
                          href={course.syllabusPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-[11px] shadow-2xs transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Syllabus PDF</span>
                        </a>
                      )}
                      <Link
                        href={`/contact?programme=${encodeURIComponent(course.title)}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] rounded font-bold text-[11px] transition-colors"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* General Facilities Common to All 6 Courses */}
            <div className="bg-gradient-to-br from-[#0B1B3D] to-[#132c5e] text-white rounded-2xl p-6 sm:p-8 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/15">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFC107]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Included Across All 6 DGR Courses</span>
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    General Facilities Provided to Participants
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-300 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15 self-start sm:self-auto">
                  Evaluation: {DGR_COMMON_INFO.evaluation}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {DGR_GENERAL_FACILITIES.map((facility, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-white/10 border border-white/15 rounded-xl p-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FFC107] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                      {facility}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Previously Added 4 Official DGR Syllabus PDF Links */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1B3D]">
                    Official DGR Syllabus PDF Downloads
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Download the official curriculum PDFs issued for DGR
                    resettlement courses at MICM Bhubaneswar.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#0288D1] bg-sky-50 border border-sky-200 px-3 py-1 rounded-full self-start sm:self-auto">
                  4 Syllabus Documents
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DGR_OFFICIAL_SYLLABUS_PDFS.map((pdf, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow gap-4"
                  >
                    <div className="font-bold text-sm text-[#0B1B3D]">
                      {pdf.title}
                    </div>
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0288D1] hover:bg-[#0277bd] text-white rounded font-bold text-xs shadow-sm transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                    </a>
                  </div>
                ))}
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
