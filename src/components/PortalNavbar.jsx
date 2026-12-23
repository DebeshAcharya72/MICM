"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, FileText, Lock } from "lucide-react";

export default function PortalNavbar() {
  const pathname = usePathname() || "/";

  // Desktop Dropdown States
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [academicsDropdownOpen, setAcademicsDropdownOpen] = useState(false);
  const [trainingDropdownOpen, setTrainingDropdownOpen] = useState(false);
  const [studentLifeDropdownOpen, setStudentLifeDropdownOpen] = useState(false);

  // Mobile Drawer & Collapsible States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const [mobileTrainingOpen, setMobileTrainingOpen] = useState(false);
  const [mobileStudentLifeOpen, setMobileStudentLifeOpen] = useState(false);

  // Active Route Checks
  const isAboutActive =
    pathname.startsWith("/about") ||
    pathname.startsWith("/collaboration") ||
    pathname.startsWith("/mous") ||
    pathname.startsWith("/directors-desk");

  const isCommitteeActive = pathname.startsWith("/management-committee");

  const isAdmissionsActive =
    pathname.startsWith("/apply") || pathname.startsWith("/admission-faqs");

  const isAcademicsActive =
    pathname.startsWith("/academics") || pathname.startsWith("/programmes");

  const isTrainingActive =
    pathname.startsWith("/training") ||
    pathname.startsWith("/cooperative-training");

  const isEmployeesActive =
    pathname.startsWith("/faculty") || pathname.startsWith("/employees");
  const isFacilitiesActive = pathname.startsWith("/facilities");

  const isStudentLifeActive =
    pathname.startsWith("/placements") ||
    pathname.startsWith("/campus-events") ||
    pathname.startsWith("/student-life");

  const isGalleryActive = pathname.startsWith("/gallery");
  const isAlumniActive = pathname.startsWith("/alumni");
  const isCareersActive = pathname.startsWith("/careers");
  const isContactActive = pathname.startsWith("/contact");

  const navItemClass = (active) =>
    `px-2 xl:px-2.5 py-2.5 text-[11px] xl:text-xs font-bold tracking-tight transition-colors whitespace-nowrap block ${
      active
        ? "bg-[#0288D1] text-white shadow-xs"
        : "text-slate-800 hover:bg-[#e2e8f0] hover:text-[#0288D1]"
    }`;

  const dropdownTriggerClass = (active) =>
    `px-2 xl:px-2.5 py-2.5 text-[11px] xl:text-xs font-bold tracking-tight flex items-center gap-1 transition-colors whitespace-nowrap ${
      active
        ? "bg-[#0288D1] text-white shadow-xs"
        : "text-slate-800 hover:bg-[#e2e8f0] hover:text-[#0288D1]"
    }`;

  return (
    <nav className="w-full bg-[#f8fafc] border-y border-slate-300 shadow-xs sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* ========================================================
              DESKTOP NAVIGATION
          ======================================================== */}
          <div className="hidden lg:flex items-center flex-wrap">
            {/* 1. Home */}
            <Link href="/" className={navItemClass(pathname === "/")}>
              Home
            </Link>

            {/* 2. About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAboutDropdownOpen(true)}
              onMouseLeave={() => setAboutDropdownOpen(false)}
            >
              <button
                type="button"
                className={dropdownTriggerClass(isAboutActive)}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {aboutDropdownOpen && (
                <div className="absolute left-0 top-full w-52 bg-white border border-slate-300 shadow-xl py-1 z-50 text-xs rounded-b-md">
                  <Link
                    href="/about#history"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    History
                  </Link>
                  <Link
                    href="/about#vision"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Vision
                  </Link>
                  <Link
                    href="/about#director"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Director
                  </Link>
                  <Link
                    href="/collaboration/mous"
                    onClick={() => setAboutDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white transition-colors"
                  >
                    MoUs
                  </Link>
                </div>
              )}
            </div>

            {/* Management Committee (Top-Level Tab) */}
            <Link
              href="/management-committee"
              className={navItemClass(isCommitteeActive)}
            >
              Management Committee
            </Link>

            {/* 3. Admissions */}
            <Link href="/apply" className={navItemClass(isAdmissionsActive)}>
              Admissions
            </Link>

            {/* 4. Academics Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAcademicsDropdownOpen(true)}
              onMouseLeave={() => setAcademicsDropdownOpen(false)}
            >
              <button
                type="button"
                className={dropdownTriggerClass(isAcademicsActive)}
              >
                <span>Academics</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {academicsDropdownOpen && (
                <div className="absolute left-0 top-full w-56 bg-white border border-slate-300 shadow-xl py-1 z-50 text-xs rounded-b-md">
                  <Link
                    href="/academics/mba"
                    onClick={() => setAcademicsDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors font-semibold"
                  >
                    <span className="notranslate">MBA</span> Programme
                  </Link>
                  <Link
                    href="/academics/hdcm"
                    onClick={() => setAcademicsDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white transition-colors font-semibold"
                  >
                    <span className="notranslate">HDCM</span> Programme
                  </Link>
                </div>
              )}
            </div>

            {/* 5. Training Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setTrainingDropdownOpen(true)}
              onMouseLeave={() => setTrainingDropdownOpen(false)}
            >
              <button
                type="button"
                className={dropdownTriggerClass(isTrainingActive)}
              >
                <span>Training</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {trainingDropdownOpen && (
                <div className="absolute left-0 top-full w-60 bg-white border border-slate-300 shadow-xl py-1 z-50 text-xs rounded-b-md">
                  <Link
                    href="/training/cooperative"
                    onClick={() => setTrainingDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Cooperative Training
                  </Link>
                  <Link
                    href="/training/dairy"
                    onClick={() => setTrainingDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Dairy Training
                  </Link>
                  <Link
                    href="/training/fishery"
                    onClick={() => setTrainingDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Fishery Training
                  </Link>
                  <Link
                    href="/training/dgr"
                    onClick={() => setTrainingDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    <span className="notranslate">DGR</span> Programmes
                  </Link>
                  <Link
                    href="/training/pmfby"
                    onClick={() => setTrainingDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white transition-colors"
                  >
                    <span className="notranslate">PMFBY</span> Training
                  </Link>
                </div>
              )}
            </div>

            {/* 6. Employees */}
            <Link href="/faculty" className={navItemClass(isEmployeesActive)}>
              Employees
            </Link>

            {/* 7. Facilities */}
            <Link
              href="/facilities"
              className={navItemClass(isFacilitiesActive)}
            >
              Facilities
            </Link>

            {/* 8. Student Life Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setStudentLifeDropdownOpen(true)}
              onMouseLeave={() => setStudentLifeDropdownOpen(false)}
            >
              <button
                type="button"
                className={dropdownTriggerClass(isStudentLifeActive)}
              >
                <span>Student Life</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </button>

              {studentLifeDropdownOpen && (
                <div className="absolute left-0 top-full w-56 bg-white border border-slate-300 shadow-xl py-1 z-50 text-xs rounded-b-md">
                  <Link
                    href="/placements"
                    onClick={() => setStudentLifeDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Placements
                  </Link>
                  <Link
                    href="/campus-events"
                    onClick={() => setStudentLifeDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white border-b border-slate-100 transition-colors"
                  >
                    Campus Events
                  </Link>
                  <Link
                    href="/student-life/reporting"
                    onClick={() => setStudentLifeDropdownOpen(false)}
                    className="block px-4 py-2 text-slate-700 hover:bg-[#0288D1] hover:text-white transition-colors font-semibold"
                  >
                    Student Reporting
                  </Link>
                </div>
              )}
            </div>

            {/* 9. Gallery */}
            <Link href="/gallery" className={navItemClass(isGalleryActive)}>
              Gallery
            </Link>

            {/* 10. Alumni */}
            <Link href="/alumni" className={navItemClass(isAlumniActive)}>
              Alumni
            </Link>

            {/* 11. Careers */}
            <Link href="/careers" className={navItemClass(isCareersActive)}>
              Careers
            </Link>

            {/* 12. Contact */}
            <Link href="/contact" className={navItemClass(isContactActive)}>
              Contact
            </Link>
          </div>

          {/* Right Action: Apply Online & Admin CMS Link */}
          <div className="hidden lg:flex items-center gap-1.5 py-1.5 shrink-0">
            <Link
              href="/apply-online"
              className="bg-[#FFC107] hover:bg-amber-400 text-[#0B1B3D] text-[11px] xl:text-xs font-extrabold px-3 py-1.5 rounded shadow-xs flex items-center gap-1 transition-transform hover:scale-102 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Apply Online</span>
            </Link>

            <Link
              href="/admin"
              title="Admin Portal CMS"
              className="p-1.5 text-slate-500 hover:text-[#0288D1] hover:bg-slate-200 rounded transition-colors"
            >
              <Lock className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Header Toggle */}
          <div className="lg:hidden flex items-center justify-between w-full py-2.5">
            <span className="font-extrabold text-xs text-[#0B1B3D] tracking-wider uppercase">
              MICM Menu
            </span>
            <div className="flex items-center gap-2">
              <Link
                href="/apply"
                className="bg-[#FFC107] text-[#0B1B3D] text-[11px] font-bold px-2.5 py-1 rounded"
              >
                Apply
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-slate-800 hover:bg-slate-200 rounded"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          MOBILE COLLAPSIBLE MENU
      ======================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-300 px-4 pt-2 pb-6 space-y-1 text-sm shadow-xl max-h-[80vh] overflow-y-auto">
          {/* 1. Home */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Home
          </Link>

          {/* 2. About Us Collapsible */}
          <div className="border-b border-slate-100 pb-1">
            <button
              type="button"
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="w-full flex items-center justify-between py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded text-left"
            >
              <span>About Us</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileAboutOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileAboutOpen && (
              <div className="pl-5 pr-2 py-1 space-y-1 bg-slate-50 rounded mb-1 text-xs">
                <Link
                  href="/about#history"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  History
                </Link>
                <Link
                  href="/about#vision"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Vision
                </Link>
                <Link
                  href="/about#director"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Director
                </Link>
                <Link
                  href="/collaboration/mous"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  MoUs
                </Link>
              </div>
            )}
          </div>

          {/* Management Committee (Top-Level Tab) */}
          <Link
            href="/management-committee"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Management Committee
          </Link>

          {/* 3. Admissions */}
          <Link
            href="/apply"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Admissions
          </Link>

          {/* 4. Academics Collapsible */}
          <div className="border-b border-slate-100 pb-1">
            <button
              type="button"
              onClick={() => setMobileAcademicsOpen(!mobileAcademicsOpen)}
              className="w-full flex items-center justify-between py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded text-left"
            >
              <span>Academics</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileAcademicsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileAcademicsOpen && (
              <div className="pl-5 pr-2 py-1 space-y-1 bg-slate-50 rounded mb-1 text-xs">
                <Link
                  href="/academics/mba"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1] font-semibold"
                >
                  <span className="notranslate">MBA</span> Programme
                </Link>
                <Link
                  href="/academics/hdcm"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1] font-semibold"
                >
                  <span className="notranslate">HDCM</span> Programme
                </Link>
              </div>
            )}
          </div>

          {/* 5. Training Collapsible */}
          <div className="border-b border-slate-100 pb-1">
            <button
              type="button"
              onClick={() => setMobileTrainingOpen(!mobileTrainingOpen)}
              className="w-full flex items-center justify-between py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded text-left"
            >
              <span>Training</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileTrainingOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileTrainingOpen && (
              <div className="pl-5 pr-2 py-1 space-y-1 bg-slate-50 rounded mb-1 text-xs">
                <Link
                  href="/training/cooperative"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Cooperative Training
                </Link>
                <Link
                  href="/training/dairy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Dairy Training
                </Link>
                <Link
                  href="/training/fishery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Fishery Training
                </Link>
                <Link
                  href="/training/dgr"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  <span className="notranslate">DGR</span> Programmes
                </Link>
                <Link
                  href="/training/pmfby"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  <span className="notranslate">PMFBY</span> Training
                </Link>
              </div>
            )}
          </div>

          {/* 6. Employees */}
          <Link
            href="/faculty"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Employees
          </Link>

          {/* 7. Facilities */}
          <Link
            href="/facilities"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Facilities
          </Link>

          {/* 8. Student Life Collapsible */}
          <div className="border-b border-slate-100 pb-1">
            <button
              type="button"
              onClick={() => setMobileStudentLifeOpen(!mobileStudentLifeOpen)}
              className="w-full flex items-center justify-between py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded text-left"
            >
              <span>Student Life</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileStudentLifeOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileStudentLifeOpen && (
              <div className="pl-5 pr-2 py-1 space-y-1 bg-slate-50 rounded mb-1 text-xs">
                <Link
                  href="/placements"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Placements
                </Link>
                <Link
                  href="/campus-events"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1]"
                >
                  Campus Events
                </Link>
                <Link
                  href="/student-life/reporting"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 px-2 text-slate-700 hover:text-[#0288D1] font-semibold"
                >
                  Student Reporting
                </Link>
              </div>
            )}
          </div>

          {/* 9. Gallery */}
          <Link
            href="/gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Gallery
          </Link>

          {/* 10. Alumni */}
          <Link
            href="/alumni"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Alumni
          </Link>

          {/* 11. Careers */}
          <Link
            href="/careers"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Careers
          </Link>

          {/* 12. Contact */}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 text-slate-800 font-bold hover:bg-slate-100 rounded"
          >
            Contact
          </Link>

          {/* Admin CMS Portal Link */}
          <div className="pt-2 border-t border-slate-200">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 text-[#0288D1] font-bold hover:bg-sky-50 rounded"
            >
              🔒 Admin CMS Portal
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
