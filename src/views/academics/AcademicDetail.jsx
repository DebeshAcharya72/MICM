"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Clock,
  Calendar,
  BookOpen,
  IndianRupee,
  Download,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  FileText,
  PhoneCall,
  Building2,
  Utensils,
  AlertCircle,
  Briefcase,
  ShieldCheck,
} from "lucide-react";

const ACADEMIC_PROGRAMS = {
  mba: {
    slug: "mba",
    code: "MBA",
    badge: "Postgraduate Degree Programme",
    affiliation: "Approved by AICTE & Affiliated to BPUT, Rourkela",
    title: "MBA — Master of Business Administration",
    heroImage:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80",
    summary:
      "A rigorous 2-year (4-semester) full-time postgraduate management degree nurturing analytical problem-solving, strategic leadership, and dual functional specializations.",
    duration: "2 Years (4 Semesters • 16 Weeks Each)",
    eligibility:
      "Bachelor's degree in any discipline from a recognized University with valid OJEE Rank.",
    admissionMode:
      "Centralized counselling through Odisha Joint Entrance Examination (OJEE).",
    internship: "7-Week Structured Summer Internship Project (SIP)",
    syllabusUrl: "/syllabi/mba-syllabus.pdf",
    syllabusTitle: "MBA 2-Year Full-Time Course Syllabus (BPUT Curriculum)",
    syllabusSize: "PDF Document • Official BPUT Syllabus",
    curriculumModules: [
      {
        term: "Semester I",
        subjects:
          "Management Principles & OB, Quantitative Methods, Financial Accounting, Marketing Management, Managerial Economics, Cooperative Management.",
      },
      {
        term: "Semester II",
        subjects:
          "Corporate Finance, Human Resource Management, Business Research Methods, Operations & Supply Chain, Business Law & Ethics.",
      },
      {
        term: "Summer Internship (7 Weeks)",
        subjects:
          "Hands-on corporate or cooperative sector project, field survey, report submission, and viva-voce evaluation.",
      },
      {
        term: "Semester III & IV (Specializations)",
        subjects:
          "Dual Specializations in Finance, Marketing, HR, Rural & Agri-Business Management, Strategic Management, and Final Dissertation.",
      },
    ],
    courseFees: [
      { component: "Year 1 — Tuition Fee", amount: "₹50,000" },
      { component: "Year 1 — Registration Fee", amount: "₹4,500" },
      { component: "Year 1 — Caution Deposit (Refundable)", amount: "₹2,000" },
      { component: "Year 1 — Seminar Fee", amount: "₹1,500" },
      { component: "Year 1 — Pre-Placement Fee", amount: "₹8,400" },
      { component: "Year 2 — Tuition Fee", amount: "₹50,000" },
      { component: "Year 2 — Registration Fee", amount: "₹4,500" },
      { component: "Year 2 — Seminar Fee", amount: "₹1,500" },
    ],
    courseFeeTotal: "₹1,22,400 (Complete 2-Year Programme)",
    hostelFees: [
      {
        component: "Hostel Seat Rent & Accommodation (Per Year)",
        amount: "₹12,000",
        notes: "Twin/Triple-sharing furnished rooms (Boys & Girls Hostels)",
      },
      {
        component: "Electricity, Water & Campus Maintenance (Per Year)",
        amount: "₹3,600",
        notes: "24x7 power backup & high-speed Wi-Fi zone access",
      },
      {
        component: "Hostel Caution Deposit (One-time, Refundable)",
        amount: "₹2,000",
        notes: "Refundable upon hostel clearance after course completion",
      },
      {
        component: "Hostel Establishment & Common Room Fee (Per Year)",
        amount: "₹1,400",
        notes: "Indoor recreation, newspaper & medical room facilities",
      },
    ],
    hostelTotalNote:
      "Total Hostel Charges: ₹19,000 (Year 1 incl. refundable deposit) | ₹17,000 (Year 2)",
    foodingNote:
      "Hostel mess / fooding is NOT included in the tuition or hostel seat rent above. Fooding is operated on a cooperative no-profit, no-loss basis managed by the student mess committee and is billed strictly as per actual monthly consumption.",
  },
  hdcm: {
    slug: "hdcm",
    code: "HDCM",
    badge: "Professional Diploma Programme",
    affiliation:
      "Conducted under National Council for Cooperative Training (NCCT), New Delhi",
    title: "HDCM — Higher Diploma in Co-operative Management",
    heroImage:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=80",
    summary:
      "A prestigious 36-week professional correspondence diploma tailored for working cooperative personnel, banking cadres, and graduates seeking sectoral expertise in institutional governance.",
    duration: "36 Weeks (Correspondence with Contact Sessions)",
    eligibility:
      "Graduate in any discipline from a recognized University (preferred for working co-op staff).",
    admissionMode:
      "Direct institutional admission & departmental sponsorship via MICM Bhubaneswar (30 Sanctioned Seats).",
    internship: "Contact Classes, Field Assignments & Final Examination",
    syllabusUrl: "/syllabi/hdcm-syllabus.pdf",
    syllabusTitle: "HDCM 36-Week Scheme of Study & Detailed Syllabus (NCCT)",
    syllabusSize: "PDF Document • Official NCCT Curriculum",
    curriculumModules: [
      {
        term: "Module I — Cooperation & Policy",
        subjects:
          "Principles, Philosophy & Evolution of Cooperative Movement, National Cooperative Policy & Multi-State Architecture.",
      },
      {
        term: "Module II — Cooperative Law",
        subjects:
          "Odisha Cooperative Societies Act & Rules, Multi-State CS Act, Bye-Laws, Arbitration & Statutory Inspection.",
      },
      {
        term: "Module III — Cooperative Finance & Audit",
        subjects:
          "Cooperative Credit Structure (PACS, DCCB, StCB, NABARD), Cooperative Accounting, Auditing & Digital PACS ERP.",
      },
      {
        term: "Module IV — Functional Management",
        subjects:
          "Management of Dairy, Fishery, Handloom & Marketing Societies; Contact Sessions & Project Evaluation.",
      },
    ],
    courseFees: [
      {
        component: "Tuition & Instructional Study Material Fee",
        amount: "Included",
      },
      {
        component: "Contact Class Boarding & Lodging Provision",
        amount: "Included",
      },
      { component: "Examination & Certification Fee", amount: "Included" },
      {
        component: "Comprehensive Total Course Fee (36 Weeks)",
        amount: "₹22,500",
      },
    ],
    courseFeeTotal: "₹22,500 (All-Inclusive Comprehensive Fee)",
    hostelFees: [
      {
        component: "Contact Session Hostel Seat Rent",
        amount: "Included in ₹22,500",
        notes:
          "Campus hostel accommodation during scheduled contact classes & exams",
      },
      {
        component: "Extended / Non-Scheduled Guest Stay (If Opted)",
        amount: "₹250 / Day",
        notes: "Subject to room availability outside official contact calendar",
      },
      {
        component: "Hostel Utility & Wi-Fi Access",
        amount: "Included",
        notes: "Provided throughout all contact & exam periods",
      },
    ],
    hostelTotalNote:
      "Boarding & lodging during official HDCM contact classes and examinations is bundled within the ₹22,500 fee.",
    foodingNote:
      "During scheduled contact sessions, basic boarding is covered under the comprehensive NCCT fee structure; any additional canteen/guest meals or extended stay dining are billed strictly as per actual consumption.",
  },
};

