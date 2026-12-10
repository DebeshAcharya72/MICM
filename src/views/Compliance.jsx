"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Download, FileText, ExternalLink } from "lucide-react";

export default function Compliance() {
  // The exact 3 PDFs you requested
  const pdfDocuments = [
    {
      title: "AICTE Extension of Approval (EOA) Report",
      year: "2026-27",
      authority: "All India Council for Technical Education (AICTE)",
      link: "https://www.micm.ac.in/wp-content/uploads/2026/06/AICTE-EOA-Report-2026-27.pdf",
      color: "bg-[#0288D1]",
    },
    {
      title: "BPUT Institutional Affiliation Certificate",
      year: "2025-26",
      authority: "Biju Patnaik University of Technology (BPUT)",
      link: "https://www.micm.ac.in/wp-content/uploads/2026/06/151-BPUT-Affiliation-2025-26.pdf",
      color: "bg-[#0B1B3D]",
    },
    {
      title: "Mandatory Disclosure (MC) Document",
      year: "2025-26",
      authority: "Ministry of Cooperation / NCCT",
      link: "https://www.micm.ac.in/wp-content/uploads/2025/06/MC.pdf",
      color: "bg-emerald-600",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Banner */}
      <div className="bg-[#0B1B3D] text-white py-10 border-b-4 border-[#0288D1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-sky-300 font-semibold mb-2">
            <Link href="/" className="hover:underline">
              HOME
            </Link>
            <span>/</span>
            <span className="text-white">
              STATUTORY COMPLIANCE & DISCLOSURES
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#FFC107]" />
            Statutory Disclosures & Regulatory Approvals
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-3xl">
            In compliance with AICTE Regulations and BPUT Statutes, Madhusudan
            Institute of Co-operative Management (MICM) publishes all statutory
            approval orders, affiliations, and mandatory disclosures for public
            transparency.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white border border-slate-300 rounded-lg shadow-sm overflow-hidden">
          <div className="bg-slate-100 p-5 border-b border-slate-300 flex items-center justify-between">
            <div>
              <strong className="text-slate-900 text-base">
                Official Regulatory Documents
              </strong>
              <div className="text-slate-500 text-xs mt-1">
                Click to view or download the verified PDF files
              </div>
            </div>
            <FileText className="w-6 h-6 text-slate-400" />
          </div>

          <div className="divide-y divide-slate-200">
            {pdfDocuments.map((doc, idx) => (
              <div
                key={idx}
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 text-white rounded font-bold text-[11px] font-mono ${doc.color}`}
                    >
                      AY {doc.year}
                    </span>
                    <span className="font-extrabold text-sm sm:text-base text-slate-900">
                      {doc.title}
                    </span>
                  </div>
                  <div className="text-slate-600 text-xs font-medium">
                    Issued By: {doc.authority}
                  </div>
                </div>

                <a
                  href={doc.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] rounded-md font-extrabold text-xs shadow-sm transition-all hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  <span>View / Download PDF</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Note */}
        <div className="mt-8 p-4 bg-sky-50 border border-sky-200 rounded-md flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0288D1] shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed">
            All documents listed above are official records. For any further
            clarification regarding AICTE approvals, BPUT affiliations, or
            mandatory disclosures, please contact the administrative office at{" "}
            <strong>micmbbs@gmail.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
