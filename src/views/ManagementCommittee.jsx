"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  ChevronRight,
  ArrowLeft,
  Award,
  Building2,
  ShieldCheck,
  LayoutGrid,
  Table2,
  FileText,
} from "lucide-react";
import { api } from "@/services/api";
import {
  managementCommitteeData,
  MANAGEMENT_COMMITTEE_MANDATE_NOTE,
} from "@/data/managementCommitteeData";

export default function ManagementCommittee() {
  const [members, setMembers] = useState(managementCommitteeData);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("table");

  useEffect(() => {
    let active = true;
    api
      .getManagementCommittee()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setMembers(data);
        } else {
          setMembers(managementCommitteeData);
        }
      })
      .catch(() => {
        if (active) setMembers(managementCommitteeData);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const getInitials = (name) => {
    if (!name) return "MC";
    const cleaned = String(name)
      .replace(/^(Dr\.|Prof\.|Shri|Smt\.|Mr\.|Ms\.|Mrs\.)\s+/i, "")
      .trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return cleaned.slice(0, 2).toUpperCase();
  };

  const getRoleBadgeStyle = (role) => {
    const r = String(role || "").toLowerCase();
    if (r.includes("chairman")) {
      return "bg-amber-100 text-amber-900 border-amber-300";
    }
    if (r.includes("convener") || r.includes("secretary")) {
      return "bg-sky-100 text-[#0B1B3D] border-sky-300";
    }
    if (r.includes("invitee")) {
      return "bg-purple-100 text-purple-900 border-purple-200";
    }
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  };

  const formatDesignationLine = (member) => {
    const desig = String(member.designation || "").trim();
    const org = String(member.organization || "").trim();
    if (desig && org) {
      if (desig.toLowerCase() === org.toLowerCase()) return org;
      return `${desig} — ${org}`;
    }
    return org || desig || "Committee Member";
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* HERO BANNER */}
      <section className="relative py-20 bg-[#0B1B3D] text-white overflow-hidden border-b-4 border-[#FFC107]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B3D] via-[#0B1B3D]/95 to-[#0288D1]/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-5">
            <Link href="/" className="hover:text-[#FFC107] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link
              href="/about"
              className="hover:text-[#FFC107] transition-colors"
            >
              About Us
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#FFC107]">Management Committee</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>Statutory Governance &amp; Institutional Oversight</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Management Committee
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                Governing and advisory committee guiding academic excellence,
                executive training programmes, cooperative development, and
                institutional governance at{" "}
                <span className="notranslate font-semibold text-white">
                  Madhusudan Institute of Co-operative Management (MICM),
                  Bhubaneswar
                </span>
                .
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-lg text-xs font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#FFC107]" />
                <span>Back to About</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMMITTEE MEMBERS SECTION */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#0B1B3D] flex items-center gap-2.5">
                <Users className="w-6 h-6 text-[#0288D1]" />
                <span>Constitution of the Management Committee</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Official roster of Management Committee members representing
                cooperative apex bodies, academia, NABARD, and Government of
                Odisha ({members.length} members).
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <div className="inline-flex rounded-lg border border-slate-300 bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    viewMode === "table"
                      ? "bg-[#0B1B3D] text-white"
                      : "text-slate-600 hover:text-[#0B1B3D]"
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>Table View</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    viewMode === "cards"
                      ? "bg-[#0B1B3D] text-white"
                      : "text-slate-600 hover:text-[#0B1B3D]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Card View</span>
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200 p-5 animate-pulse flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-slate-200 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-3 bg-slate-100 rounded w-2/3" />
                  </div>
                  <div className="h-6 bg-slate-200 rounded w-24" />
                </div>
              ))}
            </div>
          ) : viewMode === "table" ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0B1B3D] text-white text-xs uppercase tracking-wider">
                      <th className="py-4 px-5 w-16 text-center border-r border-[#1a3365]">
                        Sl. No.
                      </th>
                      <th className="py-4 px-5 border-r border-[#1a3365]">
                        Member Name
                      </th>
                      <th className="py-4 px-5 border-r border-[#1a3365]">
                        {/* Designation / Organization &amp; Address */}
                        Current Role
                      </th>
                      <th className="py-4 px-5 w-44 text-center">
                        Designation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {members.map((member, index) => (
                      <tr
                        key={member.id || index}
                        className="hover:bg-sky-50/40 transition-colors"
                      >
                        <td className="py-4 px-5 text-center font-mono font-bold text-slate-500 border-r border-slate-100">
                          {index + 1}
                        </td>
                        <td className="py-4 px-5 border-r border-slate-100">
                          <div className="flex items-center gap-3.5">
                            {member.image_url ? (
                              <img
                                src={member.image_url}
                                alt={member.name}
                                className="w-11 h-11 rounded-full object-cover border-2 border-amber-300 shrink-0"
                              />
                            ) : (
                              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0B1B3D] to-[#0288D1] text-white flex items-center justify-center font-serif font-bold text-xs shrink-0 border-2 border-amber-300/70">
                                {getInitials(member.name)}
                              </div>
                            )}
                            <div>
                              <div className="font-serif font-bold text-[#0B1B3D] text-base">
                                {member.name}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5 text-slate-700 border-r border-slate-100 leading-relaxed">
                          <div className="flex items-start gap-2">
                            <Building2 className="w-4 h-4 text-[#0288D1] shrink-0 mt-0.5" />
                            <span>{formatDesignationLine(member)}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border ${getRoleBadgeStyle(
                              member.committee_role,
                            )}`}
                          >
                            <Award className="w-3 h-3 shrink-0" />
                            <span>{member.committee_role || "Member"}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((member, index) => (
                <div
                  key={member.id || index}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  <div className="relative h-48 bg-gradient-to-br from-[#0B1B3D] via-[#132c5e] to-[#0288D1] flex flex-col items-center justify-center p-5 overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]" />

                    <div className="absolute top-3 left-3 bg-white/15 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-white/20">
                      #{index + 1}
                    </div>

                    {member.image_url ? (
                      <div className="relative z-10 w-24 h-24 rounded-full border-3 border-[#FFC107] bg-white p-0.5 shadow-lg overflow-hidden group-hover:scale-105 transition-transform">
                        <img
                          src={member.image_url}
                          alt={member.name}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                    ) : (
                      <div className="relative z-10 w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border-2 border-[#FFC107]/70 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <span className="font-serif font-black text-2xl text-[#FFC107] tracking-wider">
                          {getInitials(member.name)}
                        </span>
                      </div>
                    )}

                    <div className="relative z-10 mt-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${getRoleBadgeStyle(
                          member.committee_role,
                        )}`}
                      >
                        <Award className="w-3 h-3" />
                        <span>{member.committee_role || "Member"}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between text-center bg-white">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#0B1B3D] leading-snug">
                        {member.name}
                      </h3>
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed flex items-start justify-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#0288D1] shrink-0 mt-0.5" />
                        <span>{formatDesignationLine(member)}</span>
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      MICM Management Committee
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* OFFICIAL MANDATE NOTE AT BOTTOM OF TABLE */}
          <div className="mt-8 bg-amber-50/90 border border-amber-200 border-l-4 border-l-amber-500 rounded-xl p-5 sm:p-6 shadow-2xs">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1">
                  Mandate of the Management Committee
                </h3>
                <p className="text-sm text-slate-800 leading-relaxed font-medium">
                  {MANAGEMENT_COMMITTEE_MANDATE_NOTE}
                </p>
              </div>
            </div>
          </div>

          {/* BOTTOM ACTION */}
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Statutory constitution under the National Council for Cooperative
              Training (NCCT), Ministry of Cooperation, Govt. of India.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1B3D] hover:bg-[#0288D1] text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to About</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
