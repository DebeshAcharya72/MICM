import crypto from 'crypto';
import { pool, query } from './pg.js';
import { facultyData } from '../data/facultyData.js';
import { nonTeachingData } from '../data/nonTeachingData.js';
import { managementCommitteeData } from '../data/managementCommitteeData.js';

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function toSlug(text, fallbackId = '') {
  if (text && String(text).trim()) {
    return String(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  return fallbackId ? `faculty-${fallbackId}` : '';
}

function parsePositiveInt(val) {
  const num = Number(val);
  return Number.isInteger(num) && num > 0 ? num : null;
}

function normalizeStringArray(val) {
  if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split('\n').map((item) => item.trim()).filter(Boolean);
  return [];
}

function normalizeTagArray(val) {
  if (Array.isArray(val)) return val.map((item) => String(item).trim()).filter(Boolean);
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // fallback to delimiter splitting
      }
    }
    return trimmed
      .split(/[\n,]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizePortfolio(val) {
  if (!Array.isArray(val)) return [];
  return val
    .slice(0, 4)
    .map((item) => ({
      title: String(item?.title || '').trim(),
      description: String(item?.description || '').trim(),
    }))
    .filter((item) => item.title || item.description);
}

function parseJsonField(val, fallback) {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  }
  return val;
}

function formatFacultyRow(row) {
  if (!row) return null;
  const qualifications = normalizeTagArray(parseJsonField(row.qualifications, row.qualifications));
  const expertise = normalizeTagArray(parseJsonField(row.expertise, row.expertise));
  const pubsPrimary = normalizeStringArray(parseJsonField(row.publications, []));
  const pubsLegacy = normalizeStringArray(parseJsonField(row.research_publications, []));
  const publications = pubsPrimary.length > 0 ? pubsPrimary : pubsLegacy;
  const isLeader =
    Boolean(row.is_leadership) ||
    (row.designation &&
      ['director', 'principal', 'dean'].some((kw) =>
        String(row.designation).toLowerCase().includes(kw)
      ));

  return {
    ...row,
    slug: row.slug || toSlug(row.name, row.id),
    qualifications,
    expertise,
    specializations: expertise,
    publications,
    research_publications: publications,
    is_leadership: isLeader,
    isLeadership: isLeader,
    portfolio: parseJsonField(row.portfolio, []),
    achievements: normalizeStringArray(parseJsonField(row.achievements, [])),
  };
}

function formatTrainingRow(row) {
  if (!row) return null;
  const { from_date, to_date, ...rest } = row;
  return {
    ...rest,
    fromDate: from_date ?? row.fromDate ?? '',
    toDate: to_date ?? row.toDate ?? '',
  };
}

function formatOrderedRow(row) {
  if (!row) return null;
  const { sort_order, ...rest } = row;
  return {
    ...rest,
    order: sort_order ?? row.order ?? 0,
  };
}

function formatReportRow(row) {
  if (!row) return null;
  return {
    ...row,
    documents: parseJsonField(row.documents, {}),
  };
}

async function syncSequence(tableName) {
  await query(
    `SELECT setval(pg_get_serial_sequence('${tableName}', 'id'), COALESCE((SELECT MAX(id) FROM ${tableName}), 1), (SELECT COUNT(*) > 0 FROM ${tableName}))`
  );
}

async function deleteById(tableName, id) {
  const numId = parsePositiveInt(id);
  if (!numId) return false;
  const res = await query(`DELETE FROM ${tableName} WHERE id = $1 RETURNING id`, [numId]);
  return res.rowCount > 0;
}

// --------------------------------------------------------------------------
// Schema Creation & Default Admin Bootstrap
// --------------------------------------------------------------------------

const CREATE_TABLES_SQL = `
  CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT DEFAULT 'MICM Portal Administrator',
    role TEXT DEFAULT 'superadmin',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS notices (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Admissions',
    date TEXT,
    link TEXT DEFAULT '#',
    is_new INTEGER DEFAULT 1,
    is_active INTEGER DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    app_number TEXT UNIQUE NOT NULL,
    programme TEXT NOT NULL,
    full_name TEXT NOT NULL,
    gender TEXT,
    dob TEXT,
    category TEXT,
    father_name TEXT DEFAULT '',
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT,
    qualification TEXT,
    grad_percentage TEXT,
    entrance_exam TEXT,
    entrance_roll TEXT DEFAULT '',
    entrance_score TEXT DEFAULT '',
    photo_url TEXT,
    signature_url TEXT,
    marksheet_url TEXT,
    documents_status TEXT DEFAULT 'Verified Online',
    status TEXT DEFAULT 'Submitted',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    programme TEXT,
    message TEXT DEFAULT '',
    status TEXT DEFAULT 'New',
    created_at TEXT NOT NULL,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS grievances (
    id SERIAL PRIMARY KEY,
    tracking_id TEXT UNIQUE NOT NULL,
    grievant_type TEXT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    category TEXT,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'Under Review',
    resolution_notes TEXT DEFAULT 'Forwarded to Designated Grievance Officer',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS faculty (
    id SERIAL PRIMARY KEY,
    slug TEXT,
    name TEXT NOT NULL,
    designation TEXT NOT NULL,
    department TEXT DEFAULT 'Management Studies',
    qualifications JSONB DEFAULT '[]'::jsonb,
    expertise JSONB DEFAULT '[]'::jsonb,
    publications JSONB DEFAULT '[]'::jsonb,
    email TEXT DEFAULT 'micmbbs@gmail.com',
    phone TEXT DEFAULT '+91 674 2562826',
    image_url TEXT,
    staff_type TEXT DEFAULT 'teaching',
    is_leadership BOOLEAN DEFAULT FALSE,
    father_name TEXT DEFAULT '',
    dob TEXT DEFAULT '',
    appointment_type TEXT DEFAULT '',
    mobile_no TEXT DEFAULT '',
    bio_overview TEXT DEFAULT '',
    badge_role TEXT DEFAULT 'Post-Graduate & Executive Mentorship',
    badge_affiliation TEXT DEFAULT 'National Council for Cooperative Training (NCCT)',
    office_location TEXT DEFAULT 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012',
    qualification_desc TEXT DEFAULT '',
    expertise_desc TEXT DEFAULT '',
    portfolio JSONB DEFAULT '[]'::jsonb,
    research_publications JSONB DEFAULT '[]'::jsonb,
    achievements JSONB DEFAULT '[]'::jsonb,
    order_seq INTEGER DEFAULT 9,
    created_at TEXT NOT NULL,
    updated_at TEXT
  );

  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS staff_type TEXT DEFAULT 'teaching';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS is_leadership BOOLEAN DEFAULT FALSE;
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS publications JSONB DEFAULT '[]'::jsonb;
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS father_name TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS dob TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS appointment_type TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS mobile_no TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS bio_overview TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS badge_role TEXT DEFAULT 'Post-Graduate & Executive Mentorship';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS badge_affiliation TEXT DEFAULT 'National Council for Cooperative Training (NCCT)';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS office_location TEXT DEFAULT 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS qualification_desc TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS expertise_desc TEXT DEFAULT '';
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS portfolio JSONB DEFAULT '[]'::jsonb;
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS research_publications JSONB DEFAULT '[]'::jsonb;
  ALTER TABLE faculty ADD COLUMN IF NOT EXISTS achievements JSONB DEFAULT '[]'::jsonb;

  DO $$
  BEGIN
    IF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_name = 'faculty' AND column_name = 'qualifications' AND data_type <> 'jsonb'
    ) THEN
      ALTER TABLE faculty
      ALTER COLUMN qualifications TYPE JSONB
      USING (
        CASE
          WHEN qualifications IS NULL OR btrim(qualifications) = '' THEN '[]'::jsonb
          WHEN btrim(qualifications) LIKE '[%' THEN qualifications::jsonb
          ELSE to_jsonb(ARRAY(SELECT btrim(x) FROM unnest(regexp_split_to_array(qualifications, '[,\n]+')) AS x WHERE btrim(x) <> ''))
        END
      );
      ALTER TABLE faculty ALTER COLUMN qualifications SET DEFAULT '[]'::jsonb;
    END IF;
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END $$;

  DO $$
  BEGIN
    IF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_name = 'faculty' AND column_name = 'expertise' AND data_type <> 'jsonb'
    ) THEN
      ALTER TABLE faculty
      ALTER COLUMN expertise TYPE JSONB
      USING (
        CASE
          WHEN expertise IS NULL OR btrim(expertise) = '' THEN '[]'::jsonb
          WHEN btrim(expertise) LIKE '[%' THEN expertise::jsonb
          ELSE to_jsonb(ARRAY(SELECT btrim(x) FROM unnest(regexp_split_to_array(expertise, '[,\n]+')) AS x WHERE btrim(x) <> ''))
        END
      );
      ALTER TABLE faculty ALTER COLUMN expertise SET DEFAULT '[]'::jsonb;
    END IF;
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END $$;

  UPDATE faculty
  SET publications = research_publications
  WHERE (publications IS NULL OR publications = '[]'::jsonb)
    AND research_publications IS NOT NULL
    AND research_publications <> '[]'::jsonb;

  CREATE TABLE IF NOT EXISTS banners (
    id SERIAL PRIMARY KEY,
    image_url TEXT NOT NULL,
    is_active INTEGER DEFAULT 1,
    order_seq INTEGER DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT
  );

  CREATE TABLE IF NOT EXISTS downloads (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'General',
    file_size TEXT,
    upload_date TEXT,
    file_type TEXT DEFAULT 'PDF',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS news_events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT,
    date TEXT,
    summary TEXT,
    content TEXT,
    image_url TEXT,
    is_active INTEGER DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS trainings (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    from_date TEXT DEFAULT '',
    to_date TEXT DEFAULT '',
    venue TEXT DEFAULT 'MICM Campus, Bhubaneswar',
    link TEXT DEFAULT '#',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT,
    pdf_url TEXT DEFAULT '#',
    is_new INTEGER DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS placements (
    id SERIAL PRIMARY KEY,
    student_name TEXT NOT NULL,
    company TEXT NOT NULL,
    package TEXT NOT NULL,
    year TEXT,
    image_url TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS coop_news (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT,
    link TEXT DEFAULT '#',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quick_links (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS placement_stats (
    id SERIAL PRIMARY KEY,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    subtitle TEXT DEFAULT '',
    icon_name TEXT DEFAULT 'TrendingUp',
    color_theme TEXT DEFAULT 'emerald',
    sort_order INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS recruiters (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT DEFAULT 'Cooperative',
    note TEXT DEFAULT '',
    image_url TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS internships (
    id SERIAL PRIMARY KEY,
    org TEXT NOT NULL,
    duration TEXT DEFAULT '8 Weeks',
    location TEXT DEFAULT 'Bhubaneswar',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS campus_events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT DEFAULT '',
    image_url TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS alumni (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    batch TEXT DEFAULT '',
    "current_role" TEXT DEFAULT '',
    company TEXT DEFAULT '',
    image_url TEXT,
    linkedin_url TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS alumni_requests (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    batch_year TEXT DEFAULT '',
    programme TEXT DEFAULT 'MBA',
    current_company TEXT DEFAULT '',
    designation TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    city TEXT DEFAULT '',
    message TEXT DEFAULT '',
    image_url TEXT,
    linkedin_url TEXT DEFAULT '',
    status TEXT DEFAULT 'Pending',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS gallery (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    type TEXT DEFAULT 'image',
    url TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reports (
    id SERIAL PRIMARY KEY,
    registration_number TEXT NOT NULL,
    admission_date TEXT NOT NULL,
    documents JSONB DEFAULT '{}'::jsonb,
    status TEXT DEFAULT 'Submitted',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS student_reports (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    father_name TEXT NOT NULL,
    permanent_address TEXT NOT NULL,
    current_address TEXT NOT NULL,
    registration_number TEXT NOT NULL,
    admission_date TEXT NOT NULL,
    documents JSONB DEFAULT '{}'::jsonb,
    status TEXT DEFAULT 'Pending',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS management_committee (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    designation TEXT NOT NULL DEFAULT '',
    organization TEXT NOT NULL DEFAULT '',
    committee_role TEXT NOT NULL DEFAULT 'Member',
    image_url TEXT,
    order_seq INTEGER DEFAULT 99,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS careers (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    department TEXT DEFAULT '',
    location TEXT DEFAULT 'MICM Campus, Bhubaneswar',
    job_type TEXT DEFAULT 'Full-Time',
    description TEXT DEFAULT '',
    requirements TEXT DEFAULT '',
    closing_date TEXT DEFAULT '',
    is_active INTEGER DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS career_applications (
    id SERIAL PRIMARY KEY,
    career_id INTEGER REFERENCES careers(id) ON DELETE SET NULL,
    job_title TEXT DEFAULT '',
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    qualification TEXT DEFAULT '',
    experience TEXT DEFAULT '',
    resume_url TEXT DEFAULT '',
    cover_letter TEXT DEFAULT '',
    status TEXT DEFAULT 'Submitted',
    created_at TEXT NOT NULL
  );
`;

const globalForInit = globalThis;

export async function initDatabase() {
  if (!globalForInit.pgInitPromise) {
    globalForInit.pgInitPromise = (async () => {
      await pool.query(CREATE_TABLES_SQL);
      await pool.query(
        "ALTER TABLE management_committee ADD COLUMN IF NOT EXISTS organization TEXT NOT NULL DEFAULT ''"
      );

      const { rows } = await pool.query('SELECT COUNT(*)::int AS cnt FROM admin_users');
      if (rows[0].cnt === 0) {
        await pool.query(
          `INSERT INTO admin_users (username, password_hash, full_name, role, created_at)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (username) DO NOTHING`,
          [
            'admin',
            hashPassword('admin@micm2026'),
            'MICM Portal Administrator',
            'superadmin',
            new Date().toISOString(),
          ]
        );
      }

      const { rows: teachRows } = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM faculty WHERE COALESCE(staff_type, 'teaching') <> 'non_teaching'"
      );
      if (teachRows[0].cnt === 0) {
        const now = new Date().toISOString();
        for (const prof of facultyData) {
          await pool.query(
            `INSERT INTO faculty (
              slug, name, designation, department,
              qualifications, expertise, publications, research_publications,
              email, phone, image_url, staff_type, is_leadership, order_seq, created_at
            ) VALUES (
              $1, $2, $3, $4,
              $5::jsonb, $6::jsonb, $7::jsonb, $7::jsonb,
              $8, $9, $10, 'teaching', $11, $12, $13
            )`,
            [
              prof.slug || toSlug(prof.name),
              prof.name,
              prof.designation,
              prof.department || 'Management Studies',
              JSON.stringify(normalizeTagArray(prof.qualifications)),
              JSON.stringify(normalizeTagArray(prof.expertise)),
              JSON.stringify(normalizeStringArray(prof.publications ?? prof.research_publications)),
              prof.email || 'micmbbs@gmail.com',
              prof.phone || '+91 674 2562826',
              prof.image_url || null,
              Boolean(prof.isLeadership || prof.is_leadership),
              prof.order_seq ?? 9,
              now,
            ]
          );
        }
      }

      const { rows: ntRows } = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM faculty WHERE staff_type = 'non_teaching'"
      );
      if (ntRows[0].cnt === 0) {
        const now = new Date().toISOString();
        for (const emp of nonTeachingData) {
          await pool.query(
            `INSERT INTO faculty (
              slug, name, designation, department, staff_type,
              qualifications, expertise, publications, research_publications,
              father_name, dob, appointment_type, mobile_no,
              phone, image_url, order_seq, created_at
            ) VALUES ($1, $2, $3, $4, 'non_teaching', '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, $5, $6, $7, $8, $8, $9, $10, $11)`,
            [
              toSlug(emp.name),
              emp.name,
              emp.designation,
              emp.department,
              emp.father_name || '',
              emp.dob || '',
              emp.appointment_type || 'Regular',
              emp.mobile_no || '',
              emp.image_url || null,
              emp.order_seq ?? 99,
              now,
            ]
          );
        }
      }

      const { rows: mcRows } = await pool.query(
        'SELECT COUNT(*)::int AS cnt FROM management_committee'
      );
      if (mcRows[0].cnt === 0) {
        const now = new Date().toISOString();
        for (const member of managementCommitteeData) {
          await pool.query(
            `INSERT INTO management_committee (
              name, designation, organization, committee_role, image_url, order_seq, created_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
              member.name,
              member.designation || '',
              member.organization || '',
              member.committee_role || 'Member',
              member.image_url || null,
              member.order_seq ?? 99,
              now,
            ]
          );
        }
      }
    })().catch((err) => {
      globalForInit.pgInitPromise = null;
      throw err;
    });
  }
  return globalForInit.pgInitPromise;
}

// --------------------------------------------------------------------------
// PostgreSQL Database Query Engine (Matches existing API surface & return shapes)
// --------------------------------------------------------------------------

export const db = {
  init: initDatabase,

  // Authentication
  authenticateAdmin: async (username, password) => {
    await initDatabase();
    const hash = hashPassword(password);
    const { rows } = await query(
      `SELECT id, username, full_name, role
       FROM admin_users
       WHERE username = $1 AND password_hash = $2
       LIMIT 1`,
      [username, hash]
    );
    if (rows.length === 0) return null;
    const user = rows[0];
    const token = `micm_admin_token_${user.id}_${Math.floor(100000 + Math.random() * 900000)}`;
    return {
      access_token: token,
      token_type: 'bearer',
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        role: user.role,
      },
    };
  },

  verifyToken: (authHeader) => {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
    const token = authHeader.split(' ')[1];
    return token.startsWith('micm_admin_token_');
  },

  // Notices
  getNotices: async (activeOnly = true) => {
    await initDatabase();
    const sql = activeOnly
      ? 'SELECT * FROM notices WHERE COALESCE(is_active, 1) <> 0 ORDER BY created_at DESC, id DESC'
      : 'SELECT * FROM notices ORDER BY created_at DESC, id DESC';
    const { rows } = await query(sql);
    return rows;
  },

  createNotice: async (notice) => {
    await initDatabase();
    const now = new Date();
    const dateStr =
      notice.date ||
      now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const createdAt = new Date().toISOString();
    const explicitId = parsePositiveInt(notice.id);
    if (explicitId) {
      const { rows } = await query(
        `INSERT INTO notices (id, title, category, date, link, is_new, is_active, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, 1, $7)
         RETURNING *`,
        [
          explicitId,
          notice.title,
          notice.category || 'Admissions',
          dateStr,
          notice.link || '#',
          notice.is_new !== undefined ? Number(notice.is_new) : 1,
          createdAt,
        ]
      );
      await syncSequence('notices');
      return rows[0];
    }
    const { rows } = await query(
      `INSERT INTO notices (title, category, date, link, is_new, is_active, created_at)
       VALUES ($1, $2, $3, $4, $5, 1, $6)
       RETURNING *`,
      [
        notice.title,
        notice.category || 'Admissions',
        dateStr,
        notice.link || '#',
        notice.is_new !== undefined ? Number(notice.is_new) : 1,
        createdAt,
      ]
    );
    return rows[0];
  },

  deleteNotice: async (id) => {
    await initDatabase();
    return deleteById('notices', id);
  },

  // Applications
  getApplications: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM applications ORDER BY created_at DESC, id DESC');
    return rows;
  },

  getApplicationByNumber: async (appNumber) => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM applications WHERE app_number = $1 LIMIT 1', [appNumber]);
    return rows[0] || null;
  },

  createApplication: async (app) => {
    await initDatabase();
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    const appNumber = app.app_number || `MICM-${year}-${random}`;
    const createdAt = new Date().toISOString();

    const { rows } = await query(
      `INSERT INTO applications (
        app_number, programme, full_name, gender, dob, category, father_name,
        email, phone, address, qualification, grad_percentage, entrance_exam,
        entrance_roll, entrance_score, photo_url, signature_url, marksheet_url,
        documents_status, status, created_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18,
        'Verified Online', 'Submitted', $19
      ) RETURNING *`,
      [
        appNumber,
        app.programme,
        app.full_name,
        app.gender || null,
        app.dob || null,
        app.category || null,
        app.father_name || '',
        app.email,
        app.phone,
        app.address || null,
        app.qualification || null,
        app.grad_percentage || null,
        app.entrance_exam || null,
        app.entrance_roll || '',
        app.entrance_score || '',
        app.photo_url || null,
        app.signature_url || null,
        app.marksheet_url || null,
        createdAt,
      ]
    );
    return rows[0];
  },

  // Enquiries
  getEnquiries: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC');
    return rows;
  },

  createEnquiry: async (enq) => {
    await initDatabase();
    const createdAt = new Date().toISOString();
    const { rows } = await query(
      `INSERT INTO enquiries (full_name, email, phone, programme, message, status, created_at)
       VALUES ($1, $2, $3, $4, $5, 'New', $6)
       RETURNING *`,
      [enq.full_name, enq.email, enq.phone, enq.programme || null, enq.message || '', createdAt]
    );
    return rows[0];
  },

  updateEnquiryStatus: async (id, status) => {
    await initDatabase();
    const numId = parsePositiveInt(id);
    if (!numId) return null;
    const { rows } = await query(
      'UPDATE enquiries SET status = $1, updated_at = $2 WHERE id = $3 RETURNING *',
      [status, new Date().toISOString(), numId]
    );
    return rows[0] || null;
  },

  // Grievances
  getGrievances: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM grievances ORDER BY created_at DESC, id DESC');
    return rows;
  },

  trackGrievance: async (trackingId) => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM grievances WHERE tracking_id = $1 LIMIT 1', [trackingId]);
    return rows[0] || null;
  },

  createGrievance: async (grv) => {
    await initDatabase();
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    const trackingId = grv.tracking_id || `GRV-${year}-${random}`;
    const createdAt = new Date().toISOString();

    const { rows } = await query(
      `INSERT INTO grievances (
        tracking_id, grievant_type, full_name, email, phone, category,
        subject, description, status, resolution_notes, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'Under Review', 'Forwarded to Designated Grievance Officer', $9)
      RETURNING *`,
      [
        trackingId,
        grv.grievant_type || null,
        grv.full_name,
        grv.email,
        grv.phone,
        grv.category || null,
        grv.subject,
        grv.description,
        createdAt,
      ]
    );
    return rows[0];
  },

  // Faculty
  getFaculty: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM faculty ORDER BY order_seq ASC, id ASC');
    return rows.map(formatFacultyRow);
  },

  getFacultyMember: async (idOrSlug) => {
    await initDatabase();
    if (!idOrSlug) return null;
    const clean = String(idOrSlug).trim().toLowerCase();
    const numId = parsePositiveInt(clean);

    let rows = [];
    if (numId) {
      ({ rows } = await query(
        'SELECT * FROM faculty WHERE id = $1 OR LOWER(slug) = $2 LIMIT 1',
        [numId, clean]
      ));
    } else {
      ({ rows } = await query(
        'SELECT * FROM faculty WHERE LOWER(slug) = $1 LIMIT 1',
        [clean]
      ));
    }

    if (rows.length > 0) {
      return formatFacultyRow(rows[0]);
    }

    // Fallback: match slugified name across faculty records
    const all = await query('SELECT * FROM faculty ORDER BY order_seq ASC, id ASC');
    for (const row of all.rows) {
      const formatted = formatFacultyRow(row);
      if (formatted.slug === clean || String(formatted.id) === clean || toSlug(formatted.name) === clean) {
        return formatted;
      }
    }
    return null;
  },

  createFaculty: async (fac) => {
    await initDatabase();
    const createdAt = new Date().toISOString();
    const autoSlug = fac.slug || toSlug(fac.name);
    const qualificationsJson = JSON.stringify(normalizeTagArray(fac.qualifications));
    const expertiseJson = JSON.stringify(normalizeTagArray(fac.expertise ?? fac.specializations));
    const publicationsList = normalizeStringArray(fac.publications ?? fac.research_publications);
    const publicationsJson = JSON.stringify(publicationsList);
    const portfolioJson = JSON.stringify(normalizePortfolio(fac.portfolio));
    const achievementsJson = JSON.stringify(normalizeStringArray(fac.achievements));
    const isLeadership =
      fac.is_leadership !== undefined || fac.isLeadership !== undefined
        ? Boolean(fac.is_leadership ?? fac.isLeadership)
        : ['director', 'principal', 'dean'].some((kw) =>
            String(fac.designation || '').toLowerCase().includes(kw)
          );

    const { rows } = await query(
      `INSERT INTO faculty (
        slug, name, designation, department, qualifications, expertise, publications,
        email, phone, image_url, staff_type, is_leadership, father_name, dob, appointment_type, mobile_no,
        bio_overview, badge_role, badge_affiliation,
        office_location, qualification_desc, expertise_desc,
        portfolio, research_publications, achievements, order_seq, created_at
      ) VALUES (
        $1, $2, $3, $4, $5::jsonb, $6::jsonb, $7::jsonb,
        $8, $9, $10, $11, $12, $13, $14, $15, $16,
        $17, $18, $19,
        $20, $21, $22,
        $23::jsonb, $24::jsonb, $25::jsonb, $26, $27
      ) RETURNING *`,
      [
        autoSlug || null,
        fac.name,
        fac.designation,
        fac.department || 'Management Studies',
        qualificationsJson,
        expertiseJson,
        publicationsJson,
        fac.email || 'micmbbs@gmail.com',
        fac.phone || fac.mobile_no || '+91 674 2562826',
        fac.image_url || null,
        fac.staff_type || 'teaching',
        isLeadership,
        fac.father_name || '',
        fac.dob || '',
        fac.appointment_type || '',
        fac.mobile_no || '',
        fac.bio_overview ?? fac.bio ?? '',
        fac.badge_role || 'Post-Graduate & Executive Mentorship',
        fac.badge_affiliation || 'National Council for Cooperative Training (NCCT)',
        fac.office_location || 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012',
        fac.qualification_desc || '',
        fac.expertise_desc || '',
        portfolioJson,
        publicationsJson,
        achievementsJson,
        fac.order_seq !== undefined ? Number(fac.order_seq) : 9,
        createdAt,
      ]
    );

    const created = formatFacultyRow(rows[0]);
    if (!created.slug) {
      const generatedSlug = toSlug(created.name, created.id);
      await query('UPDATE faculty SET slug = $1 WHERE id = $2', [generatedSlug, created.id]);
      created.slug = generatedSlug;
    }
    return created;
  },

  updateFaculty: async (id, facUpdates) => {
    await initDatabase();
    const numId = parsePositiveInt(id);
    if (!numId) return null;

    const existingRes = await query('SELECT * FROM faculty WHERE id = $1 LIMIT 1', [numId]);
    if (existingRes.rows.length === 0) return null;
    const current = formatFacultyRow(existingRes.rows[0]);

    const name = facUpdates.name !== undefined ? facUpdates.name : current.name;
    const slug =
      facUpdates.slug ||
      (facUpdates.name ? toSlug(facUpdates.name, numId) : current.slug || toSlug(name, numId));

    const qualifications =
      facUpdates.qualifications !== undefined
        ? normalizeTagArray(facUpdates.qualifications)
        : current.qualifications;
    const expertise =
      facUpdates.expertise !== undefined || facUpdates.specializations !== undefined
        ? normalizeTagArray(facUpdates.expertise ?? facUpdates.specializations)
        : current.expertise;
    const publications =
      facUpdates.publications !== undefined || facUpdates.research_publications !== undefined
        ? normalizeStringArray(facUpdates.publications ?? facUpdates.research_publications)
        : current.publications;
    const portfolio =
      facUpdates.portfolio !== undefined
        ? normalizePortfolio(facUpdates.portfolio)
        : current.portfolio;
    const achievements =
      facUpdates.achievements !== undefined
        ? normalizeStringArray(facUpdates.achievements)
        : current.achievements;
    const isLeadership =
      facUpdates.is_leadership !== undefined || facUpdates.isLeadership !== undefined
        ? Boolean(facUpdates.is_leadership ?? facUpdates.isLeadership)
        : current.is_leadership;

    const publicationsJson = JSON.stringify(publications);

    const { rows } = await query(
      `UPDATE faculty SET
        slug = $1,
        name = $2,
        designation = $3,
        department = $4,
        qualifications = $5::jsonb,
        expertise = $6::jsonb,
        publications = $7::jsonb,
        email = $8,
        phone = $9,
        image_url = $10,
        staff_type = $11,
        is_leadership = $12,
        father_name = $13,
        dob = $14,
        appointment_type = $15,
        mobile_no = $16,
        bio_overview = $17,
        badge_role = $18,
        badge_affiliation = $19,
        office_location = $20,
        qualification_desc = $21,
        expertise_desc = $22,
        portfolio = $23::jsonb,
        research_publications = $24::jsonb,
        achievements = $25::jsonb,
        order_seq = $26,
        updated_at = $27
      WHERE id = $28
      RETURNING *`,
      [
        slug,
        name,
        facUpdates.designation !== undefined ? facUpdates.designation : current.designation,
        facUpdates.department !== undefined ? facUpdates.department : current.department,
        JSON.stringify(qualifications),
        JSON.stringify(expertise),
        publicationsJson,
        facUpdates.email !== undefined ? facUpdates.email : current.email,
        facUpdates.phone !== undefined ? facUpdates.phone : current.phone,
        facUpdates.image_url !== undefined ? facUpdates.image_url : current.image_url,
        facUpdates.staff_type !== undefined ? facUpdates.staff_type : current.staff_type || 'teaching',
        isLeadership,
        facUpdates.father_name !== undefined ? facUpdates.father_name : current.father_name || '',
        facUpdates.dob !== undefined ? facUpdates.dob : current.dob || '',
        facUpdates.appointment_type !== undefined ? facUpdates.appointment_type : current.appointment_type || '',
        facUpdates.mobile_no !== undefined ? facUpdates.mobile_no : current.mobile_no || '',
        facUpdates.bio_overview !== undefined
          ? facUpdates.bio_overview
          : facUpdates.bio !== undefined
          ? facUpdates.bio
          : current.bio_overview,
        facUpdates.badge_role !== undefined ? facUpdates.badge_role : current.badge_role,
        facUpdates.badge_affiliation !== undefined ? facUpdates.badge_affiliation : current.badge_affiliation,
        facUpdates.office_location !== undefined ? facUpdates.office_location : current.office_location,
        facUpdates.qualification_desc !== undefined ? facUpdates.qualification_desc : current.qualification_desc,
        facUpdates.expertise_desc !== undefined ? facUpdates.expertise_desc : current.expertise_desc,
        JSON.stringify(portfolio),
        publicationsJson,
        JSON.stringify(achievements),
        facUpdates.order_seq !== undefined ? Number(facUpdates.order_seq) : current.order_seq,
        new Date().toISOString(),
        numId,
      ]
    );
    return formatFacultyRow(rows[0]);
  },

  deleteFaculty: async (id) => {
    await initDatabase();
    return deleteById('faculty', id);
  },

  // Banners
  getBanners: async (activeOnly = true) => {
    await initDatabase();
    const sql = activeOnly
      ? 'SELECT * FROM banners WHERE COALESCE(is_active, 1) <> 0 ORDER BY order_seq ASC, id ASC'
      : 'SELECT * FROM banners ORDER BY order_seq ASC, id ASC';
    const { rows } = await query(sql);
    return rows;
  },

  createBanner: async (bannerData) => {
    await initDatabase();
    const { rows: cntRows } = await query('SELECT COUNT(*)::int AS cnt FROM banners');
    const count = cntRows[0].cnt;
    const isActive = bannerData.is_active !== undefined ? (bannerData.is_active ? 1 : 0) : 1;
    const orderSeq = bannerData.order_seq !== undefined ? Number(bannerData.order_seq) : count + 1;
    const createdAt = new Date().toISOString();

    const { rows } = await query(
      `INSERT INTO banners (image_url, is_active, order_seq, created_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [bannerData.image_url, isActive, orderSeq, createdAt]
    );
    return rows[0];
  },

  updateBanner: async (id, bannerData) => {
    await initDatabase();
    const numId = parsePositiveInt(id);
    if (!numId) return null;

    const existing = await query('SELECT * FROM banners WHERE id = $1 LIMIT 1', [numId]);
    if (existing.rows.length === 0) return null;
    const cur = existing.rows[0];

    const { rows } = await query(
      `UPDATE banners
       SET image_url = $1, is_active = $2, order_seq = $3, updated_at = $4
       WHERE id = $5
       RETURNING *`,
      [
        bannerData.image_url !== undefined ? bannerData.image_url : cur.image_url,
        bannerData.is_active !== undefined ? (bannerData.is_active ? 1 : 0) : cur.is_active,
        bannerData.order_seq !== undefined ? Number(bannerData.order_seq) : cur.order_seq,
        new Date().toISOString(),
        numId,
      ]
    );
    return rows[0];
  },

  deleteBanner: async (id) => {
    await initDatabase();
    return deleteById('banners', id);
  },

  // Downloads
  getDownloads: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM downloads ORDER BY created_at DESC, id DESC');
    return rows;
  },

  // News Events
  getNews: async () => {
    await initDatabase();
    const { rows } = await query(
      'SELECT * FROM news_events WHERE COALESCE(is_active, 1) <> 0 ORDER BY created_at DESC, id DESC'
    );
    return rows;
  },

  // Trainings
  getTrainings: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM trainings ORDER BY created_at DESC, id DESC');
    return rows.map(formatTrainingRow);
  },

  createTraining: async (training) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO trainings (title, from_date, to_date, venue, link, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        training.title || '',
        training.fromDate || training.from_date || '',
        training.toDate || training.to_date || '',
        training.venue || 'MICM Campus, Bhubaneswar',
        training.link || '#',
        new Date().toISOString(),
      ]
    );
    return formatTrainingRow(rows[0]);
  },

  deleteTraining: async (id) => {
    await initDatabase();
    return deleteById('trainings', id);
  },

  // Announcements
  getAnnouncements: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM announcements ORDER BY created_at DESC, id DESC');
    return rows;
  },

  createAnnouncement: async (ann) => {
    await initDatabase();
    const dateStr =
      ann.date ||
      new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const isNew = ann.is_new !== undefined ? (ann.is_new ? 1 : 0) : 1;
    const { rows } = await query(
      `INSERT INTO announcements (title, date, pdf_url, is_new, created_at)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [ann.title || '', dateStr, ann.pdf_url || '#', isNew, new Date().toISOString()]
    );
    return rows[0];
  },

  deleteAnnouncement: async (id) => {
    await initDatabase();
    return deleteById('announcements', id);
  },

  // Placements
  getPlacements: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM placements ORDER BY created_at DESC, id DESC');
    return rows;
  },

  createPlacement: async (plc) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO placements (student_name, company, package, year, image_url, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        plc.student_name || '',
        plc.company || '',
        plc.package || '',
        plc.year || new Date().getFullYear().toString(),
        plc.image_url || '',
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deletePlacement: async (id) => {
    await initDatabase();
    return deleteById('placements', id);
  },

  // Cooperative News
  getCoopNews: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM coop_news ORDER BY created_at DESC, id DESC');
    return rows;
  },

  createCoopNews: async (item) => {
    await initDatabase();
    const dateStr =
      item.date ||
      new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
    const { rows } = await query(
      `INSERT INTO coop_news (title, date, link, created_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [item.title || '', dateStr, item.link || '#', new Date().toISOString()]
    );
    return rows[0];
  },

  deleteCoopNews: async (id) => {
    await initDatabase();
    return deleteById('coop_news', id);
  },

  // Quick Links
  getQuickLinks: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM quick_links ORDER BY sort_order ASC, id ASC');
    return rows.map(formatOrderedRow);
  },

  createQuickLink: async (linkData) => {
    await initDatabase();
    const { rows: cntRows } = await query('SELECT COUNT(*)::int AS cnt FROM quick_links');
    const sortOrder = linkData.order !== undefined ? Number(linkData.order) : cntRows[0].cnt + 1;
    const { rows } = await query(
      `INSERT INTO quick_links (title, url, sort_order, created_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [linkData.title || '', linkData.url || '#', sortOrder, new Date().toISOString()]
    );
    return formatOrderedRow(rows[0]);
  },

  deleteQuickLink: async (id) => {
    await initDatabase();
    return deleteById('quick_links', id);
  },

  // Placement Stats
  getPlacementStats: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM placement_stats ORDER BY sort_order ASC, id ASC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [1, 'Highest Package Offered', '₹ 9.5 LPA', 'Agribusiness & Banking Sector', 'TrendingUp', 'emerald', 1, now],
        [2, 'Average Package', '₹ 5.8 LPA', 'Across Core Sectors', 'Award', 'sky', 2, now],
        [3, 'Placement Percentage', '92.4%', 'Batch 2023-25 Placed', 'Users', 'amber', 3, now],
        [4, 'Corporate & Co-op Partners', '45+', 'Active Recruiting Partners', 'Building2', 'indigo', 4, now],
      ];
      for (const d of defaults) {
        await query(
          `INSERT INTO placement_stats (id, label, value, subtitle, icon_name, color_theme, sort_order, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING`,
          d
        );
      }
      await syncSequence('placement_stats');
      ({ rows } = await query('SELECT * FROM placement_stats ORDER BY sort_order ASC, id ASC'));
    }
    return rows.map(formatOrderedRow);
  },

  createPlacementStat: async (statData) => {
    await initDatabase();
    const { rows: cntRows } = await query('SELECT COUNT(*)::int AS cnt FROM placement_stats');
    const sortOrder = statData.order !== undefined ? Number(statData.order) : cntRows[0].cnt + 1;
    const { rows } = await query(
      `INSERT INTO placement_stats (label, value, subtitle, icon_name, color_theme, sort_order, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        statData.label || '',
        statData.value || '',
        statData.subtitle || '',
        statData.icon_name || 'TrendingUp',
        statData.color_theme || 'emerald',
        sortOrder,
        new Date().toISOString(),
      ]
    );
    return formatOrderedRow(rows[0]);
  },

  deletePlacementStat: async (id) => {
    await initDatabase();
    return deleteById('placement_stats', id);
  },

  // Recruiters
  getRecruiters: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM recruiters ORDER BY id ASC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [1, 'AMUL (GCMMF)', 'Cooperative Agribusiness', 'Regular Recruiter'],
        [2, 'IFFCO', 'Fertiliser & Rural Marketing', 'Core Partner'],
        [3, 'KRIBHCO', 'Agriculture & Fertiliser', 'Regular Recruiter'],
        [4, 'NAFED', 'Agricultural Marketing', 'National Partner'],
        [5, 'Odisha State Co-op Bank (OSCB)', 'Banking & Financial', 'State Apex Bank'],
        [6, 'HDFC Bank Ltd.', 'Retail & Rural Banking', 'Commercial Bank'],
        [7, 'ICICI Bank', 'Agri-Business Group', 'Commercial Bank'],
        [8, 'Mother Dairy Fruit & Vegetable', 'FMCG & Dairy', 'Dairy Giant'],
        [9, 'OMFED (Odisha)', 'State Dairy Federation', 'State Cooperative'],
        [10, 'VNR Seeds Pvt. Ltd.', 'Seed & Agri-Inputs', 'Agribusiness'],
        [11, 'Mahyco Seeds', 'Agricultural Biotechnology', 'Corporate Partner'],
        [12, 'Federal Bank', 'Banking Services', 'BFSI Partner'],
        [13, 'Axis Bank', 'Rural & Inclusive Banking', 'BFSI Partner'],
        [14, 'Samunnati Financial Intermediation', 'Agri-Value Chain Finance', 'Agri-Fintech'],
        [15, 'IFFCO Kisan Sanchar Ltd.', 'ICT & Agri Services', 'Agri-Tech'],
        [16, 'Reliance Retail (Jio Krishi)', 'Rural Supply Chain', 'Supply Chain'],
      ];
      for (const [id, name, category, note] of defaults) {
        await query(
          `INSERT INTO recruiters (id, name, category, note, image_url, created_at)
           VALUES ($1, $2, $3, $4, NULL, $5) ON CONFLICT (id) DO NOTHING`,
          [id, name, category, note, now]
        );
      }
      await syncSequence('recruiters');
      ({ rows } = await query('SELECT * FROM recruiters ORDER BY id ASC'));
    }
    return rows;
  },

  createRecruiter: async (recruiterData) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO recruiters (name, category, note, image_url, created_at)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        recruiterData.name || '',
        recruiterData.category || 'Cooperative',
        recruiterData.note || '',
        recruiterData.image_url || null,
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteRecruiter: async (id) => {
    await initDatabase();
    return deleteById('recruiters', id);
  },

  // Internships
  getInternships: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM internships ORDER BY id ASC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [1, 'National Cooperative Development Corporation (NCDC)', '8 Weeks', 'New Delhi / Bhubaneswar'],
        [2, 'NABARD (National Bank for Agriculture and Rural Development)', '8 Weeks', 'Regional Offices'],
        [3, 'Odisha State Agricultural Marketing Board (OSAMB)', '8 Weeks', 'Bhubaneswar'],
        [4, 'Bhubaneswar District Co-operative Central Bank (BDCCB)', '8 Weeks', 'Odisha'],
        [5, 'CAMPCO Ltd.', '8 Weeks', 'Mangalore'],
        [6, 'Markfed Odisha', '8 Weeks', 'Bhubaneswar'],
      ];
      for (const [id, org, duration, location] of defaults) {
        await query(
          `INSERT INTO internships (id, org, duration, location, created_at)
           VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO NOTHING`,
          [id, org, duration, location, now]
        );
      }
      await syncSequence('internships');
      ({ rows } = await query('SELECT * FROM internships ORDER BY id ASC'));
    }
    return rows;
  },

  createInternship: async (internshipData) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO internships (org, duration, location, created_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        internshipData.org || '',
        internshipData.duration || '8 Weeks',
        internshipData.location || 'Bhubaneswar',
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteInternship: async (id) => {
    await initDatabase();
    return deleteById('internships', id);
  },

  // Campus Events
  getCampusEvents: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM campus_events ORDER BY id DESC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [
          1,
          '71st All India Cooperative Week Celebrations',
          '14 - 20 November 2024',
          'Annual celebrations featuring technical sessions on Cooperative Governance, youth participation, and exhibitions displaying cooperative success stories across Odisha.',
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
        ],
        [
          2,
          'National Seminar on PACS Computerization & Cybersecurity',
          '28 October 2024',
          'Eminent cooperative leaders, NABARD representatives, and IT experts convened at MICM to discuss modern ERP implementation and cyber resilience for primary cooperatives.',
          'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
        ],
        [
          3,
          "Annual Sports & Cultural Meet 'SAMANWAYA'",
          '15 January 2025',
          'Two-day annual inter-departmental sports tournament and cultural festival celebrating camaraderie, talent, and teamwork among MBA and HDCM students.',
          'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
        ],
      ];
      for (const [id, title, date, description, imageUrl] of defaults) {
        await query(
          `INSERT INTO campus_events (id, title, date, description, image_url, created_at)
           VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING`,
          [id, title, date, description, imageUrl, now]
        );
      }
      await syncSequence('campus_events');
      ({ rows } = await query('SELECT * FROM campus_events ORDER BY id DESC'));
    }
    return rows;
  },

  createCampusEvent: async (eventData) => {
    await initDatabase();
    const dateStr =
      eventData.date ||
      new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const { rows } = await query(
      `INSERT INTO campus_events (title, date, description, image_url, created_at)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        eventData.title || '',
        dateStr,
        eventData.description || '',
        eventData.image_url || null,
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteCampusEvent: async (id) => {
    await initDatabase();
    return deleteById('campus_events', id);
  },

  // Alumni
  getAlumni: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM alumni ORDER BY id ASC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [1, 'Sri Debasis Mohapatra', 'MBA 1996-98', 'General Manager', 'Odisha State Cooperative Bank (OSCB)', null, 'https://linkedin.com'],
        [2, 'Ms. Priyanka Samal', 'MBA 2010-12', 'Deputy Zonal Manager (Agri-Business)', 'HDFC Bank Ltd.', null, 'https://linkedin.com'],
        [3, 'Sri Soumyaranjan Jena', 'MBA 2014-16', 'Regional Marketing Manager', 'AMUL (GCMMF)', null, 'https://linkedin.com'],
        [4, 'Sri Prasanna Kumar Nayak', 'HDCM 2003-04', 'Managing Director', 'District Central Cooperative Bank (DCCB)', null, 'https://linkedin.com'],
      ];
      for (const [id, name, batch, currentRole, company, imageUrl, linkedinUrl] of defaults) {
        await query(
          `INSERT INTO alumni (id, name, batch, "current_role", company, image_url, linkedin_url, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING`,
          [id, name, batch, currentRole, company, imageUrl, linkedinUrl, now]
        );
      }
      await syncSequence('alumni');
      ({ rows } = await query('SELECT * FROM alumni ORDER BY id ASC'));
    }
    return rows;
  },

  createAlumni: async (alumniData) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO alumni (name, batch, "current_role", company, image_url, linkedin_url, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        alumniData.name || '',
        alumniData.batch || '',
        alumniData.current_role || '',
        alumniData.company || '',
        alumniData.image_url || null,
        alumniData.linkedin_url || '',
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteAlumni: async (id) => {
    await initDatabase();
    return deleteById('alumni', id);
  },

  // Alumni Requests (Public Submissions)
  getAlumniRequests: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM alumni_requests ORDER BY id DESC');
    return rows;
  },

  createAlumniRequest: async (reqData) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO alumni_requests (
        full_name, batch_year, programme, current_company, designation,
        email, phone, city, message, image_url, linkedin_url, status, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *`,
      [
        reqData.full_name || '',
        reqData.batch_year || '',
        reqData.programme || 'MBA',
        reqData.current_company || '',
        reqData.designation || '',
        reqData.email || '',
        reqData.phone || '',
        reqData.city || '',
        reqData.message || '',
        reqData.image_url || null,
        reqData.linkedin_url || '',
        reqData.status || 'Pending',
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteAlumniRequest: async (id) => {
    await initDatabase();
    return deleteById('alumni_requests', id);
  },

  // Gallery CMS (Images & Videos)
  getGallery: async () => {
    await initDatabase();
    let { rows } = await query('SELECT * FROM gallery ORDER BY id DESC');
    if (rows.length === 0) {
      const now = new Date().toISOString();
      const defaults = [
        [1, 'MICM Campus Green Environment & Administrative Block', 'image', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80'],
        [2, 'Annual Convocation & Degree Awarding Ceremony', 'image', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80'],
        [3, 'State Cooperative Leadership Seminar & Technical Workshop', 'image', 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'],
        [4, 'MICM Institutional Documentary & Training Facilities', 'video', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
        [5, 'Advanced Computer Lab & Digital ERP Training Session', 'image', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80'],
        [6, 'National Cooperative Development Conference Highlights', 'video', 'https://www.youtube.com/watch?v=ScMzIvxBSi4'],
      ];
      for (const [id, title, type, url] of defaults) {
        await query(
          `INSERT INTO gallery (id, title, type, url, created_at)
           VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO NOTHING`,
          [id, title, type, url, now]
        );
      }
      await syncSequence('gallery');
      ({ rows } = await query('SELECT * FROM gallery ORDER BY id DESC'));
    }
    return rows;
  },

  createGalleryItem: async (itemData) => {
    await initDatabase();
    const { rows } = await query(
      `INSERT INTO gallery (title, type, url, created_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [itemData.title || '', itemData.type || 'image', itemData.url || '', new Date().toISOString()]
    );
    return rows[0];
  },

  deleteGalleryItem: async (id) => {
    await initDatabase();
    return deleteById('gallery', id);
  },

  // Student Reporting (reports table)
  getReports: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM reports ORDER BY created_at DESC, id DESC');
    return rows.map(formatReportRow);
  },

  createReport: async (reportData) => {
    await initDatabase();
    const docsObj = reportData.documents || {};
    const documents = {
      payment_slips: docsObj.payment_slips || '',
      tenth_certificate: docsObj.tenth_certificate || '',
      tenth_marksheet: docsObj.tenth_marksheet || '',
      twelfth_certificate: docsObj.twelfth_certificate || '',
      twelfth_marksheet: docsObj.twelfth_marksheet || '',
      graduation_certificate: docsObj.graduation_certificate || '',
      graduation_marksheet: docsObj.graduation_marksheet || '',
      college_leaving_certificate: docsObj.college_leaving_certificate || '',
      entrance_exam_rank_card: docsObj.entrance_exam_rank_card || '',
    };
    const { rows } = await query(
      `INSERT INTO reports (registration_number, admission_date, documents, status, created_at)
       VALUES ($1, $2, $3::jsonb, $4, $5)
       RETURNING *`,
      [
        String(reportData.registration_number || '').trim(),
        String(reportData.admission_date || '').trim(),
        JSON.stringify(documents),
        reportData.status || 'Submitted',
        new Date().toISOString(),
      ]
    );
    return formatReportRow(rows[0]);
  },

  deleteReport: async (id) => {
    await initDatabase();
    return deleteById('reports', id);
  },

  // Student Reports (student_reports table)
  getStudentReports: async () => {
    await initDatabase();
    const { rows } = await query('SELECT * FROM student_reports ORDER BY created_at DESC, id DESC');
    return rows.map(formatReportRow);
  },

  createStudentReport: async (reportData) => {
    await initDatabase();
    const docsObj = reportData.documents || {};
    const documents = {
      payment_slips: docsObj.payment_slips || '',
      '10th_cert': docsObj['10th_cert'] || '',
      '10th_marksheet': docsObj['10th_marksheet'] || '',
      '12th_cert': docsObj['12th_cert'] || '',
      '12th_marksheet': docsObj['12th_marksheet'] || '',
      grad_cert: docsObj.grad_cert || '',
      grad_marksheet: docsObj.grad_marksheet || '',
      lc: docsObj.lc || '',
      rank_card: docsObj.rank_card || '',
    };
    const { rows } = await query(
      `INSERT INTO student_reports (
        name, email, father_name, permanent_address, current_address,
        registration_number, admission_date, documents, status, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10)
      RETURNING *`,
      [
        String(reportData.name || '').trim(),
        String(reportData.email || '').trim(),
        String(reportData.father_name || '').trim(),
        String(reportData.permanent_address || '').trim(),
        String(reportData.current_address || '').trim(),
        String(reportData.registration_number || '').trim(),
        String(reportData.admission_date || '').trim(),
        JSON.stringify(documents),
        reportData.status || 'Pending',
        new Date().toISOString(),
      ]
    );
    return formatReportRow(rows[0]);
  },

  deleteStudentReport: async (id) => {
    await initDatabase();
    return deleteById('student_reports', id);
  },

  // Management Committee
  getManagementCommittee: async () => {
    await initDatabase();
    const { rows } = await query(
      'SELECT * FROM management_committee ORDER BY order_seq ASC, id ASC'
    );
    return rows;
  },

  createManagementMember: async (data) => {
    await initDatabase();
    const orderSeq =
      data.order_seq !== undefined && data.order_seq !== '' && !isNaN(Number(data.order_seq))
        ? Number(data.order_seq)
        : 99;
    const { rows } = await query(
      `INSERT INTO management_committee (name, designation, organization, committee_role, image_url, order_seq, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        String(data.name || '').trim(),
        String(data.designation || '').trim(),
        String(data.organization || '').trim(),
        String(data.committee_role || 'Member').trim(),
        data.image_url || null,
        orderSeq,
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  updateManagementMember: async (id, data) => {
    await initDatabase();
    const numId = parsePositiveInt(id);
    if (!numId) return null;

    const existing = await query(
      'SELECT * FROM management_committee WHERE id = $1 LIMIT 1',
      [numId]
    );
    if (existing.rows.length === 0) return null;
    const cur = existing.rows[0];

    const orderSeq =
      data.order_seq !== undefined && data.order_seq !== '' && !isNaN(Number(data.order_seq))
        ? Number(data.order_seq)
        : cur.order_seq;

    const { rows } = await query(
      `UPDATE management_committee
       SET name = $1, designation = $2, organization = $3, committee_role = $4, image_url = $5, order_seq = $6
       WHERE id = $7
       RETURNING *`,
      [
        data.name !== undefined ? String(data.name).trim() : cur.name,
        data.designation !== undefined ? String(data.designation).trim() : cur.designation,
        data.organization !== undefined ? String(data.organization).trim() : (cur.organization || ''),
        data.committee_role !== undefined ? String(data.committee_role).trim() : cur.committee_role,
        data.image_url !== undefined ? data.image_url : cur.image_url,
        orderSeq,
        numId,
      ]
    );
    return rows[0];
  },

  deleteManagementMember: async (id) => {
    await initDatabase();
    return deleteById('management_committee', id);
  },

  // Careers & Job Applications
  getCareers: async (activeOnly = false) => {
    await initDatabase();
    const sql = activeOnly
      ? 'SELECT * FROM careers WHERE COALESCE(is_active, 1) <> 0 ORDER BY created_at DESC, id DESC'
      : 'SELECT * FROM careers ORDER BY created_at DESC, id DESC';
    const { rows } = await query(sql);
    return rows;
  },

  createCareer: async (data) => {
    await initDatabase();
    const isActive = data.is_active !== undefined ? (data.is_active ? 1 : 0) : 1;
    const { rows } = await query(
      `INSERT INTO careers (
        title, department, location, job_type, description,
        requirements, closing_date, is_active, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        String(data.title || '').trim(),
        String(data.department || '').trim(),
        String(data.location || 'MICM Campus, Bhubaneswar').trim(),
        String(data.job_type || 'Full-Time').trim(),
        String(data.description || '').trim(),
        String(data.requirements || '').trim(),
        String(data.closing_date || '').trim(),
        isActive,
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteCareer: async (id) => {
    await initDatabase();
    return deleteById('careers', id);
  },

  getCareerApplications: async () => {
    await initDatabase();
    const { rows } = await query(
      `SELECT ca.*, COALESCE(NULLIF(ca.job_title, ''), c.title, '') AS job_title
       FROM career_applications ca
       LEFT JOIN careers c ON ca.career_id = c.id
       ORDER BY ca.created_at DESC, ca.id DESC`
    );
    return rows;
  },

  createCareerApplication: async (data) => {
    await initDatabase();
    const careerId = parsePositiveInt(data.career_id);
    let jobTitle = String(data.job_title || '').trim();
    if (!jobTitle && careerId) {
      const cRes = await query('SELECT title FROM careers WHERE id = $1 LIMIT 1', [careerId]);
      if (cRes.rows.length > 0) jobTitle = cRes.rows[0].title;
    }
    const { rows } = await query(
      `INSERT INTO career_applications (
        career_id, job_title, full_name, email, phone,
        qualification, experience, resume_url, cover_letter, status, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *`,
      [
        careerId,
        jobTitle,
        String(data.full_name || '').trim(),
        String(data.email || '').trim(),
        String(data.phone || '').trim(),
        String(data.qualification || '').trim(),
        String(data.experience || '').trim(),
        String(data.resume_url || '').trim(),
        String(data.cover_letter || '').trim(),
        String(data.status || 'Submitted').trim(),
        new Date().toISOString(),
      ]
    );
    return rows[0];
  },

  deleteCareerApplication: async (id) => {
    await initDatabase();
    return deleteById('career_applications', id);
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    await initDatabase();
    const { rows } = await query(`
      SELECT
        (SELECT COUNT(*)::int FROM enquiries) AS enquiries_total,
        (SELECT COUNT(*)::int FROM applications) AS applications_total,
        (SELECT COUNT(*)::int FROM notices WHERE COALESCE(is_active, 1) <> 0) AS active_notices,
        (SELECT COUNT(*)::int FROM grievances) AS grievances_total,
        (SELECT COUNT(*)::int FROM faculty) AS faculty_members,
        (SELECT COUNT(*)::int FROM banners) AS banners_total,
        (SELECT COUNT(*)::int FROM trainings) AS trainings_total,
        (SELECT COUNT(*)::int FROM announcements) AS announcements_total,
        (SELECT COUNT(*)::int FROM placements) AS placements_total,
        (SELECT COUNT(*)::int FROM coop_news) AS coop_news_total,
        (SELECT COUNT(*)::int FROM quick_links) AS quick_links_total,
        (SELECT COUNT(*)::int FROM placement_stats) AS placement_stats_total,
        (SELECT COUNT(*)::int FROM recruiters) AS recruiters_total,
        (SELECT COUNT(*)::int FROM internships) AS internships_total,
        (SELECT COUNT(*)::int FROM campus_events) AS campus_events_total,
        (SELECT COUNT(*)::int FROM alumni) AS alumni_total,
        (SELECT COUNT(*)::int FROM alumni_requests) AS alumni_requests_total,
        (SELECT COUNT(*)::int FROM gallery) AS gallery_total,
        (SELECT COUNT(*)::int FROM reports) AS reports_total,
        (SELECT COUNT(*)::int FROM student_reports) AS student_reports_total,
        (SELECT COUNT(*)::int FROM management_committee) AS management_committee_total,
        (SELECT COUNT(*)::int FROM careers) AS careers_total,
        (SELECT COUNT(*)::int FROM career_applications) AS career_applications_total
    `);

    return {
      ...rows[0],
      server_status: 'Online (AWS RDS PostgreSQL & Next.js)',
      last_backup: new Date().toLocaleString('en-GB'),
    };
  },
};

export default db;
