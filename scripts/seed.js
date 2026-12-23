import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

// Load .env.local if present so `node scripts/seed.js` works standalone
const envPath = path.join(rootDir, '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const { pool, query } = await import('../src/lib/pg.js');
const { initDatabase } = await import('../src/lib/db.js');

const jsonPath = path.join(rootDir, 'data', 'micm_portal.json');

const TABLES = [
  {
    key: 'admin_users',
    table: 'admin_users',
    label: 'Admin Users',
    cols: ['id', 'username', 'password_hash', 'full_name', 'role', 'created_at'],
    mapRow: (r, now) => [r.id, r.username, r.password_hash, r.full_name || 'MICM Portal Administrator', r.role || 'superadmin', r.created_at || now],
  },
  {
    key: 'notices',
    table: 'notices',
    label: 'Notices',
    cols: ['id', 'title', 'category', 'date', 'link', 'is_new', 'is_active', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.category || 'Admissions', r.date || '', r.link || '#', r.is_new ?? 1, r.is_active ?? 1, r.created_at || now],
  },
  {
    key: 'applications',
    table: 'applications',
    label: 'Applications',
    cols: [
      'id', 'app_number', 'programme', 'full_name', 'gender', 'dob', 'category', 'father_name',
      'email', 'phone', 'address', 'qualification', 'grad_percentage', 'entrance_exam',
      'entrance_roll', 'entrance_score', 'photo_url', 'signature_url', 'marksheet_url',
      'documents_status', 'status', 'created_at',
    ],
    mapRow: (r, now) => [
      r.id, r.app_number, r.programme, r.full_name, r.gender || null, r.dob || null, r.category || null, r.father_name || '',
      r.email, r.phone, r.address || null, r.qualification || null, r.grad_percentage || null, r.entrance_exam || null,
      r.entrance_roll || '', r.entrance_score || '', r.photo_url || null, r.signature_url || null, r.marksheet_url || null,
      r.documents_status || 'Verified Online', r.status || 'Submitted', r.created_at || now,
    ],
  },
  {
    key: 'enquiries',
    table: 'enquiries',
    label: 'Enquiries',
    cols: ['id', 'full_name', 'email', 'phone', 'programme', 'message', 'status', 'created_at'],
    mapRow: (r, now) => [r.id, r.full_name, r.email, r.phone, r.programme || null, r.message || '', r.status || 'New', r.created_at || now],
  },
  {
    key: 'grievances',
    table: 'grievances',
    label: 'Grievances',
    cols: ['id', 'tracking_id', 'grievant_type', 'full_name', 'email', 'phone', 'category', 'subject', 'description', 'status', 'resolution_notes', 'created_at'],
    mapRow: (r, now) => [r.id, r.tracking_id, r.grievant_type || null, r.full_name, r.email, r.phone, r.category || null, r.subject, r.description, r.status || 'Under Review', r.resolution_notes || 'Forwarded to Designated Grievance Officer', r.created_at || now],
  },
  {
    key: 'faculty',
    table: 'faculty',
    label: 'Faculty Members',
    cols: [
      'id', 'slug', 'name', 'designation', 'department', 'qualifications', 'expertise', 'email', 'phone', 'image_url',
      'bio_overview', 'badge_role', 'badge_affiliation', 'office_location', 'qualification_desc', 'expertise_desc',
      'portfolio', 'research_publications', 'achievements', 'order_seq', 'created_at',
    ],
    jsonCols: new Set(['portfolio', 'research_publications', 'achievements']),
    mapRow: (r, now) => [
      r.id,
      r.slug || (r.name ? r.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `faculty-${r.id}`),
      r.name,
      r.designation,
      r.department || 'Management Studies',
      r.qualifications || null,
      r.expertise || null,
      r.email || 'micmbbs@gmail.com',
      r.phone || '+91 674 2562826',
      r.image_url || null,
      r.bio_overview || r.bio || '',
      r.badge_role || 'Post-Graduate & Executive Mentorship',
      r.badge_affiliation || 'National Council for Cooperative Training (NCCT)',
      r.office_location || 'Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012',
      r.qualification_desc || '',
      r.expertise_desc || '',
      JSON.stringify(Array.isArray(r.portfolio) ? r.portfolio : []),
      JSON.stringify(Array.isArray(r.research_publications) ? r.research_publications : []),
      JSON.stringify(Array.isArray(r.achievements) ? r.achievements : []),
      r.order_seq ?? 9,
      r.created_at || now,
    ],
  },
  {
    key: 'banners',
    table: 'banners',
    label: 'Banners',
    cols: ['id', 'image_url', 'is_active', 'order_seq', 'created_at'],
    mapRow: (r, now) => [r.id, r.image_url, r.is_active ?? 1, r.order_seq ?? 1, r.created_at || now],
  },
  {
    key: 'downloads',
    table: 'downloads',
    label: 'Downloads',
    cols: ['id', 'title', 'category', 'file_size', 'upload_date', 'file_type', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.category || 'General', r.file_size || null, r.upload_date || null, r.file_type || 'PDF', r.created_at || now],
  },
  {
    key: 'news_events',
    table: 'news_events',
    label: 'News & Events',
    cols: ['id', 'title', 'category', 'date', 'summary', 'content', 'image_url', 'is_active', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.category || null, r.date || null, r.summary || null, r.content || null, r.image_url || null, r.is_active ?? 1, r.created_at || now],
  },
  {
    key: 'trainings',
    table: 'trainings',
    label: 'Trainings',
    cols: ['id', 'title', 'from_date', 'to_date', 'venue', 'link', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.fromDate || r.from_date || '', r.toDate || r.to_date || '', r.venue || 'MICM Campus, Bhubaneswar', r.link || '#', r.created_at || now],
  },
  {
    key: 'announcements',
    table: 'announcements',
    label: 'Announcements',
    cols: ['id', 'title', 'date', 'pdf_url', 'is_new', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.date || '', r.pdf_url || '#', r.is_new ?? 1, r.created_at || now],
  },
  {
    key: 'placements',
    table: 'placements',
    label: 'Placements',
    cols: ['id', 'student_name', 'company', 'package', 'year', 'image_url', 'created_at'],
    mapRow: (r, now) => [r.id, r.student_name, r.company, r.package, r.year || '', r.image_url || '', r.created_at || now],
  },
  {
    key: 'coop_news',
    table: 'coop_news',
    label: 'Cooperative News',
    cols: ['id', 'title', 'date', 'link', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.date || '', r.link || '#', r.created_at || now],
  },
  {
    key: 'quick_links',
    table: 'quick_links',
    label: 'Quick Links',
    cols: ['id', 'title', 'url', 'sort_order', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.url, r.order ?? r.sort_order ?? 0, r.created_at || now],
  },
  {
    key: 'placement_stats',
    table: 'placement_stats',
    label: 'Placement Stats',
    cols: ['id', 'label', 'value', 'subtitle', 'icon_name', 'color_theme', 'sort_order', 'created_at'],
    mapRow: (r, now) => [r.id, r.label, r.value, r.subtitle || '', r.icon_name || 'TrendingUp', r.color_theme || 'emerald', r.order ?? r.sort_order ?? 0, r.created_at || now],
  },
  {
    key: 'recruiters',
    table: 'recruiters',
    label: 'Recruiters',
    cols: ['id', 'name', 'category', 'note', 'image_url', 'created_at'],
    mapRow: (r, now) => [r.id, r.name, r.category || 'Cooperative', r.note || '', r.image_url || null, r.created_at || now],
  },
  {
    key: 'internships',
    table: 'internships',
    label: 'Internships',
    cols: ['id', 'org', 'duration', 'location', 'created_at'],
    mapRow: (r, now) => [r.id, r.org, r.duration || '8 Weeks', r.location || 'Bhubaneswar', r.created_at || now],
  },
  {
    key: 'campus_events',
    table: 'campus_events',
    label: 'Campus Events',
    cols: ['id', 'title', 'date', 'description', 'image_url', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.date || '', r.description || '', r.image_url || null, r.created_at || now],
  },
  {
    key: 'alumni',
    table: 'alumni',
    label: 'Alumni',
    cols: ['id', 'name', 'batch', '"current_role"', 'company', 'image_url', 'linkedin_url', 'created_at'],
    mapRow: (r, now) => [r.id, r.name, r.batch || '', r.current_role || '', r.company || '', r.image_url || null, r.linkedin_url || '', r.created_at || now],
  },
  {
    key: 'alumni_requests',
    table: 'alumni_requests',
    label: 'Alumni Requests',
    cols: ['id', 'full_name', 'batch_year', 'programme', 'current_company', 'designation', 'email', 'phone', 'city', 'message', 'image_url', 'linkedin_url', 'status', 'created_at'],
    mapRow: (r, now) => [r.id, r.full_name, r.batch_year || '', r.programme || 'MBA', r.current_company || '', r.designation || '', r.email || '', r.phone || '', r.city || '', r.message || '', r.image_url || null, r.linkedin_url || '', r.status || 'Pending', r.created_at || now],
  },
  {
    key: 'gallery',
    table: 'gallery',
    label: 'Gallery',
    cols: ['id', 'title', 'type', 'url', 'created_at'],
    mapRow: (r, now) => [r.id, r.title, r.type || 'image', r.url, r.created_at || now],
  },
  {
    key: 'reports',
    table: 'reports',
    label: 'Reports',
    cols: ['id', 'registration_number', 'admission_date', 'documents', 'status', 'created_at'],
    jsonCols: new Set(['documents']),
    mapRow: (r, now) => [r.id, r.registration_number, r.admission_date, JSON.stringify(r.documents || {}), r.status || 'Submitted', r.created_at || now],
  },
  {
    key: 'student_reports',
    table: 'student_reports',
    label: 'Student Reports',
    cols: ['id', 'name', 'email', 'father_name', 'permanent_address', 'current_address', 'registration_number', 'admission_date', 'documents', 'status', 'created_at'],
    jsonCols: new Set(['documents']),
    mapRow: (r, now) => [r.id, r.name, r.email, r.father_name, r.permanent_address, r.current_address, r.registration_number, r.admission_date, JSON.stringify(r.documents || {}), r.status || 'Pending', r.created_at || now],
  },
];

async function seedDatabase() {
  console.log('Starting AWS RDS PostgreSQL Schema Init & Seed...');
  console.log(`Target Host: ${process.env.DB_HOST || 'Not set'} / Database: ${process.env.DB_NAME || 'micm_db'}`);

  try {
    await initDatabase();
    console.log('Schema initialized successfully.');

    if (!fs.existsSync(jsonPath)) {
      throw new Error(`Data file not found at: ${jsonPath}`);
    }

    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const now = new Date().toISOString();

    for (const def of TABLES) {
      const records = Array.isArray(data[def.key]) ? data[def.key] : [];
      if (records.length === 0) {
        console.log(`  - 0 ${def.label} (${def.table}) to seed`);
        continue;
      }

      const placeholders = def.cols
        .map((col, idx) => (def.jsonCols?.has(col) ? `$${idx + 1}::jsonb` : `$${idx + 1}`))
        .join(', ');
      const sql = `INSERT INTO ${def.table} (${def.cols.join(', ')}) VALUES (${placeholders}) ON CONFLICT (id) DO NOTHING`;

      for (const record of records) {
        await query(sql, def.mapRow(record, now));
      }

      await query(
        `SELECT setval(pg_get_serial_sequence('${def.table}', 'id'), COALESCE((SELECT MAX(id) FROM ${def.table}), 1), (SELECT COUNT(*) > 0 FROM ${def.table}))`
      );
      console.log(`  + Seeded ${records.length} ${def.label} (${def.table})`);
    }

    console.log('All PostgreSQL tables seeded successfully.');
  } catch (err) {
    console.error('Error during PostgreSQL seeding:', err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedDatabase();
