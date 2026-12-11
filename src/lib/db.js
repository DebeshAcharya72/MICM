import mongoose from 'mongoose';
import crypto from 'crypto';
import connectToDatabase from './mongoose.js';

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// --------------------------------------------------------------------------
// Mongoose Schemas & Models
// --------------------------------------------------------------------------

const AdminUserSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  username: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  full_name: { type: String, default: 'MICM Portal Administrator' },
  role: { type: String, default: 'superadmin' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const NoticeSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  category: { type: String, default: 'Admissions' },
  date: { type: String },
  link: { type: String, default: '#' },
  is_new: { type: Number, default: 1 },
  is_active: { type: Number, default: 1 },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const ApplicationSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  app_number: { type: String, required: true, unique: true },
  programme: { type: String, required: true },
  full_name: { type: String, required: true },
  gender: { type: String },
  dob: { type: String },
  category: { type: String },
  father_name: { type: String, default: '' },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String },
  qualification: { type: String },
  grad_percentage: { type: String },
  entrance_exam: { type: String },
  entrance_roll: { type: String, default: '' },
  entrance_score: { type: String, default: '' },
  photo_url: { type: String, default: null },
  signature_url: { type: String, default: null },
  marksheet_url: { type: String, default: null },
  documents_status: { type: String, default: 'Verified Online' },
  status: { type: String, default: 'Submitted' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const EnquirySchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  full_name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  programme: { type: String },
  message: { type: String, default: '' },
  status: { type: String, default: 'New' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const GrievanceSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  tracking_id: { type: String, required: true, unique: true },
  grievant_type: { type: String },
  full_name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  category: { type: String },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, default: 'Under Review' },
  resolution_notes: { type: String, default: 'Forwarded to Designated Grievance Officer' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const FacultySchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  slug: { type: String },
  name: { type: String, required: true },
  designation: { type: String, required: true },
  department: { type: String, default: 'Management Studies' },
  qualifications: { type: String },
  expertise: { type: String },
  email: { type: String, default: 'micmbbs@gmail.com' },
  phone: { type: String, default: '+91 674 2562826' },
  image_url: { type: String, default: null },
  bio_overview: { type: String, default: '' },
  badge_role: { type: String, default: 'Post-Graduate & Executive Mentorship' },
  badge_affiliation: { type: String, default: 'National Council for Cooperative Training (NCCT)' },
  office_location: { type: String, default: 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012' },
  qualification_desc: { type: String, default: '' },
  expertise_desc: { type: String, default: '' },
  portfolio: [
    {
      title: { type: String },
      description: { type: String }
    }
  ],
  research_publications: { type: [String], default: [] },
  achievements: { type: [String], default: [] },
  order_seq: { type: Number, default: 9 },
  created_at: { type: String, default: () => new Date().toISOString() },
  updated_at: { type: String }
}, { timestamps: true });

const BannerSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  image_url: { type: String, required: true },
  is_active: { type: Number, default: 1 },
  order_seq: { type: Number, default: 1 },
  created_at: { type: String, default: () => new Date().toISOString() },
  updated_at: { type: String }
}, { timestamps: true });

const DownloadSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  category: { type: String, default: 'General' },
  file_size: { type: String },
  upload_date: { type: String },
  file_type: { type: String, default: 'PDF' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const NewsEventSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  category: { type: String },
  date: { type: String },
  summary: { type: String },
  content: { type: String },
  image_url: { type: String },
  is_active: { type: Number, default: 1 },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const TrainingSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  fromDate: { type: String },
  toDate: { type: String },
  venue: { type: String, default: 'MICM Campus, Bhubaneswar' },
  link: { type: String, default: '#' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const AnnouncementSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  date: { type: String },
  pdf_url: { type: String, default: '#' },
  is_new: { type: Number, default: 1 },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const PlacementSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  student_name: { type: String, required: true },
  company: { type: String, required: true },
  package: { type: String, required: true },
  year: { type: String },
  image_url: { type: String, default: '' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const CoopNewsSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  date: { type: String },
  link: { type: String, default: '#' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const QuickLinkSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  url: { type: String, required: true },
  order: { type: Number, default: 0 },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const PlacementStatSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  label: { type: String, required: true },
  value: { type: String, required: true },
  subtitle: { type: String, default: '' },
  icon_name: { type: String, default: 'TrendingUp' },
  color_theme: { type: String, default: 'emerald' },
  order: { type: Number, default: 0 },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const RecruiterSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  name: { type: String, required: true },
  category: { type: String, default: 'Cooperative' },
  note: { type: String, default: '' },
  image_url: { type: String, default: null },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const InternshipSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  org: { type: String, required: true },
  duration: { type: String, default: '8 Weeks' },
  location: { type: String, default: 'Bhubaneswar' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const CampusEventSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, default: '' },
  image_url: { type: String, default: null },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const AlumniSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  name: { type: String, required: true },
  batch: { type: String, default: '' },
  current_role: { type: String, default: '' },
  company: { type: String, default: '' },
  image_url: { type: String, default: null },
  linkedin_url: { type: String, default: '' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const AlumniRequestSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  full_name: { type: String, required: true },
  batch_year: { type: String, default: '' },
  programme: { type: String, default: 'MBA' },
  current_company: { type: String, default: '' },
  designation: { type: String, default: '' },
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  city: { type: String, default: '' },
  message: { type: String, default: '' },
  image_url: { type: String, default: null },
  linkedin_url: { type: String, default: '' },
  status: { type: String, default: 'Pending' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const GallerySchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  title: { type: String, required: true },
  type: { type: String, enum: ['image', 'video'], default: 'image' },
  url: { type: String, required: true },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const ReportSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  registration_number: { type: String, required: true },
  admission_date: { type: String, required: true },
  documents: {
    payment_slips: { type: String, default: '' },
    tenth_certificate: { type: String, default: '' },
    tenth_marksheet: { type: String, default: '' },
    twelfth_certificate: { type: String, default: '' },
    twelfth_marksheet: { type: String, default: '' },
    graduation_certificate: { type: String, default: '' },
    graduation_marksheet: { type: String, default: '' },
    college_leaving_certificate: { type: String, default: '' },
    entrance_exam_rank_card: { type: String, default: '' },
  },
  status: { type: String, default: 'Submitted' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

const StudentReportSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.Mixed },
  name: { type: String, required: true },
  email: { type: String, required: true },
  father_name: { type: String, required: true },
  permanent_address: { type: String, required: true },
  current_address: { type: String, required: true },
  registration_number: { type: String, required: true },
  admission_date: { type: String, required: true },
  documents: {
    payment_slips: { type: String, default: '' },
    '10th_cert': { type: String, default: '' },
    '10th_marksheet': { type: String, default: '' },
    '12th_cert': { type: String, default: '' },
    '12th_marksheet': { type: String, default: '' },
    grad_cert: { type: String, default: '' },
    grad_marksheet: { type: String, default: '' },
    lc: { type: String, default: '' },
    rank_card: { type: String, default: '' },
  },
  status: { type: String, default: 'Pending' },
  created_at: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

// Export Models (prevent overwrite in dev)
export const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema);
export const Notice = mongoose.models.Notice || mongoose.model('Notice', NoticeSchema);
export const Application = mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
export const Grievance = mongoose.models.Grievance || mongoose.model('Grievance', GrievanceSchema);
export const Faculty = mongoose.models.Faculty || mongoose.model('Faculty', FacultySchema);
export const Banner = mongoose.models.Banner || mongoose.model('Banner', BannerSchema);
export const Download = mongoose.models.Download || mongoose.model('Download', DownloadSchema);
export const NewsEvent = mongoose.models.NewsEvent || mongoose.model('NewsEvent', NewsEventSchema);
export const Training = mongoose.models.Training || mongoose.model('Training', TrainingSchema);
export const Announcement = mongoose.models.Announcement || mongoose.model('Announcement', AnnouncementSchema);
export const Placement = mongoose.models.Placement || mongoose.model('Placement', PlacementSchema);
export const CoopNews = mongoose.models.CoopNews || mongoose.model('CoopNews', CoopNewsSchema);
export const QuickLink = mongoose.models.QuickLink || mongoose.model('QuickLink', QuickLinkSchema);
export const PlacementStat = mongoose.models.PlacementStat || mongoose.model('PlacementStat', PlacementStatSchema);
export const Recruiter = mongoose.models.Recruiter || mongoose.model('Recruiter', RecruiterSchema);
export const Internship = mongoose.models.Internship || mongoose.model('Internship', InternshipSchema);
export const CampusEvent = mongoose.models.CampusEvent || mongoose.model('CampusEvent', CampusEventSchema);
export const Alumni = mongoose.models.Alumni || mongoose.model('Alumni', AlumniSchema);
export const AlumniRequest = mongoose.models.AlumniRequest || mongoose.model('AlumniRequest', AlumniRequestSchema);
export const Gallery = mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema);
export const Report = mongoose.models.Report || mongoose.model('Report', ReportSchema);
export const StudentReport = mongoose.models.StudentReport || mongoose.model('StudentReport', StudentReportSchema);

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------

function formatDoc(doc) {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject({ virtuals: true }) : { ...doc };
  if (!obj.id && obj._id) {
    obj.id = obj._id.toString();
  }
  if (obj._id) {
    obj._id = obj._id.toString();
  }
  return obj;
}

function formatDocs(docs) {
  if (!Array.isArray(docs)) return [];
  return docs.map(formatDoc);
}

function buildIdQuery(id) {
  const queries = [];
  if (mongoose.Types.ObjectId.isValid(id)) {
    queries.push({ _id: id });
  }
  queries.push({ id: id });
  const num = Number(id);
  if (!isNaN(num)) {
    queries.push({ id: num });
  }
  return queries.length === 1 ? queries[0] : { $or: queries };
}

async function getNextId(Model) {
  const last = await Model.findOne().sort({ id: -1 }).select('id').lean();
  if (last && typeof last.id === 'number') {
    return last.id + 1;
  }
  const count = await Model.countDocuments();
  return count + 1;
}

// --------------------------------------------------------------------------
// Database Query Engine & Methods (Identical signatures and return formats)
// --------------------------------------------------------------------------

export const db = {
  // Generic collection lookup mapping
  _getModel: (collection) => {
    switch (collection) {
      case 'admin_users': return AdminUser;
      case 'notices': return Notice;
      case 'applications': return Application;
      case 'enquiries': return Enquiry;
      case 'grievances': return Grievance;
      case 'faculty': return Faculty;
      case 'banners': return Banner;
      case 'downloads': return Download;
      case 'news_events': return NewsEvent;
      case 'trainings': return Training;
      case 'announcements': return Announcement;
      case 'placements': return Placement;
      case 'coop_news': return CoopNews;
      case 'quick_links': return QuickLink;
      case 'placement_stats': return PlacementStat;
      case 'recruiters': return Recruiter;
      case 'internships': return Internship;
      case 'campus_events': return CampusEvent;
      case 'alumni': return Alumni;
      case 'alumni_requests': return AlumniRequest;
      case 'gallery': return Gallery;
      case 'reports': return Report;
      case 'student_reports': return StudentReport;
      default: return null;
    }
  },

  query: {
    find: async (collection, filter = {}, { sort, limit, skip = 0 } = {}) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return [];
      let q = Model.find(filter).skip(skip);
      if (sort) q = q.sort(sort);
      if (limit) q = q.limit(limit);
      const docs = await q.lean();
      return formatDocs(docs);
    },
    findOne: async (collection, filter = {}) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return null;
      const doc = await Model.findOne(filter).lean();
      return formatDoc(doc);
    },
    findById: async (collection, id) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return null;
      const doc = await Model.findOne(buildIdQuery(id)).lean();
      return formatDoc(doc);
    },
    insert: async (collection, document) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return null;
      const id = document.id || (await getNextId(Model));
      const created = await Model.create({
        ...document,
        id,
        created_at: document.created_at || new Date().toISOString()
      });
      return formatDoc(created);
    },
    update: async (collection, id, updates) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return null;
      const updated = await Model.findOneAndUpdate(
        buildIdQuery(id),
        { ...updates, updated_at: new Date().toISOString() },
        { new: true }
      ).lean();
      return formatDoc(updated);
    },
    delete: async (collection, id) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return false;
      const res = await Model.findOneAndDelete(buildIdQuery(id));
      return !!res;
    },
    count: async (collection, filter = {}) => {
      await connectToDatabase();
      const Model = db._getModel(collection);
      if (!Model) return 0;
      return await Model.countDocuments(filter);
    }
  },

  // Authentication
  authenticateAdmin: async (username, password) => {
    await connectToDatabase();
    const hash = hashPassword(password);
    const user = await AdminUser.findOne({ username, password_hash: hash }).lean();
    if (!user) return null;
    const userId = user.id || user._id.toString();
    const token = `micm_admin_token_${userId}_${Math.floor(100000 + Math.random() * 900000)}`;
    return {
      access_token: token,
      token_type: 'bearer',
      user: {
        id: userId,
        username: user.username,
        full_name: user.full_name,
        role: user.role
      }
    };
  },

  verifyToken: (authHeader) => {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
    const token = authHeader.split(' ')[1];
    return token.startsWith('micm_admin_token_');
  },

  // Notices
  getNotices: async (activeOnly = true) => {
    await connectToDatabase();
    const query = activeOnly ? { is_active: { $ne: 0 } } : {};
    const docs = await Notice.find(query).sort({ created_at: -1, _id: -1 }).lean();
    return formatDocs(docs);
  },

  createNotice: async (notice) => {
    await connectToDatabase();
    const id = notice.id || (await getNextId(Notice));
    const now = new Date();
    const dateStr = notice.date || now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const created = await Notice.create({
      id,
      title: notice.title,
      category: notice.category || 'Admissions',
      date: dateStr,
      link: notice.link || '#',
      is_new: notice.is_new !== undefined ? Number(notice.is_new) : 1,
      is_active: 1,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteNotice: async (id) => {
    await connectToDatabase();
    const res = await Notice.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Applications
  getApplications: async () => {
    await connectToDatabase();
    const docs = await Application.find().sort({ created_at: -1, _id: -1 }).lean();
    return formatDocs(docs);
  },

  getApplicationByNumber: async (appNumber) => {
    await connectToDatabase();
    const doc = await Application.findOne({ app_number: appNumber }).lean();
    return formatDoc(doc);
  },

  createApplication: async (app) => {
    await connectToDatabase();
    const id = app.id || (await getNextId(Application));
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    const appNumber = app.app_number || `MICM-${year}-${random}`;

    const created = await Application.create({
      id,
      app_number: appNumber,
      programme: app.programme,
      full_name: app.full_name,
      gender: app.gender,
      dob: app.dob,
      category: app.category,
      father_name: app.father_name || '',
      email: app.email,
      phone: app.phone,
      address: app.address,
      qualification: app.qualification,
      grad_percentage: app.grad_percentage,
      entrance_exam: app.entrance_exam,
      entrance_roll: app.entrance_roll || '',
      entrance_score: app.entrance_score || '',
      photo_url: app.photo_url || null,
      signature_url: app.signature_url || null,
      marksheet_url: app.marksheet_url || null,
      documents_status: 'Verified Online',
      status: 'Submitted',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  // Enquiries
  getEnquiries: async () => {
    await connectToDatabase();
    const docs = await Enquiry.find().sort({ created_at: -1, _id: -1 }).lean();
    return formatDocs(docs);
  },

  createEnquiry: async (enq) => {
    await connectToDatabase();
    const id = enq.id || (await getNextId(Enquiry));
    const created = await Enquiry.create({
      id,
      full_name: enq.full_name,
      email: enq.email,
      phone: enq.phone,
      programme: enq.programme,
      message: enq.message || '',
      status: 'New',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  updateEnquiryStatus: async (id, status) => {
    await connectToDatabase();
    const updated = await Enquiry.findOneAndUpdate(
      buildIdQuery(id),
      { status, updated_at: new Date().toISOString() },
      { new: true }
    ).lean();
    return formatDoc(updated);
  },

  // Grievances
  getGrievances: async () => {
    await connectToDatabase();
    const docs = await Grievance.find().sort({ created_at: -1, _id: -1 }).lean();
    return formatDocs(docs);
  },

  trackGrievance: async (trackingId) => {
    await connectToDatabase();
    const doc = await Grievance.findOne({ tracking_id: trackingId }).lean();
    return formatDoc(doc);
  },

  createGrievance: async (grv) => {
    await connectToDatabase();
    const id = grv.id || (await getNextId(Grievance));
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    const trackingId = grv.tracking_id || `GRV-${year}-${random}`;

    const created = await Grievance.create({
      id,
      tracking_id: trackingId,
      grievant_type: grv.grievant_type,
      full_name: grv.full_name,
      email: grv.email,
      phone: grv.phone,
      category: grv.category,
      subject: grv.subject,
      description: grv.description,
      status: 'Under Review',
      resolution_notes: 'Forwarded to Designated Grievance Officer',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  // Faculty
  getFaculty: async () => {
    await connectToDatabase();
    const docs = await Faculty.find().sort({ order_seq: 1, id: 1 }).lean();
    return formatDocs(docs).map(f => ({
      ...f,
      slug: f.slug || (f.name ? f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `faculty-${f.id}`)
    }));
  },

  getFacultyMember: async (idOrSlug) => {
    await connectToDatabase();
    if (!idOrSlug) return null;
    const clean = String(idOrSlug).trim().toLowerCase();
    const isNum = !isNaN(Number(clean));

    // Try finding by slug or id in MongoDB
    const query = {
      $or: [
        { slug: clean },
        { id: clean },
        ...(isNum ? [{ id: Number(clean) }] : [])
      ]
    };
    let doc = await Faculty.findOne(query).lean();
    if (doc) {
      const res = formatDoc(doc);
      if (!res.slug && res.name) {
        res.slug = res.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      return res;
    }

    // Fallback: check all faculty docs if name slug matches
    const all = await Faculty.find().lean();
    for (const f of all) {
      const autoSlug = (f.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (f.slug === clean || String(f.id) === clean || autoSlug === clean) {
        const res = formatDoc(f);
        if (!res.slug) res.slug = autoSlug;
        return res;
      }
    }
    return null;
  },

  createFaculty: async (fac) => {
    await connectToDatabase();
    const id = fac.id || (await getNextId(Faculty));
    const autoSlug = fac.slug || (fac.name ? fac.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `faculty-${id}`);
    const normalizeList = (val) => {
      if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
      if (typeof val === 'string') return val.split('\n').map((item) => item.trim()).filter(Boolean);
      return [];
    };
    const normalizePortfolio = (val) => {
      if (!Array.isArray(val)) return [];
      return val
        .slice(0, 4)
        .map((item) => ({
          title: String(item?.title || '').trim(),
          description: String(item?.description || '').trim()
        }))
        .filter((item) => item.title || item.description);
    };
    const created = await Faculty.create({
      id,
      slug: autoSlug,
      name: fac.name,
      designation: fac.designation,
      department: fac.department || 'Management Studies',
      qualifications: fac.qualifications,
      expertise: fac.expertise,
      email: fac.email || 'micmbbs@gmail.com',
      phone: fac.phone || '+91 674 2562826',
      image_url: fac.image_url || null,
      bio_overview: fac.bio_overview ?? fac.bio ?? '',
      badge_role: fac.badge_role || 'Post-Graduate & Executive Mentorship',
      badge_affiliation: fac.badge_affiliation || 'National Council for Cooperative Training (NCCT)',
      office_location: fac.office_location || 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012',
      qualification_desc: fac.qualification_desc || '',
      expertise_desc: fac.expertise_desc || '',
      portfolio: normalizePortfolio(fac.portfolio),
      research_publications: normalizeList(fac.research_publications),
      achievements: normalizeList(fac.achievements),
      order_seq: fac.order_seq !== undefined ? Number(fac.order_seq) : 9,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  updateFaculty: async (id, facUpdates) => {
    await connectToDatabase();
    const autoSlug = facUpdates.slug || (facUpdates.name ? facUpdates.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : undefined);
    const normalizeList = (val) => {
      if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
      if (typeof val === 'string') return val.split('\n').map((item) => item.trim()).filter(Boolean);
      return [];
    };
    const normalizePortfolio = (val) => {
      if (!Array.isArray(val)) return [];
      return val
        .slice(0, 4)
        .map((item) => ({
          title: String(item?.title || '').trim(),
          description: String(item?.description || '').trim()
        }))
        .filter((item) => item.title || item.description);
    };
    const updates = { ...facUpdates, updated_at: new Date().toISOString() };
    if (autoSlug) updates.slug = autoSlug;
    if (facUpdates.research_publications !== undefined) {
      updates.research_publications = normalizeList(facUpdates.research_publications);
    }
    if (facUpdates.achievements !== undefined) {
      updates.achievements = normalizeList(facUpdates.achievements);
    }
    if (facUpdates.portfolio !== undefined) {
      updates.portfolio = normalizePortfolio(facUpdates.portfolio);
    }
    const updated = await Faculty.findOneAndUpdate(
      buildIdQuery(id),
      updates,
      { new: true }
    ).lean();
    return formatDoc(updated);
  },

  deleteFaculty: async (id) => {
    await connectToDatabase();
    const res = await Faculty.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Banners
  getBanners: async (activeOnly = true) => {
    await connectToDatabase();
    const query = activeOnly ? { is_active: { $ne: 0 } } : {};
    const docs = await Banner.find(query).sort({ order_seq: 1, id: 1 }).lean();
    return formatDocs(docs);
  },

  createBanner: async (bannerData) => {
    await connectToDatabase();
    const id = bannerData.id || (await getNextId(Banner));
    const count = await Banner.countDocuments();
    const created = await Banner.create({
      id,
      image_url: bannerData.image_url,
      is_active: bannerData.is_active !== undefined ? (bannerData.is_active ? 1 : 0) : 1,
      order_seq: bannerData.order_seq !== undefined ? Number(bannerData.order_seq) : count + 1,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  updateBanner: async (id, bannerData) => {
    await connectToDatabase();
    const updated = await Banner.findOneAndUpdate(
      buildIdQuery(id),
      { ...bannerData, updated_at: new Date().toISOString() },
      { new: true }
    ).lean();
    return formatDoc(updated);
  },

  deleteBanner: async (id) => {
    await connectToDatabase();
    const res = await Banner.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Downloads
  getDownloads: async () => {
    await connectToDatabase();
    const docs = await Download.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  // News Events
  getNews: async () => {
    await connectToDatabase();
    const docs = await NewsEvent.find({ is_active: { $ne: 0 } }).sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  // Trainings
  getTrainings: async () => {
    await connectToDatabase();
    const docs = await Training.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createTraining: async (training) => {
    await connectToDatabase();
    const id = training.id || (await getNextId(Training));
    const created = await Training.create({
      id,
      title: training.title || '',
      fromDate: training.fromDate || '',
      toDate: training.toDate || '',
      venue: training.venue || 'MICM Campus, Bhubaneswar',
      link: training.link || '#',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteTraining: async (id) => {
    await connectToDatabase();
    const res = await Training.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Announcements
  getAnnouncements: async () => {
    await connectToDatabase();
    const docs = await Announcement.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createAnnouncement: async (ann) => {
    await connectToDatabase();
    const id = ann.id || (await getNextId(Announcement));
    const dateStr = ann.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const created = await Announcement.create({
      id,
      title: ann.title || '',
      date: dateStr,
      pdf_url: ann.pdf_url || '#',
      is_new: ann.is_new !== undefined ? (ann.is_new ? 1 : 0) : 1,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteAnnouncement: async (id) => {
    await connectToDatabase();
    const res = await Announcement.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Placements
  getPlacements: async () => {
    await connectToDatabase();
    const docs = await Placement.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createPlacement: async (plc) => {
    await connectToDatabase();
    const id = plc.id || (await getNextId(Placement));
    const created = await Placement.create({
      id,
      student_name: plc.student_name || '',
      company: plc.company || '',
      package: plc.package || '',
      year: plc.year || new Date().getFullYear().toString(),
      image_url: plc.image_url || '',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deletePlacement: async (id) => {
    await connectToDatabase();
    const res = await Placement.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Cooperative News
  getCoopNews: async () => {
    await connectToDatabase();
    const docs = await CoopNews.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createCoopNews: async (item) => {
    await connectToDatabase();
    const id = item.id || (await getNextId(CoopNews));
    const dateStr = item.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const created = await CoopNews.create({
      id,
      title: item.title || '',
      date: dateStr,
      link: item.link || '#',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteCoopNews: async (id) => {
    await connectToDatabase();
    const res = await CoopNews.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Quick Links
  getQuickLinks: async () => {
    await connectToDatabase();
    const docs = await QuickLink.find().sort({ order: 1, id: 1 }).lean();
    return formatDocs(docs);
  },

  createQuickLink: async (linkData) => {
    await connectToDatabase();
    const id = linkData.id || (await getNextId(QuickLink));
    const count = await QuickLink.countDocuments();
    const created = await QuickLink.create({
      id,
      title: linkData.title || '',
      url: linkData.url || '#',
      order: linkData.order !== undefined ? Number(linkData.order) : count + 1,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteQuickLink: async (id) => {
    await connectToDatabase();
    const res = await QuickLink.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Placement Stats
  getPlacementStats: async () => {
    await connectToDatabase();
    let docs = await PlacementStat.find().sort({ order: 1, id: 1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        { id: 1, label: 'Highest Package Offered', value: '₹ 9.5 LPA', subtitle: 'Agribusiness & Banking Sector', icon_name: 'TrendingUp', color_theme: 'emerald', order: 1 },
        { id: 2, label: 'Average Package', value: '₹ 5.8 LPA', subtitle: 'Across Core Sectors', icon_name: 'Award', color_theme: 'sky', order: 2 },
        { id: 3, label: 'Placement Percentage', value: '92.4%', subtitle: 'Batch 2023-25 Placed', icon_name: 'Users', color_theme: 'amber', order: 3 },
        { id: 4, label: 'Corporate & Co-op Partners', value: '45+', subtitle: 'Active Recruiting Partners', icon_name: 'Building2', color_theme: 'indigo', order: 4 },
      ];
      try {
        await PlacementStat.insertMany(defaults);
        docs = await PlacementStat.find().sort({ order: 1, id: 1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createPlacementStat: async (statData) => {
    await connectToDatabase();
    const id = statData.id || (await getNextId(PlacementStat));
    const count = await PlacementStat.countDocuments();
    const created = await PlacementStat.create({
      id,
      label: statData.label || '',
      value: statData.value || '',
      subtitle: statData.subtitle || '',
      icon_name: statData.icon_name || 'TrendingUp',
      color_theme: statData.color_theme || 'emerald',
      order: statData.order !== undefined ? Number(statData.order) : count + 1,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deletePlacementStat: async (id) => {
    await connectToDatabase();
    const res = await PlacementStat.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Recruiters
  getRecruiters: async () => {
    await connectToDatabase();
    let docs = await Recruiter.find().sort({ id: 1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        { id: 1, name: 'AMUL (GCMMF)', category: 'Cooperative Agribusiness', note: 'Regular Recruiter' },
        { id: 2, name: 'IFFCO', category: 'Fertiliser & Rural Marketing', note: 'Core Partner' },
        { id: 3, name: 'KRIBHCO', category: 'Agriculture & Fertiliser', note: 'Regular Recruiter' },
        { id: 4, name: 'NAFED', category: 'Agricultural Marketing', note: 'National Partner' },
        { id: 5, name: 'Odisha State Co-op Bank (OSCB)', category: 'Banking & Financial', note: 'State Apex Bank' },
        { id: 6, name: 'HDFC Bank Ltd.', category: 'Retail & Rural Banking', note: 'Commercial Bank' },
        { id: 7, name: 'ICICI Bank', category: 'Agri-Business Group', note: 'Commercial Bank' },
        { id: 8, name: 'Mother Dairy Fruit & Vegetable', category: 'FMCG & Dairy', note: 'Dairy Giant' },
        { id: 9, name: 'OMFED (Odisha)', category: 'State Dairy Federation', note: 'State Cooperative' },
        { id: 10, name: 'VNR Seeds Pvt. Ltd.', category: 'Seed & Agri-Inputs', note: 'Agribusiness' },
        { id: 11, name: 'Mahyco Seeds', category: 'Agricultural Biotechnology', note: 'Corporate Partner' },
        { id: 12, name: 'Federal Bank', category: 'Banking Services', note: 'BFSI Partner' },
        { id: 13, name: 'Axis Bank', category: 'Rural & Inclusive Banking', note: 'BFSI Partner' },
        { id: 14, name: 'Samunnati Financial Intermediation', category: 'Agri-Value Chain Finance', note: 'Agri-Fintech' },
        { id: 15, name: 'IFFCO Kisan Sanchar Ltd.', category: 'ICT & Agri Services', note: 'Agri-Tech' },
        { id: 16, name: 'Reliance Retail (Jio Krishi)', category: 'Rural Supply Chain', note: 'Supply Chain' },
      ];
      try {
        await Recruiter.insertMany(defaults);
        docs = await Recruiter.find().sort({ id: 1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createRecruiter: async (recruiterData) => {
    await connectToDatabase();
    const id = recruiterData.id || (await getNextId(Recruiter));
    const created = await Recruiter.create({
      id,
      name: recruiterData.name || '',
      category: recruiterData.category || 'Cooperative',
      note: recruiterData.note || '',
      image_url: recruiterData.image_url || null,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteRecruiter: async (id) => {
    await connectToDatabase();
    const res = await Recruiter.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Internships
  getInternships: async () => {
    await connectToDatabase();
    let docs = await Internship.find().sort({ id: 1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        { id: 1, org: 'National Cooperative Development Corporation (NCDC)', duration: '8 Weeks', location: 'New Delhi / Bhubaneswar' },
        { id: 2, org: 'NABARD (National Bank for Agriculture and Rural Development)', duration: '8 Weeks', location: 'Regional Offices' },
        { id: 3, org: 'Odisha State Agricultural Marketing Board (OSAMB)', duration: '8 Weeks', location: 'Bhubaneswar' },
        { id: 4, org: 'Bhubaneswar District Co-operative Central Bank (BDCCB)', duration: '8 Weeks', location: 'Odisha' },
        { id: 5, org: 'CAMPCO Ltd.', duration: '8 Weeks', location: 'Mangalore' },
        { id: 6, org: 'Markfed Odisha', duration: '8 Weeks', location: 'Bhubaneswar' }
      ];
      try {
        await Internship.insertMany(defaults);
        docs = await Internship.find().sort({ id: 1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createInternship: async (internshipData) => {
    await connectToDatabase();
    const id = internshipData.id || (await getNextId(Internship));
    const created = await Internship.create({
      id,
      org: internshipData.org || '',
      duration: internshipData.duration || '8 Weeks',
      location: internshipData.location || 'Bhubaneswar',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteInternship: async (id) => {
    await connectToDatabase();
    const res = await Internship.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Campus Events
  getCampusEvents: async () => {
    await connectToDatabase();
    let docs = await CampusEvent.find().sort({ id: -1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        {
          id: 1,
          title: "71st All India Cooperative Week Celebrations",
          date: "14 - 20 November 2024",
          description: "Annual celebrations featuring technical sessions on Cooperative Governance, youth participation, and exhibitions displaying cooperative success stories across Odisha.",
          image_url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          title: "National Seminar on PACS Computerization & Cybersecurity",
          date: "28 October 2024",
          description: "Eminent cooperative leaders, NABARD representatives, and IT experts convened at MICM to discuss modern ERP implementation and cyber resilience for primary cooperatives.",
          image_url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          title: "Annual Sports & Cultural Meet 'SAMANWAYA'",
          date: "15 January 2025",
          description: "Two-day annual inter-departmental sports tournament and cultural festival celebrating camaraderie, talent, and teamwork among MBA and HDCM students.",
          image_url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80",
          created_at: new Date().toISOString()
        }
      ];
      try {
        await CampusEvent.insertMany(defaults);
        docs = await CampusEvent.find().sort({ id: -1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createCampusEvent: async (eventData) => {
    await connectToDatabase();
    const id = eventData.id || (await getNextId(CampusEvent));
    const created = await CampusEvent.create({
      id,
      title: eventData.title || '',
      date: eventData.date || new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      description: eventData.description || '',
      image_url: eventData.image_url || null,
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteCampusEvent: async (id) => {
    await connectToDatabase();
    const res = await CampusEvent.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Alumni
  getAlumni: async () => {
    await connectToDatabase();
    let docs = await Alumni.find().sort({ id: 1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        {
          id: 1,
          name: "Sri Debasis Mohapatra",
          batch: "MBA 1996-98",
          current_role: "General Manager",
          company: "Odisha State Cooperative Bank (OSCB)",
          image_url: null,
          linkedin_url: "https://linkedin.com",
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          name: "Ms. Priyanka Samal",
          batch: "MBA 2010-12",
          current_role: "Deputy Zonal Manager (Agri-Business)",
          company: "HDFC Bank Ltd.",
          image_url: null,
          linkedin_url: "https://linkedin.com",
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          name: "Sri Soumyaranjan Jena",
          batch: "MBA 2014-16",
          current_role: "Regional Marketing Manager",
          company: "AMUL (GCMMF)",
          image_url: null,
          linkedin_url: "https://linkedin.com",
          created_at: new Date().toISOString()
        },
        {
          id: 4,
          name: "Sri Prasanna Kumar Nayak",
          batch: "HDCM 2003-04",
          current_role: "Managing Director",
          company: "District Central Cooperative Bank (DCCB)",
          image_url: null,
          linkedin_url: "https://linkedin.com",
          created_at: new Date().toISOString()
        }
      ];
      try {
        await Alumni.insertMany(defaults);
        docs = await Alumni.find().sort({ id: 1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createAlumni: async (alumniData) => {
    await connectToDatabase();
    const id = alumniData.id || (await getNextId(Alumni));
    const created = await Alumni.create({
      id,
      name: alumniData.name || '',
      batch: alumniData.batch || '',
      current_role: alumniData.current_role || '',
      company: alumniData.company || '',
      image_url: alumniData.image_url || null,
      linkedin_url: alumniData.linkedin_url || '',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteAlumni: async (id) => {
    await connectToDatabase();
    const res = await Alumni.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Alumni Requests (Public Submissions)
  getAlumniRequests: async () => {
    await connectToDatabase();
    const docs = await AlumniRequest.find().sort({ id: -1 }).lean();
    return formatDocs(docs);
  },

  createAlumniRequest: async (reqData) => {
    await connectToDatabase();
    const id = reqData.id || (await getNextId(AlumniRequest));
    const created = await AlumniRequest.create({
      id,
      full_name: reqData.full_name || '',
      batch_year: reqData.batch_year || '',
      programme: reqData.programme || 'MBA',
      current_company: reqData.current_company || '',
      designation: reqData.designation || '',
      email: reqData.email || '',
      phone: reqData.phone || '',
      city: reqData.city || '',
      message: reqData.message || '',
      image_url: reqData.image_url || null,
      linkedin_url: reqData.linkedin_url || '',
      status: reqData.status || 'Pending',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteAlumniRequest: async (id) => {
    await connectToDatabase();
    const res = await AlumniRequest.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Gallery CMS (Images & Videos)
  getGallery: async () => {
    await connectToDatabase();
    let docs = await Gallery.find().sort({ id: -1 }).lean();
    if (!docs || docs.length === 0) {
      const defaults = [
        {
          id: 1,
          title: "MICM Campus Green Environment & Administrative Block",
          type: "image",
          url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          title: "Annual Convocation & Degree Awarding Ceremony",
          type: "image",
          url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          title: "State Cooperative Leadership Seminar & Technical Workshop",
          type: "image",
          url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 4,
          title: "MICM Institutional Documentary & Training Facilities",
          type: "video",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          created_at: new Date().toISOString()
        },
        {
          id: 5,
          title: "Advanced Computer Lab & Digital ERP Training Session",
          type: "image",
          url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
          created_at: new Date().toISOString()
        },
        {
          id: 6,
          title: "National Cooperative Development Conference Highlights",
          type: "video",
          url: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
          created_at: new Date().toISOString()
        }
      ];
      try {
        await Gallery.insertMany(defaults);
        docs = await Gallery.find().sort({ id: -1 }).lean();
      } catch (e) {
        return defaults;
      }
    }
    return formatDocs(docs);
  },

  createGalleryItem: async (itemData) => {
    await connectToDatabase();
    const id = itemData.id || (await getNextId(Gallery));
    const created = await Gallery.create({
      id,
      title: itemData.title || '',
      type: itemData.type || 'image',
      url: itemData.url || '',
      created_at: new Date().toISOString()
    });
    return formatDoc(created);
  },

  deleteGalleryItem: async (id) => {
    await connectToDatabase();
    const res = await Gallery.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Student Reporting (reports collection)
  getReports: async () => {
    await connectToDatabase();
    const docs = await Report.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createReport: async (reportData) => {
    await connectToDatabase();
    const id = reportData.id || (await getNextId(Report));
    const docsObj = reportData.documents || {};
    const created = await Report.create({
      id,
      registration_number: String(reportData.registration_number || '').trim(),
      admission_date: String(reportData.admission_date || '').trim(),
      documents: {
        payment_slips: docsObj.payment_slips || '',
        tenth_certificate: docsObj.tenth_certificate || '',
        tenth_marksheet: docsObj.tenth_marksheet || '',
        twelfth_certificate: docsObj.twelfth_certificate || '',
        twelfth_marksheet: docsObj.twelfth_marksheet || '',
        graduation_certificate: docsObj.graduation_certificate || '',
        graduation_marksheet: docsObj.graduation_marksheet || '',
        college_leaving_certificate: docsObj.college_leaving_certificate || '',
        entrance_exam_rank_card: docsObj.entrance_exam_rank_card || '',
      },
      status: reportData.status || 'Submitted',
      created_at: new Date().toISOString(),
    });
    return formatDoc(created);
  },

  deleteReport: async (id) => {
    await connectToDatabase();
    const res = await Report.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Student Reports (student_reports collection)
  getStudentReports: async () => {
    await connectToDatabase();
    const docs = await StudentReport.find().sort({ created_at: -1, id: -1 }).lean();
    return formatDocs(docs);
  },

  createStudentReport: async (reportData) => {
    await connectToDatabase();
    const id = reportData.id || (await getNextId(StudentReport));
    const docsObj = reportData.documents || {};
    const created = await StudentReport.create({
      id,
      name: String(reportData.name || '').trim(),
      email: String(reportData.email || '').trim(),
      father_name: String(reportData.father_name || '').trim(),
      permanent_address: String(reportData.permanent_address || '').trim(),
      current_address: String(reportData.current_address || '').trim(),
      registration_number: String(reportData.registration_number || '').trim(),
      admission_date: String(reportData.admission_date || '').trim(),
      documents: {
        payment_slips: docsObj.payment_slips || '',
        '10th_cert': docsObj['10th_cert'] || '',
        '10th_marksheet': docsObj['10th_marksheet'] || '',
        '12th_cert': docsObj['12th_cert'] || '',
        '12th_marksheet': docsObj['12th_marksheet'] || '',
        grad_cert: docsObj.grad_cert || '',
        grad_marksheet: docsObj.grad_marksheet || '',
        lc: docsObj.lc || '',
        rank_card: docsObj.rank_card || '',
      },
      status: reportData.status || 'Pending',
      created_at: new Date().toISOString(),
    });
    return formatDoc(created);
  },

  deleteStudentReport: async (id) => {
    await connectToDatabase();
    const res = await StudentReport.findOneAndDelete(buildIdQuery(id));
    return !!res;
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    await connectToDatabase();
    const [
      enquiries_total,
      applications_total,
      active_notices,
      grievances_total,
      faculty_members,
      banners_total,
      trainings_total,
      announcements_total,
      placements_total,
      coop_news_total,
      quick_links_total,
      placement_stats_total,
      recruiters_total,
      internships_total,
      campus_events_total,
      alumni_total,
      alumni_requests_total,
      gallery_total,
      reports_total,
      student_reports_total
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Application.countDocuments(),
      Notice.countDocuments({ is_active: { $ne: 0 } }),
      Grievance.countDocuments(),
      Faculty.countDocuments(),
      Banner.countDocuments(),
      Training.countDocuments(),
      Announcement.countDocuments(),
      Placement.countDocuments(),
      CoopNews.countDocuments(),
      QuickLink.countDocuments(),
      PlacementStat.countDocuments(),
      Recruiter.countDocuments(),
      Internship.countDocuments(),
      CampusEvent.countDocuments(),
      Alumni.countDocuments(),
      AlumniRequest.countDocuments(),
      Gallery.countDocuments(),
      Report.countDocuments(),
      StudentReport.countDocuments()
    ]);

    return {
      enquiries_total,
      applications_total,
      active_notices,
      grievances_total,
      faculty_members,
      banners_total,
      trainings_total,
      announcements_total,
      placements_total,
      coop_news_total,
      quick_links_total,
      placement_stats_total,
      recruiters_total,
      internships_total,
      campus_events_total,
      alumni_total,
      alumni_requests_total,
      gallery_total,
      reports_total,
      student_reports_total,
      server_status: "Online (MongoDB Atlas & Next.js)",
      last_backup: new Date().toLocaleString('en-GB')
    };
  }
};

export default db;
