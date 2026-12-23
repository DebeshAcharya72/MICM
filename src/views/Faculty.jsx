"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight,
  GraduationCap,
  Award,
  BookOpen,
  Users,
  Briefcase,
  Phone,
  Calendar,
  UserCheck,
  Building2,
} from "lucide-react";
import { facultyData } from "@/data/facultyData";
import { nonTeachingData } from "@/data/nonTeachingData";
import { api } from "@/services/api";
import FacultyCard from "@/components/FacultyCard";

function NonTeachingCard({ member }) {
  const getInitials = (name) => {
    if (!name) return "NT";
    const parts = String(name)
      .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.|Shri|Smt\.)\s*/i, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return parts[0] ? parts[0].slice(0, 2).toUpperCase() : "NT";
  };

  const categoryLabel =
    member.department === "Admin and Library Staff"
      ? "Admin & Library"
      : member.department || "Non-Teaching Staff";

  const isRegular =
    String(member.appointment_type || "").toLowerCase() === "regular";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Unified Portrait / Monogram Header matching Teaching FacultyCard */}
      <div className="relative h-64 bg-gradient-to-br from-slate-900 via-brand-navy to-slate-950 flex flex-col items-center justify-center p-6 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

        {member.image_url ? (
          <div className="relative z-10 w-28 h-28 rounded-full border-3 border-amber-400 p-1 bg-white shadow-xl group-hover:scale-105 transition-transform duration-300 overflow-hidden">
            <img
              src={member.image_url}
              alt={member.name}
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                e.target.style.display = "none";
                if (e.target.nextSibling)
                  e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              style={{ display: "none" }}
              className="w-full h-full rounded-full bg-slate-800 text-amber-300 flex items-center justify-center font-serif font-black text-xl"
            >
              {getInitials(member.name)}
            </div>
            <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-brand-yellow text-brand-navy flex items-center justify-center shadow">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
        ) : (
          <div className="relative z-10 w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border-2 border-brand-yellow/60 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <span className="font-serif font-black text-2xl text-brand-yellow tracking-wider">
              {getInitials(member.name)}
            </span>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand-yellow text-brand-navy flex items-center justify-center shadow">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Appointment Type Badge (Top Right) */}
        {member.appointment_type && (
          <div
            className={`absolute top-4 right-4 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 ${
              isRegular
                ? "bg-emerald-400 text-slate-950"
                : "bg-brand-yellow/90 text-brand-navy"
            }`}
          >
            <UserCheck className="w-3 h-3" />
            <span>{member.appointment_type}</span>
          </div>
        )}

        <div className="absolute bottom-3 left-4 right-4 text-center">
          <span className="text-[11px] text-slate-300 font-medium tracking-wide">
            Madhusudan Institute of Co-operative Management
          </span>
        </div>
      </div>

      {/* Unified Card Body */}
      <div className="p-6 text-center flex-1 flex flex-col justify-between bg-white">
        <div>
          <h3 className="font-serif text-xl font-bold text-brand-slate group-hover:text-brand-navy transition-colors">
            {member.name}
          </h3>

          <div className="mt-1.5 inline-block px-3 py-1 bg-brand-yellow/15 text-brand-navy rounded-full text-xs font-bold border border-brand-yellow/30">
            {member.designation || "Staff Member"}
          </div>

          <p className="mt-3 text-xs text-brand-body leading-relaxed flex items-center justify-center gap-1.5 font-semibold">
            <Building2 className="w-3.5 h-3.5 text-[#0288D1] shrink-0" />
            <span>{categoryLabel}</span>
          </p>

          <div className="mt-3 text-xs text-slate-600 bg-slate-50 py-2.5 px-3 rounded-lg border border-slate-100 space-y-1.5 text-left">
            {/* {member.father_name && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 font-semibold">
                  Father&apos;s Name:
                </span>
                <span className="font-medium text-slate-800 text-right">
                  {member.father_name}
                </span>
              </div>
            )} */}

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400 font-semibold">Appointment:</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  isRegular
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-amber-50 text-amber-800 border-amber-200"
                }`}
              >
                {member.appointment_type || "Regular"}
              </span>
            </div>

            {/* {(member.mobile_no || member.phone) && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#0288D1]" />
                  <span>Mobile:</span>
                </span>
                <a
                  href={`tel:${member.mobile_no || member.phone}`}
                  className="font-mono font-bold text-[#0B1B3D] hover:text-[#0288D1] transition-colors"
                >
                  {member.mobile_no || member.phone}
                </a>
              </div>
            )}

            {member.dob && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-500" />
                  <span>DOB:</span>
                </span>
                <span className="font-mono font-medium text-slate-700">
                  {member.dob}
                </span>
              </div>
            )} */}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-medium uppercase tracking-wider text-slate-500">
            Non-Teaching Staff
          </span>
          <span className="text-brand-navy font-semibold">MICM BBSR</span>
        </div>
      </div>
    </div>
  );
}

export default function Faculty() {
  const [teachingStaff, setTeachingStaff] = useState(facultyData);
  const [nonTeachingStaff, setNonTeachingStaff] = useState(nonTeachingData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getFaculty()
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) {
          const teaching = res.filter((f) => f.staff_type !== "non_teaching");
          const nonTeaching = res.filter(
            (f) => f.staff_type === "non_teaching",
          );

          setTeachingStaff(teaching.length > 0 ? teaching : facultyData);
          setNonTeachingStaff(
            nonTeaching.length > 0 ? nonTeaching : nonTeachingData,
          );
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const technicalStaff = nonTeachingStaff.filter((s) =>
    String(s.department || "")
      .toLowerCase()
      .includes("technical"),
  );
  const adminLibraryStaff = nonTeachingStaff.filter(
    (s) =>
      !String(s.department || "")
        .toLowerCase()
        .includes("technical"),
  );

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative py-20 sm:py-24 bg-brand-navy text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6">
            <Link
              href="/"
              className="hover:text-brand-yellow transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-yellow">Our Employees</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-brand-yellow mb-4">
              <Users className="w-3.5 h-3.5" />
              <span>Teaching &amp; Non-Teaching Cadre</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-white font-bold leading-tight">
              Our Employees
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed font-sans">
              Dedicated faculty mentors, technical specialists, library staff,
              and administrative personnel powering academic excellence and
              cooperative management training at MICM Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: TEACHING STAFF (FACULTY) */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#0288D1] bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Academic Wing</span>
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-[#0B1B3D] mt-2">
                Teaching Staff
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Distinguished faculty members leading MBA, HDCM, cooperative
                governance research, and national training mandates.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
              {teachingStaff.length} Teaching Faculty
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-2xl h-96 animate-pulse border border-slate-200"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teachingStaff.map((member) => (
                <FacultyCard key={member.id || member.name} member={member} />
              ))}
            </div>
          )}

          {/* Institutional Academic Ethos Banner */}
          {/* <div className="mt-14 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
                  <Award className="w-4 h-4" />
                  <span>NCCT Academic Excellence</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-slate">
                  National Mandate &amp; Academic Mentorship
                </h3>
                <p className="mt-4 text-sm text-brand-body leading-relaxed">
                  Under the guidance of the Director and experienced NCCT faculty fellows, MICM
                  Bhubaneswar balances university-affiliated MBA instruction with specialized
                  cooperative research and practitioner-led MDPs for banking officials across India.
                </p>
              </div>
              <div className="bg-brand-navy rounded-2xl p-6 text-white text-center">
                <BookOpen className="w-8 h-8 text-brand-yellow mx-auto mb-3" />
                <div className="font-serif text-2xl font-bold text-white">50+ Years</div>
                <div className="text-xs text-slate-300 mt-1">
                  Combined Cooperative Sector Training &amp; Research Experience
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-brand-yellow text-brand-navy rounded-lg font-bold text-xs shadow hover:bg-amber-400 transition-colors"
                >
                  Academic Enquiries
                </Link>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* SECTION 2: NON-TEACHING STAFF (UNIFIED CARD LAYOUT) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Support &amp; Administration</span>
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-[#0B1B3D] mt-2">
                Non-Teaching Staff (Technical, Admin &amp; Library)
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Technical, workshop, library, and office support staff
                sustaining day-to-day campus operations and academic services.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
              {nonTeachingStaff.length} Non-Teaching Personnel
            </span>
          </div>

          {/* 2A: TECHNICAL STAFF CARDS */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B3D] flex items-center gap-2">
                <span className="w-2.5 h-6 rounded bg-[#0288D1]" />
                <span>Technical Staff</span>
              </h3>
              <span className="text-xs font-bold text-slate-500">
                {technicalStaff.length} Members
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technicalStaff.map((member, idx) => (
                <NonTeachingCard
                  key={member.id || `tech-${idx}`}
                  member={member}
                />
              ))}
            </div>
          </div>

          {/* 2B: ADMIN & LIBRARY CARDS */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B3D] flex items-center gap-2">
                <span className="w-2.5 h-6 rounded bg-amber-500" />
                <span>Admin &amp; Library</span>
              </h3>
              <span className="text-xs font-bold text-slate-500">
                {adminLibraryStaff.length} Members
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {adminLibraryStaff.map((member, idx) => (
                <NonTeachingCard
                  key={member.id || `adm-${idx}`}
                  member={member}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
