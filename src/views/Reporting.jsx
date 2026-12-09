"use client";

import React, { useState } from "react";
import Link from "next/link";
import imageCompression from "browser-image-compression";
import {
  User,
  Mail,
  MapPin,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Calendar,
  Hash,
  Send,
  Sparkles,
  FileCheck2,
} from "lucide-react";
import { api } from "../services/api";

const DOCUMENT_FIELDS = [
  {
    key: "payment_slips",
    label: "1. Payment Slips",
    hint: "OJEE / Admission Fee Receipt Copy",
  },
  {
    key: "10th_cert",
    label: "2. 10th Certificate",
    hint: "HSC / Class 10 Pass Certificate",
  },
  {
    key: "10th_marksheet",
    label: "3. 10th Marksheet",
    hint: "HSC / Class 10 Statement of Marks",
  },
  {
    key: "12th_cert",
    label: "4. 12th Certificate",
    hint: "+2 / Higher Secondary Certificate",
  },
  {
    key: "12th_marksheet",
    label: "5. 12th Marksheet",
    hint: "+2 / Higher Secondary Marksheet",
  },
  {
    key: "grad_cert",
    label: "6. Graduation Certificate",
    hint: "Degree / Provisional Certificate",
  },
  {
    key: "grad_marksheet",
    label: "7. Graduation Marksheet",
    hint: "Consolidated / Final Year Marksheet",
  },
  {
    key: "lc",
    label: "8. College Leaving Certificate",
    hint: "Original CLC / Migration / Conduct Certificate",
  },
  {
    key: "rank_card",
    label: "9. Entrance Exam Rank Card",
    hint: "OJEE / CAT / MAT / CMAT Rank Card",
  },
];

