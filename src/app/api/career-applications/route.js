import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const list = await db.getCareerApplications();
    return NextResponse.json(list);
  } catch (err) {
    console.error('Error fetching career applications:', err);
    return NextResponse.json(
      { detail: 'Failed to fetch career applications' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.full_name || !body.email || !body.phone) {
      return NextResponse.json(
        { detail: 'Full name, email, and phone are required' },
        { status: 400 }
      );
    }
    const created = await db.createCareerApplication(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('Error submitting career application:', err);
    return NextResponse.json(
      { detail: 'Failed to submit job application' },
      { status: 400 }
    );
  }
}

export async function DELETE(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  let id = searchParams.get('id');
  if (!id) {
    try {
      const body = await request.json();
      id = body?.id;
    } catch {
      // ignore empty body
    }
  }

  if (!id) {
    return NextResponse.json({ detail: 'ID is required' }, { status: 400 });
  }

  try {
    const deleted = await db.deleteCareerApplication(id);
    if (!deleted) {
      return NextResponse.json({ detail: 'Career application not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Career application deleted successfully' });
  } catch (err) {
    console.error('Error deleting career application:', err);
    return NextResponse.json(
      { detail: 'Failed to delete career application' },
      { status: 400 }
    );
  }
}
