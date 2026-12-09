import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

const REQUIRED_DOC_KEYS = [
  'payment_slips',
  '10th_cert',
  '10th_marksheet',
  '12th_cert',
  '12th_marksheet',
  'grad_cert',
  'grad_marksheet',
  'lc',
  'rank_card',
];

export async function GET(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const reports = await db.getStudentReports();
    return NextResponse.json(reports);
  } catch (err) {
    return NextResponse.json(
      { detail: 'Failed to fetch student reports: ' + err.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      father_name,
      permanent_address,
      current_address,
      registration_number,
      admission_date,
      documents,
    } = body || {};

    if (!name || !String(name).trim()) {
      return NextResponse.json({ detail: 'Student Name is required.' }, { status: 400 });
    }
    if (!email || !String(email).trim()) {
      return NextResponse.json({ detail: 'Email ID is required.' }, { status: 400 });
    }
    if (!father_name || !String(father_name).trim()) {
      return NextResponse.json({ detail: "Father's Name is required." }, { status: 400 });
    }
    if (!permanent_address || !String(permanent_address).trim()) {
      return NextResponse.json({ detail: 'Permanent Address is required.' }, { status: 400 });
    }
    if (!current_address || !String(current_address).trim()) {
      return NextResponse.json({ detail: 'Current Address is required.' }, { status: 400 });
    }
    if (!registration_number || !String(registration_number).trim()) {
      return NextResponse.json({ detail: 'Registration Number is required.' }, { status: 400 });
    }
    if (!admission_date || !String(admission_date).trim()) {
      return NextResponse.json({ detail: 'Date of Admission is required.' }, { status: 400 });
    }

    if (!documents || typeof documents !== 'object') {
      return NextResponse.json({ detail: 'Documents object is required.' }, { status: 400 });
    }

    const missingDocs = REQUIRED_DOC_KEYS.filter((key) => !documents[key]);
    if (missingDocs.length > 0) {
      return NextResponse.json(
        { detail: `Please upload all 9 required documents. Missing: ${missingDocs.join(', ')}` },
        { status: 400 }
      );
    }

    const created = await db.createStudentReport({
      name: String(name).trim(),
      email: String(email).trim(),
      father_name: String(father_name).trim(),
      permanent_address: String(permanent_address).trim(),
      current_address: String(current_address).trim(),
      registration_number: String(registration_number).trim(),
      admission_date: String(admission_date).trim(),
      documents: {
        payment_slips: documents.payment_slips || '',
        '10th_cert': documents['10th_cert'] || '',
        '10th_marksheet': documents['10th_marksheet'] || '',
        '12th_cert': documents['12th_cert'] || '',
        '12th_marksheet': documents['12th_marksheet'] || '',
        grad_cert: documents.grad_cert || '',
        grad_marksheet: documents.grad_marksheet || '',
        lc: documents.lc || '',
        rank_card: documents.rank_card || '',
      },
      status: 'Pending',
    });

    return NextResponse.json({
      id: created.id,
      registration_number: created.registration_number,
      message: 'Student reporting details and documents saved successfully',
      report: created,
    });
  } catch (err) {
    console.error('Student Reports POST error:', err);
    return NextResponse.json(
      { detail: 'Failed to submit student report: ' + err.message },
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
    let id = searchParams.get('id');
    if (!id) {
      const body = await request.json().catch(() => null);
      id = body?.id;
    }

    if (!id) {
      return NextResponse.json({ detail: 'Report ID is required' }, { status: 400 });
    }

    const deleted = await db.deleteStudentReport(id);
    if (!deleted) {
      return NextResponse.json({ detail: 'Student report not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Student report deleted successfully' });
  } catch (err) {
    return NextResponse.json(
      { detail: 'Failed to delete student report: ' + err.message },
      { status: 500 }
    );
  }
}
