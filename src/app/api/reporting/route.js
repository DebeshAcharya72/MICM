import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

const REQUIRED_DOC_KEYS = [
  'payment_slips',
  'tenth_certificate',
  'tenth_marksheet',
  'twelfth_certificate',
  'twelfth_marksheet',
  'graduation_certificate',
  'graduation_marksheet',
  'college_leaving_certificate',
  'entrance_exam_rank_card',
];

export async function GET(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const reports = await db.getReports();
    return NextResponse.json(reports);
  } catch (err) {
    return NextResponse.json(
      { detail: 'Failed to fetch reporting submissions: ' + err.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { registration_number, admission_date, documents } = body || {};

    if (!registration_number || !String(registration_number).trim()) {
      return NextResponse.json(
        { detail: 'Registration Number is required.' },
        { status: 400 }
      );
    }

    if (!admission_date || !String(admission_date).trim()) {
      return NextResponse.json(
        { detail: 'Date of Admission is required.' },
        { status: 400 }
      );
    }

    if (!documents || typeof documents !== 'object') {
      return NextResponse.json(
        { detail: 'Documents object is required.' },
        { status: 400 }
      );
    }

    const missingDocs = REQUIRED_DOC_KEYS.filter((key) => !documents[key]);
    if (missingDocs.length > 0) {
      return NextResponse.json(
        {
          detail: `Please upload all 9 required documents. Missing: ${missingDocs.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const created = await db.createReport({
      registration_number: String(registration_number).trim(),
      admission_date: String(admission_date).trim(),
      documents: {
        payment_slips: documents.payment_slips || '',
        tenth_certificate: documents.tenth_certificate || '',
        tenth_marksheet: documents.tenth_marksheet || '',
        twelfth_certificate: documents.twelfth_certificate || '',
        twelfth_marksheet: documents.twelfth_marksheet || '',
        graduation_certificate: documents.graduation_certificate || '',
        graduation_marksheet: documents.graduation_marksheet || '',
        college_leaving_certificate: documents.college_leaving_certificate || '',
        entrance_exam_rank_card: documents.entrance_exam_rank_card || '',
      },
    });

    return NextResponse.json({
      id: created.id,
      registration_number: created.registration_number,
      message: 'Student reporting documents submitted successfully',
      report: created,
    });
  } catch (err) {
    console.error('Reporting POST error:', err);
    return NextResponse.json(
      { detail: 'Failed to submit reporting form: ' + err.message },
      { status: 400 }
    );
  }
}

export async function DELETE(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ detail: 'Report ID is required' }, { status: 400 });
    }
    const deleted = await db.deleteReport(id);
    if (!deleted) {
      return NextResponse.json({ detail: 'Report not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Report deleted successfully' });
  } catch (err) {
    return NextResponse.json(
      { detail: 'Failed to delete report: ' + err.message },
      { status: 500 }
    );
  }
}
