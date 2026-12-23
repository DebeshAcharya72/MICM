import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get('active_only') === 'true';
    const list = await db.getCareers(activeOnly);
    return NextResponse.json(list);
  } catch (err) {
    console.error('Error fetching careers:', err);
    return NextResponse.json({ detail: 'Failed to fetch career openings' }, { status: 500 });
  }
}

export async function POST(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.title || !String(body.title).trim()) {
      return NextResponse.json({ detail: 'Job title is required' }, { status: 400 });
    }
    const created = await db.createCareer(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('Error creating career opening:', err);
    return NextResponse.json({ detail: 'Failed to create career opening' }, { status: 400 });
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
    const deleted = await db.deleteCareer(id);
    if (!deleted) {
      return NextResponse.json({ detail: 'Career opening not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Career opening deleted successfully' });
  } catch (err) {
    console.error('Error deleting career opening:', err);
    return NextResponse.json({ detail: 'Failed to delete career opening' }, { status: 400 });
  }
}
