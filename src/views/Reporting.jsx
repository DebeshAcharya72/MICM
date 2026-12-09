"use client";

import React, { useState } from "react";
import Link from "next/link";
import imageCompression from "browser-image-compression";
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Eye,
  Calendar,
  Hash,
  Send,
  Sparkles,
} from "lucide-react";
import { api } from "../services/api";

const DOCUMENT_FIELDS = [
  {
    key: "payment_slips",
    label: "1. Payment Slips",
    hint: "OJEE / Admission Fee Receipt Copy",
  },
  {
    key: "tenth_certificate",
    label: "2. 10th Certificate",
    hint: "HSC / Class 10 Pass Certificate",
  },
  {
    key: "tenth_marksheet",
    label: "3. 10th Marksheet",
    hint: "HSC / Class 10 Statement of Marks",
  },
  {
    key: "twelfth_certificate",
    label: "4. 12th Certificate",
    hint: "+2 / Higher Secondary Certificate",
  },
  {
    key: "twelfth_marksheet",
    label: "5. 12th Marksheet",
    hint: "+2 / Higher Secondary Marksheet",
  },
  {
    key: "graduation_certificate",
    label: "6. Graduation Certificate",
    hint: "Degree / Provisional Certificate",
  },
  {
    key: "graduation_marksheet",
    label: "7. Graduation Marksheet",
    hint: "Consolidated / Final Year Marksheet",
  },
  {
    key: "college_leaving_certificate",
    label: "8. College Leaving Certificate",
    hint: "Original CLC / Migration / Conduct Certificate",
  },
  {
    key: "entrance_exam_rank_card",
    label: "9. Entrance Exam Rank Card",
    hint: "OJEE / CAT / MAT / CMAT Rank Card",
  },
];

const INITIAL_DOCUMENTS = DOCUMENT_FIELDS.reduce((acc, field) => {
  acc[field.key] = "";
  return acc;
}, {});