export default function Reporting() {
  // Personal & Academic Details State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    father_name: "",
    permanent_address: "",
    current_address: "",
    registration_number: "",
    admission_date: "",
  });
  const [sameAsPermanent, setSameAsPermanent] = useState(false);

  // Selected local File objects & local object-URL previews
  const [selectedFiles, setSelectedFiles] = useState({});
  const [previews, setPreviews] = useState({});
  // Cached uploaded URLs so partial retries don't re-upload completed files
  const [uploadedUrls, setUploadedUrls] = useState({});

  const [submitting, setSubmitting] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const selectedCount = DOCUMENT_FIELDS.filter(
    (f) => Boolean(selectedFiles[f.key] || uploadedUrls[f.key])
  ).length;

  const handleFieldChange = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "permanent_address" && sameAsPermanent) {
        next.current_address = value;
      }
      return next;
    });
  };

  const handleSameAddressToggle = (checked) => {
    setSameAsPermanent(checked);
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        current_address: prev.permanent_address,
      }));
    }
  };

  const handleSelectFile = (fieldKey, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSubmitError("");
    // Revoke previous preview URL if any
    if (previews[fieldKey]) {
      URL.revokeObjectURL(previews[fieldKey]);
    }

    const previewUrl = URL.createObjectURL(file);
    setSelectedFiles((prev) => ({ ...prev, [fieldKey]: file }));
    setPreviews((prev) => ({ ...prev, [fieldKey]: previewUrl }));
    // Clear previously cached URL if the user picked a new file
    setUploadedUrls((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });

    e.target.value = "";
  };

  const handleRemoveFile = (fieldKey) => {
    if (previews[fieldKey]) {
      URL.revokeObjectURL(previews[fieldKey]);
    }
    setSelectedFiles((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
    setPreviews((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
    setUploadedUrls((prev) => {
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const requiredTextFields = [
      { key: "name", label: "Full Name" },
      { key: "email", label: "Email ID" },
      { key: "father_name", label: "Father's Name" },
      { key: "permanent_address", label: "Permanent Address" },
      { key: "current_address", label: "Current Address" },
      { key: "registration_number", label: "Registration Number" },
      { key: "admission_date", label: "Date of Admission" },
    ];

    for (const f of requiredTextFields) {
      if (!String(formData[f.key] || "").trim()) {
        setSubmitError(`Please enter ${f.label}.`);
        return;
      }
    }

    const missingDocs = DOCUMENT_FIELDS.filter(
      (f) => !selectedFiles[f.key] && !uploadedUrls[f.key]
    );
    if (missingDocs.length > 0) {
      setSubmitError(
        `Please select all 9 required documents before submitting. Missing: ${missingDocs
          .map((m) => m.label)
          .join(", ")}`
      );
      return;
    }

    setSubmitting(true);
    try {
      const collectedUrls = { ...uploadedUrls };

      // Compress and upload each selected file sequentially with live progress
      for (let i = 0; i < DOCUMENT_FIELDS.length; i++) {
        const field = DOCUMENT_FIELDS[i];
        if (collectedUrls[field.key]) {
          continue;
        }

        const rawFile = selectedFiles[field.key];
        setProgressText(
          `Compressing & uploading ${i + 1}/${DOCUMENT_FIELDS.length}: ${field.label}...`
        );

        let fileToUpload = rawFile;
        if (rawFile.type && rawFile.type.startsWith("image/")) {
          const compressedBlob = await imageCompression(rawFile, {
            maxSizeMB: 0.75,
            maxWidthOrHeight: 1600,
            useWebWorker: true,
          });
          fileToUpload = new File([compressedBlob], rawFile.name, {
            type: compressedBlob.type || rawFile.type,
          });
        }

        const uploadRes = await api.uploadImage(fileToUpload);
        if (!uploadRes || !uploadRes.url) {
          throw new Error(`Upload failed for ${field.label}`);
        }

        collectedUrls[field.key] = uploadRes.url;
        setUploadedUrls((prev) => ({ ...prev, [field.key]: uploadRes.url }));
      }

      setProgressText("Saving student reporting profile & document URLs...");

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        father_name: formData.father_name.trim(),
        permanent_address: formData.permanent_address.trim(),
        current_address: formData.current_address.trim(),
        registration_number: formData.registration_number.trim(),
        admission_date: formData.admission_date,
        documents: collectedUrls,
      };

      const response = await api.submitStudentReport(payload);
      setSubmittedRecord(response);
    } catch (err) {
      console.error("Student reporting submission failed:", err);
      setSubmitError(
        err.message ||
          "Failed to upload documents or submit form. Please try again."
      );
    } finally {
      setSubmitting(false);
      setProgressText("");
    }
  };

  const handleReset = () => {
    Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    setFormData({
      name: "",
      email: "",
      father_name: "",
      permanent_address: "",
      current_address: "",
      registration_number: "",
      admission_date: "",
    });
    setSameAsPermanent(false);
    setSelectedFiles({});
    setPreviews({});
    setUploadedUrls({});
    setSubmitError("");
    setSubmittedRecord(null);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <section className="bg-[#0B1B3D] text-white py-14 border-b-4 border-[#FFC107]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-4">
            <Link href="/" className="hover:text-[#FFC107] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Student Life</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#FFC107]">Student Reporting</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-amber-300 mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>Document Verification &amp; Admission Reporting Portal</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">
                Student Final Reporting &amp; Document Upload
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Complete your personal and academic reporting details and attach all 9 verification documents. Images are compressed automatically before upload when you submit.
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-xs shrink-0">
              <div className="text-slate-300 font-semibold">Documents Ready</div>
              <div className="text-lg font-black text-[#FFC107] mt-0.5">
                {selectedCount} / {DOCUMENT_FIELDS.length} Selected
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          MAIN FORM CONTENT
      ======================================================== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {submittedRecord ? (
          <div className="bg-white rounded-2xl border-2 border-emerald-400 shadow-lg p-8 text-center max-w-2xl mx-auto my-8">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0B1B3D]">
              Student Reporting Submitted!
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Thank you, <strong className="text-[#0B1B3D]">{formData.name}</strong>. Your personal details and all 9 verification documents have been compressed, uploaded, and recorded for Registration Number{" "}
              <strong className="text-[#0B1B3D]">
                {submittedRecord.registration_number || formData.registration_number}
              </strong>
              .
            </p>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Report Reference ID:</span>
                <span className="font-mono font-bold text-[#0B1B3D]">
                  #{submittedRecord.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Student Name:</span>
                <span className="font-bold text-slate-800">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Registration Number:</span>
                <span className="font-bold text-slate-800">
                  {submittedRecord.registration_number || formData.registration_number}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Date of Admission:</span>
                <span className="font-bold text-slate-800">{formData.admission_date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Status:</span>
                <span className="font-bold text-amber-700">Pending Verification</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 bg-[#0288D1] hover:bg-[#0277bd] text-white font-bold rounded-lg text-xs transition-colors"
              >
                Submit Another Student Report
              </button>
              <Link
                href="/"
                className="px-5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs transition-colors"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* SECTION 1: PERSONAL DETAILS */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0288D1] mb-4">
                <User className="w-4 h-4" />
                <span>Step 1 • Personal Details</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    placeholder="e.g. Subhashree Nayak"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>
                      Email ID <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    placeholder="e.g. student@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Father&apos;s Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.father_name}
                    onChange={(e) =>
                      handleFieldChange("father_name", e.target.value)
                    }
                    placeholder="e.g. Ramesh Chandra Nayak"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>
                      Permanent Address <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.permanent_address}
                    onChange={(e) =>
                      handleFieldChange("permanent_address", e.target.value)
                    }
                    placeholder="House No., Street, Village/Town, District, State, PIN"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none text-slate-900"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0288D1]" />
                      <span>
                        Current Address <span className="text-red-600">*</span>
                      </span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0288D1] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsPermanent}
                        onChange={(e) =>
                          handleSameAddressToggle(e.target.checked)
                        }
                        className="rounded text-[#0288D1]"
                      />
                      <span>Same as Permanent</span>
                    </label>
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={formData.current_address}
                    onChange={(e) => {
                      setSameAsPermanent(false);
                      handleFieldChange("current_address", e.target.value);
                    }}
                    placeholder="Hostel / Local Bhubaneswar Address or Correspondence Address"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 2: ACADEMIC DETAILS */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0288D1] mb-4">
                <Sparkles className="w-4 h-4" />
                <span>Step 2 • Academic Details</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>
                      Registration Number <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.registration_number}
                    onChange={(e) =>
                      handleFieldChange("registration_number", e.target.value)
                    }
                    placeholder="e.g. MICM-2026-0412 or OJEE Roll No."
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none font-semibold text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>
                      Date of Admission <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.admission_date}
                    onChange={(e) =>
                      handleFieldChange("admission_date", e.target.value)
                    }
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none font-semibold text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 3: 9 DISTINCT DOCUMENT UPLOAD BOXES */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#0288D1] flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4" />
                    <span>Step 3 • Mandatory Document Scans</span>
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-[#0B1B3D] mt-1">
                    Select All 9 Verification Documents
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Images are automatically compressed using browser-image-compression before uploading on form submission.
                  </p>
                </div>
                <div className="text-xs font-bold px-3 py-1.5 rounded-lg bg-sky-50 text-[#0288D1] border border-sky-100 shrink-0">
                  {selectedCount} of 9 Selected
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {DOCUMENT_FIELDS.map((field) => {
                  const file = selectedFiles[field.key];
                  const preview = previews[field.key];
                  const cachedUrl = uploadedUrls[field.key];
                  const hasSelection = Boolean(file || cachedUrl);

                  return (
                    <div
                      key={field.key}
                      className={`rounded-xl border-2 p-4 transition-all flex flex-col justify-between ${
                        hasSelection
                          ? "border-emerald-300 bg-emerald-50/40"
                          : "border-dashed border-slate-300 bg-slate-50/60 hover:border-[#0288D1]"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-bold text-xs sm:text-sm text-[#0B1B3D]">
                            {field.label} <span className="text-red-500">*</span>
                          </span>
                          {hasSelection && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mb-3">
                          {field.hint}
                        </p>
                      </div>

                      {hasSelection ? (
                        <div className="space-y-2">
                          <div className="relative h-28 rounded-lg overflow-hidden border border-emerald-200 bg-white">
                            <img
                              src={preview || cachedUrl}
                              alt={field.label}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-emerald-700 font-semibold truncate max-w-[160px]">
                              {file
                                ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)`
                                : "Ready"}
                            </span>
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() => handleRemoveFile(field.key)}
                              className="text-red-600 hover:text-red-800 font-bold inline-flex items-center gap-1 disabled:opacity-40"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label
                          className={`flex flex-col items-center justify-center py-5 px-3 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-sky-50/50 transition-colors ${
                            submitting ? "opacity-60 pointer-events-none" : ""
                          }`}
                        >
                          <UploadCloud className="w-6 h-6 text-[#0288D1] mb-1.5" />
                          <span className="text-xs font-bold text-slate-700">
                            Choose Document Image
                          </span>
                          <span className="text-[10px] text-slate-400 mt-0.5">
                            JPG / PNG / WebP
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={submitting}
                            onChange={(e) => handleSelectFile(field.key, e)}
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progress / Error Alerts */}
            {submitting && progressText && (
              <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-[#0B1B3D] text-xs sm:text-sm font-bold flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-[#0288D1] animate-spin shrink-0" />
                <span>{progressText}</span>
              </div>
            )}

            {submitError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-semibold flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Submit Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="text-xs text-slate-600">
                <strong className="text-[#0B1B3D] block text-sm">
                  Student Declaration
                </strong>
                I certify that all entered personal details and all 9 attached documents are authentic and belong to me.
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="shrink-0 w-full sm:w-auto px-7 py-3.5 bg-[#0B1B3D] hover:bg-slate-900 text-[#FFC107] font-extrabold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md border border-amber-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-transform hover:scale-102"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Uploading &amp; Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Reporting Form</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