export default function AcademicDetail({ slug }) {
  const cleanSlug = String(slug || "mba").toLowerCase();
  const program = ACADEMIC_PROGRAMS[cleanSlug];

  if (!program) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50 py-20 px-4 text-center">
        <GraduationCap className="w-14 h-14 text-slate-300 mb-4" />
        <h1 className="font-serif text-2xl font-bold text-slate-800">
          Academic Programme Not Found
        </h1>
        <p className="text-sm text-slate-500 mt-2 max-w-md">
          Please select either the MBA Programme or the HDCM Programme.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/academics/mba"
            className="px-5 py-2.5 bg-[#0288D1] text-white rounded-lg text-xs font-bold"
          >
            MBA Programme
          </Link>
          <Link
            href="/academics/hdcm"
            className="px-5 py-2.5 bg-[#0B1B3D] text-[#FFC107] rounded-lg text-xs font-bold"
          >
            HDCM Programme
          </Link>
        </div>
      </div>
    );
  }

  const quickNavLinks = [
    { href: "#admission-form", label: "1. Admission Form" },
    { href: "#inquiry-form", label: "2. Inquiry Form" },
    { href: "#course-detail", label: "3. Course Detail" },
    { href: "#syllabus", label: "4. Syllabus (PDF)" },
    { href: "#course-fee", label: "5. Course Fee" },
    { href: "#hostel-fee", label: "6. Hostel Fee" },
    { href: "#fooding", label: "7. Fooding as per Actual" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="relative py-16 sm:py-24 bg-[#0B1B3D] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${program.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B3D] via-[#0B1B3D]/95 to-[#0288D1]/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-4">
            <Link href="/" className="hover:text-[#FFC107] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Academics</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#FFC107]">{program.code} Programme</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="bg-[#FFC107] text-[#0B1B3D] text-xs font-black uppercase px-3 py-1 rounded-full">
              {program.badge}
            </span>
            <span className="bg-white/10 text-slate-200 border border-white/20 text-xs font-semibold px-3 py-1 rounded-full">
              {program.affiliation}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-extrabold tracking-tight">
            {program.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {program.summary}
          </p>

          {/* Anchor Jump Links */}
          <div className="mt-8 flex flex-wrap gap-2">
            {quickNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#FFC107] hover:text-[#0B1B3D] text-white text-xs font-bold border border-white/15 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN CONTENT: ALL 7 SECTIONS
      ======================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* SECTION 1 & SECTION 2: ADMISSION FORM & INQUIRY FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1. Admission Form */}
          <section
            id="admission-form"
            className="scroll-mt-24 bg-white rounded-2xl border-2 border-[#FFC107] p-6 sm:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0B1B3D] bg-amber-100 px-3 py-1 rounded-full mb-3">
                <FileText className="w-3.5 h-3.5 text-amber-700" />
                <span>Section 1 • Admissions 2026-27</span>
              </div>
              <h2 className="font-serif text-2xl font-extrabold text-[#0B1B3D]">
                Online Admission Form
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Ready to enroll in the <strong>{program.code}</strong> batch?
                Complete the official multi-step online admission form and
                receive an instant confirmation &amp; application tracking ID.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href={`/apply?programme=${program.code}`}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] font-extrabold rounded-xl text-xs sm:text-sm shadow transition-transform hover:scale-102"
              >
                <span>Proceed to Admission Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* 2. Inquiry Form */}
          <section
            id="inquiry-form"
            className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0288D1] bg-sky-50 px-3 py-1 rounded-full mb-3">
                <PhoneCall className="w-3.5 h-3.5 text-[#0288D1]" />
                <span>Section 2 • Helpdesk &amp; Counselling</span>
              </div>
              <h2 className="font-serif text-2xl font-extrabold text-[#0B1B3D]">
                Admission Inquiry Form
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Have questions about eligibility, OJEE counselling codes, fee
                installments, or hostel seats? Reach out directly to the MICM
                Admissions Cell.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-[#0288D1] hover:bg-[#0277bd] text-white font-extrabold rounded-xl text-xs sm:text-sm shadow transition-colors"
              >
                <span>Open Inquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>

        {/* SECTION 3: COURSE DETAIL */}
        <section
          id="course-detail"
          className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#0288D1]">
              Section 3 • Curriculum Overview
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D] mt-1">
              Course Detail &amp; Academic Structure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-700 mb-1">
                <Clock className="w-4 h-4 text-[#0288D1]" />
                <span>Duration &amp; Format</span>
              </div>
              <p className="text-slate-800 font-semibold">{program.duration}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-700 mb-1">
                <ShieldCheck className="w-4 h-4 text-[#0288D1]" />
                <span>Eligibility</span>
              </div>
              <p className="text-slate-600">{program.eligibility}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-700 mb-1">
                <Briefcase className="w-4 h-4 text-[#0288D1]" />
                <span>Practical / Admission Mode</span>
              </div>
              <p className="text-slate-600">{program.admissionMode}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {program.curriculumModules.map((mod, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50"
              >
                <div className="font-bold text-sm text-[#0B1B3D] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{mod.term}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {mod.subjects}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: SYLLABUS (DOWNLOADABLE PDF) */}
        <section
          id="syllabus"
          className="scroll-mt-24 bg-gradient-to-r from-[#0B1B3D] to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#FFC107]">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                Section 4 • Official Curriculum PDF
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold mt-1">
                {program.syllabusTitle}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {program.syllabusSize} &bull; Complete paper-wise subject list,
                credit hours, and assessment scheme.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={program.syllabusUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] font-extrabold rounded-xl text-xs sm:text-sm shadow transition-transform hover:scale-102"
            >
              <Download className="w-4 h-4" />
              <span>Download Syllabus PDF</span>
            </a>
          </div>
        </section>

        {/* SECTION 5: COURSE FEE TABLE */}
        <section
          id="course-fee"
          className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="bg-[#0B1B3D] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Section 5 • Institutional Tuition Schedule
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold">
                {program.code} Course Fee Structure
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-[#FFC107] text-[#0B1B3D] px-3 py-1 rounded-full text-xs font-black">
              <IndianRupee className="w-3.5 h-3.5" />
              <span>{program.courseFeeTotal}</span>
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 uppercase text-[11px] border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-bold">Fee Component</th>
                  <th className="px-6 py-3 font-bold text-right">
                    Amount (INR)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {program.courseFees.map((fee, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-medium text-slate-800">
                      {fee.component}
                    </td>
                    <td className="px-6 py-3.5 font-bold text-slate-900 text-right">
                      {fee.amount}
                    </td>
                  </tr>
                ))}
                <tr className="bg-sky-50 border-t-2 border-sky-200 font-extrabold text-[#0B1B3D]">
                  <td className="px-6 py-4">Grand Total Course Fee</td>
                  <td className="px-6 py-4 text-right text-base text-[#0288D1]">
                    {program.courseFeeTotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6: HOSTEL FEE TABLE */}
        <section
          id="hostel-fee"
          className="scroll-mt-24 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="bg-[#0288D1] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-100">
                Section 6 • Residential Accommodation
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#FFC107]" />
                <span>Campus Hostel Fee Structure</span>
              </h2>
            </div>
            <span className="text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
              150-Boarder On-Campus Hostels
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 uppercase text-[11px] border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-bold">
                    Hostel Charge Particular
                  </th>
                  <th className="px-6 py-3 font-bold">Remarks / Inclusions</th>
                  <th className="px-6 py-3 font-bold text-right">
                    Charges (INR)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {program.hostelFees.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-semibold text-slate-800">
                      {item.component}
                    </td>
                    <td className="px-6 py-3.5 text-slate-500 text-xs">
                      {item.notes}
                    </td>
                    <td className="px-6 py-3.5 font-bold text-slate-900 text-right whitespace-nowrap">
                      {item.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 text-xs font-bold text-[#0B1B3D]">
            {program.hostelTotalNote}
          </div>
        </section>

        {/* SECTION 7: FOODING AS PER THE ACTUAL */}
        <section
          id="fooding"
          className="scroll-mt-24 bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 sm:p-8 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-[#0B1B3D] flex items-center justify-center shrink-0">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-800">
                Section 7 • Hostel Mess &amp; Dining Policy
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-[#0B1B3D] mt-1">
                Fooding as per the Actual
              </h2>
              <p className="text-xs sm:text-sm text-amber-950 mt-2 leading-relaxed">
                {program.foodingNote}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  Monthly mess bills are transparently calculated and displayed
                  by the MICM Hostel Mess Committee based on actual groceries
                  and dining days.
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