export default function Reporting() {
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [admissionDate, setAdmissionDate] = useState("");
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);

  // Per-field UI state: { [key]: { status: 'idle'|'compressing'|'uploading'|'done'|'error', error?: string, sizeInfo?: string } }
  const [uploadStates, setUploadStates] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const uploadedCount = DOCUMENT_FIELDS.filter((f) =>
    Boolean(documents[f.key]),
  ).length;
  const isAnyUploading = Object.values(uploadStates).some(
    (s) => s?.status === "compressing" || s?.status === "uploading",
  );

  const handleFileChange = async (fieldKey, e) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    setSubmitError("");
    setUploadStates((prev) => ({
      ...prev,
      [fieldKey]: { status: "compressing", error: "" },
    }));

    try {
      let fileToUpload = rawFile;
      let sizeInfo = `${(rawFile.size / 1024).toFixed(0)} KB`;

      // Compress image before upload to save bandwidth
      if (rawFile.type && rawFile.type.startsWith("image/")) {
        const compressionOptions = {
          maxSizeMB: 0.75,
          maxWidthOrHeight: 1600,
          useWebWorker: true,
        };
        const compressedBlob = await imageCompression(
          rawFile,
          compressionOptions,
        );
        fileToUpload = new File([compressedBlob], rawFile.name, {
          type: compressedBlob.type || rawFile.type,
        });

        const origKB = (rawFile.size / 1024).toFixed(0);
        const compKB = (fileToUpload.size / 1024).toFixed(0);
        sizeInfo = `Compressed ${origKB} KB → ${compKB} KB`;
      }

      setUploadStates((prev) => ({
        ...prev,
        [fieldKey]: { status: "uploading", sizeInfo, error: "" },
      }));

      // Upload using existing api.uploadImage
      const uploadRes = await api.uploadImage(fileToUpload);
      if (!uploadRes || !uploadRes.url) {
        throw new Error("Upload succeeded but returned no URL.");
      }

      setDocuments((prev) => ({
        ...prev,
        [fieldKey]: uploadRes.url,
      }));

      setUploadStates((prev) => ({
        ...prev,
        [fieldKey]: { status: "done", sizeInfo, error: "" },
      }));
    } catch (err) {
      console.error(`Error uploading ${fieldKey}:`, err);
      setUploadStates((prev) => ({
        ...prev,
        [fieldKey]: {
          status: "error",
          error: err.message || "Failed to compress/upload file",
        },
      }));
    } finally {
      // Allow re-selecting same file if needed
      e.target.value = "";
    }
  };

  const handleRemoveDocument = (fieldKey) => {
    setDocuments((prev) => ({ ...prev, [fieldKey]: "" }));
    setUploadStates((prev) => ({ ...prev, [fieldKey]: { status: "idle" } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!registrationNumber.trim()) {
      setSubmitError("Please enter your Registration / Application Number.");
      return;
    }

    if (!admissionDate) {
      setSubmitError("Please select your Date of Admission.");
      return;
    }

    if (isAnyUploading) {
      setSubmitError("Please wait until all document uploads complete.");
      return;
    }

    const missing = DOCUMENT_FIELDS.filter((f) => !documents[f.key]);
    if (missing.length > 0) {
      setSubmitError(
        `Please upload all 9 required documents. Still missing: ${missing
          .map((m) => m.label)
          .join(", ")}`,
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.submitReport({
        registration_number: registrationNumber.trim(),
        admission_date: admissionDate,
        documents,
      });
      setSubmittedRecord(response);
    } catch (err) {
      setSubmitError(
        err.message || "Failed to submit reporting form. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setRegistrationNumber("");
    setAdmissionDate("");
    setDocuments(INITIAL_DOCUMENTS);
    setUploadStates({});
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
                <span>
                  Document Verification &amp; Admission Reporting Portal
                </span>
              </div>
              <h1 className="font-serif text-white text-3xl sm:text-4xl font-extrabold tracking-tight">
                Student Final Reporting &amp; Document Upload
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Newly admitted students must enter their registration details
                and upload clear scanned copies of all 9 academic &amp; fee
                documents. Images are automatically compressed in-browser before
                secure upload.
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-xs shrink-0">
              <div className="text-slate-300 font-semibold">
                Upload Progress
              </div>
              <div className="text-lg font-black text-[#FFC107] mt-0.5">
                {uploadedCount} / {DOCUMENT_FIELDS.length} Documents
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
              Reporting Documents Submitted!
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              All 9 academic and admission documents have been verified,
              uploaded, and recorded for Registration Number{" "}
              <strong className="text-[#0B1B3D]">
                {submittedRecord.registration_number || registrationNumber}
              </strong>
              .
            </p>

            <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">
                  Report Reference ID:
                </span>
                <span className="font-mono font-bold text-[#0B1B3D]">
                  #{submittedRecord.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">
                  Registration Number:
                </span>
                <span className="font-bold text-slate-800">
                  {submittedRecord.registration_number}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">
                  Date of Admission:
                </span>
                <span className="font-bold text-slate-800">
                  {admissionDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">
                  Documents Uploaded:
                </span>
                <span className="font-bold text-emerald-700">
                  9 / 9 Verified URLs Saved
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 bg-[#0288D1] hover:bg-[#0277bd] text-white font-bold rounded-lg text-xs transition-colors"
              >
                Submit Another Report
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
            {/* Band 1: Top Fields (Registration Number & Date of Admission) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0288D1] mb-4">
                <Sparkles className="w-4 h-4" />
                <span>Step 1 • Student Identification</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-[#0288D1]" />
                    <span>
                      Registration Number{" "}
                      <span className="text-red-600">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    required
                    value={registrationNumber}
                    onChange={(e) => setRegistrationNumber(e.target.value)}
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
                    value={admissionDate}
                    onChange={(e) => setAdmissionDate(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0288D1] focus:border-[#0288D1] outline-none font-semibold text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* Band 2: 9 Distinct Document Upload Boxes */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#0288D1]">
                    Step 2 • Mandatory Document Scans (Auto-Compressed)
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-[#0B1B3D] mt-1">
                    Upload All 9 Verification Documents
                  </h2>
                </div>
                <div className="text-xs font-bold px-3 py-1.5 rounded-lg bg-sky-50 text-[#0288D1] border border-sky-100">
                  {uploadedCount} of 9 Uploaded
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {DOCUMENT_FIELDS.map((field) => {
                  const url = documents[field.key];
                  const state = uploadStates[field.key] || { status: "idle" };
                  const isBusy =
                    state.status === "compressing" ||
                    state.status === "uploading";

                  return (
                    <div
                      key={field.key}
                      className={`rounded-xl border-2 p-4 transition-all flex flex-col justify-between ${
                        url
                          ? "border-emerald-300 bg-emerald-50/40"
                          : state.status === "error"
                            ? "border-red-300 bg-red-50/30"
                            : "border-dashed border-slate-300 bg-slate-50/60 hover:border-[#0288D1]"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-bold text-xs sm:text-sm text-[#0B1B3D]">
                            {field.label}{" "}
                            <span className="text-red-500">*</span>
                          </span>
                          {url && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mb-3">
                          {field.hint}
                        </p>
                      </div>

                      {/* Preview / Upload Control */}
                      {url ? (
                        <div className="space-y-2.5">
                          <div className="relative h-28 rounded-lg overflow-hidden border border-emerald-200 bg-white">
                            <img
                              src={url}
                              alt={field.label}
                              className="w-full h-full object-cover"
                            />
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="absolute bottom-1.5 right-1.5 bg-black/70 hover:bg-black text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              <span>View</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-emerald-700 font-semibold truncate max-w-[160px]">
                              {state.sizeInfo || "Uploaded"}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveDocument(field.key)}
                              className="text-red-600 hover:text-red-800 font-bold inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <label
                            className={`flex flex-col items-center justify-center py-5 px-3 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-sky-50/50 transition-colors ${
                              isBusy ? "opacity-70 pointer-events-none" : ""
                            }`}
                          >
                            {isBusy ? (
                              <>
                                <RefreshCw className="w-6 h-6 text-[#0288D1] animate-spin mb-1.5" />
                                <span className="text-xs font-bold text-[#0288D1]">
                                  {state.status === "compressing"
                                    ? "Compressing image..."
                                    : "Uploading to server..."}
                                </span>
                              </>
                            ) : (
                              <>
                                <UploadCloud className="w-6 h-6 text-[#0288D1] mb-1.5" />
                                <span className="text-xs font-bold text-slate-700">
                                  Choose Image Scan
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5">
                                  JPG / PNG / WebP (Auto-compressed)
                                </span>
                              </>
                            )}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              disabled={isBusy}
                              onChange={(e) => handleFileChange(field.key, e)}
                            />
                          </label>

                          {state.error && (
                            <p className="text-[11px] text-red-600 font-semibold mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{state.error}</span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Error Alert */}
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
                  Declaration
                </strong>
                I certify that all 9 uploaded documents belong to me and match
                the original records presented during admission verification.
              </div>

              <button
                type="submit"
                disabled={submitting || isAnyUploading}
                className="shrink-0 w-full sm:w-auto px-7 py-3.5 bg-[#0B1B3D] hover:bg-slate-900 text-[#FFC107] font-extrabold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md border border-amber-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-transform hover:scale-102"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Submitting Report...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Reporting Documents</span>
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
