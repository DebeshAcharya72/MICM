'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  MapPin,
  Calendar,
  Building2,
  CheckCircle2,
  Send,
  UploadCloud,
  X,
  FileText,
  Clock,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { api } from '../services/api';

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Application Modal State
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '',
    resume_url: '',
    cover_letter: '',
  });
  const [resumeName, setResumeName] = useState('');
  const [uploadingResume, setUploadingResume] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedJobTitle, setSubmittedJobTitle] = useState('');

  useEffect(() => {
    let isMounted = true;
    async function loadJobs() {
      try {
        const data = await api.getCareers(true);
        if (isMounted && Array.isArray(data)) {
          setJobs(data);
        }
      } catch (err) {
        console.error('Failed to load career openings:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadJobs();
    return () => {
      isMounted = false;
    };
  }, []);

  const openApplyModal = (job) => {
    setSelectedJob(job);
    setFormData({
      full_name: '',
      email: '',
      phone: '',
      qualification: '',
      experience: '',
      resume_url: '',
      cover_letter: '',
    });
    setResumeName('');
    setSubmitError('');
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeName(file.name);
    setUploadingResume(true);
    setSubmitError('');

    try {
      const res = await api.uploadImage(file);
      if (res && res.url) {
        setFormData((prev) => ({ ...prev, resume_url: res.url }));
      }
    } catch (err) {
      console.error('Resume upload failed:', err);
      setSubmitError(err.message || 'Failed to upload resume. Please try again.');
      setResumeName('');
    } finally {
      setUploadingResume(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await api.submitCareerApplication({
        career_id: selectedJob.id,
        job_title: selectedJob.title,
        ...formData,
      });
      setSubmittedJobTitle(selectedJob.title);
      setSelectedJob(null);
    } catch (err) {
      console.error('Application submission failed:', err);
      setSubmitError(err.message || 'Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <div className="bg-[#0B1B3D] text-white py-12 border-b-4 border-[#0288D1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-sky-300 font-semibold mb-2">
            <Link href="/" className="hover:underline">
              HOME
            </Link>
            <span>/</span>
            <span className="text-white">CAREERS</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-[#FFC107] shrink-0" />
            <span>Careers &amp; Recruitment</span>
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-3xl leading-relaxed">
            Join Madhusudan Institute of Co-operative Management (MICM), Bhubaneswar. Explore active academic, administrative, and project openings under the National Council for Cooperative Training (NCCT).
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {submittedJobTitle && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-emerald-900">
                  Application Submitted Successfully
                </h3>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Thank you for applying for <strong>{submittedJobTitle}</strong>. The MICM Recruitment Cell has received your application and will review your credentials.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedJobTitle('')}
              className="text-emerald-700 hover:text-emerald-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B3D]">Current Job Openings</h2>
            <p className="text-xs text-slate-500 mt-1">
              Review eligibility requirements and click &quot;Apply Now&quot; to submit your online application and resume.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs">
            {jobs.length} Active Opening{jobs.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs animate-pulse space-y-3"
              >
                <div className="h-5 bg-slate-200 rounded w-2/3" />
                <div className="h-3 bg-slate-200 rounded w-1/3" />
                <div className="h-16 bg-slate-100 rounded w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Job Cards Grid */}
        {!loading && jobs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:shadow-md hover:border-[#0288D1] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-50 text-[#0288D1] border border-sky-200">
                      <Clock className="w-3 h-3" />
                      <span>{job.job_type || 'Full-Time'}</span>
                    </span>

                    {job.closing_date && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                        <Calendar className="w-3 h-3" />
                        <span>Last Date: {job.closing_date}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0B1B3D]">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-1.5 font-medium">
                    {job.department && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#0288D1]" />
                        <span>{job.department}</span>
                      </span>
                    )}
                    {job.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-600" />
                        <span>{job.location}</span>
                      </span>
                    )}
                  </div>

                  {job.description && (
                    <div className="mt-4 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                      {job.description}
                    </div>
                  )}

                  {job.requirements && (
                    <div className="mt-3 p-3 bg-slate-50 border border-slate-100 rounded-lg">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-[#0288D1]" />
                        <span>Eligibility &amp; Requirements</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                        {job.requirements}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400 font-medium">
                    MICM Bhubaneswar Recruitment
                  </span>
                  <button
                    type="button"
                    onClick={() => openApplyModal(job)}
                    className="bg-[#0288D1] hover:bg-[#0B1B3D] text-white text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Apply Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && jobs.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center shadow-xs">
            <div className="w-14 h-14 mx-auto rounded-full bg-sky-50 text-[#0288D1] flex items-center justify-center mb-3 border border-sky-100">
              <Briefcase className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-800">
              No Current Vacancies Open
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Please check back periodically or visit the{' '}
              <Link href="/rti-careers" className="text-[#0288D1] font-semibold hover:underline">
                RTI &amp; Official Notifications
              </Link>{' '}
              section for upcoming recruitment advertisements.
            </p>
          </div>
        )}
      </div>

      {/* Job Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-xl w-full border border-slate-300 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
            <div className="bg-[#0B1B3D] text-white px-6 py-4 flex justify-between items-center border-b-2 border-[#FFC107] shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFC107] block">
                  Online Job Application
                </span>
                <h3 className="text-base font-extrabold">{selectedJob.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              {submitError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded text-rose-700 font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  placeholder="e.g. Dr. Ananya Mohanty"
                  className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Phone Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Highest Qualification <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    placeholder="e.g. MBA, Ph.D., M.Lib.I.Sc."
                    className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g. 4 Years in Academic Teaching"
                    className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Resume / CV Upload (PDF, DOC, Image)
                </label>
                <div className="p-3 bg-slate-50 border border-dashed border-slate-300 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded cursor-pointer border border-slate-300 text-xs transition-colors self-start">
                    <UploadCloud className="w-4 h-4 text-[#0288D1]" />
                    <span>{uploadingResume ? 'Uploading Resume...' : 'Choose Resume File'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      onChange={handleResumeUpload}
                      disabled={uploadingResume}
                      className="hidden"
                    />
                  </label>
                  <div className="text-[11px] truncate max-w-xs">
                    {formData.resume_url ? (
                      <span className="text-emerald-700 font-bold">
                        Uploaded: {resumeName || 'Resume attached'}
                      </span>
                    ) : (
                      <span className="text-slate-400">Max 5MB recommended</span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Cover Letter / Statement of Purpose
                </label>
                <textarea
                  rows={4}
                  value={formData.cover_letter}
                  onChange={(e) => setFormData({ ...formData, cover_letter: e.target.value })}
                  placeholder="Briefly describe your suitability for this position..."
                  className="w-full p-2.5 border border-slate-300 rounded outline-none focus:ring-1 focus:ring-[#0288D1]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 border rounded-lg text-slate-700 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || uploadingResume}
                  className="px-5 py-2 bg-[#0288D1] hover:bg-[#0B1B3D] text-white font-bold rounded-lg inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
