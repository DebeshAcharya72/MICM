import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const members = await db.getManagementCommittee();
    return NextResponse.json(members);
  } catch (err) {
    console.error('Error fetching management committee:', err);
    return NextResponse.json(
      { detail: 'Failed to fetch management committee' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.name || !String(body.name).trim()) {
      return NextResponse.json({ detail: 'Member name is required' }, { status: 400 });
    }
    const created = await db.createManagementMember(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('Error creating management committee member:', err);
    return NextResponse.json(
      { detail: 'Failed to add management committee member' },
      { status: 400 }
    );
  }
}

export async function PUT(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const body = await request.json();
    const id = searchParams.get('id') || body.id;
    if (!id) {
      return NextResponse.json({ detail: 'ID is required' }, { status: 400 });
    }
    const updated = await db.updateManagementMember(id, body);
    if (!updated) {
      return NextResponse.json({ detail: 'Committee member not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error('Error updating management committee member:', err);
    return NextResponse.json(
      { detail: 'Failed to update management committee member' },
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
    const deleted = await db.deleteManagementMember(id);
    if (!deleted) {
      return NextResponse.json({ detail: 'Committee member not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Committee member deleted successfully' });
  } catch (err) {
    console.error('Error deleting management committee member:', err);
    return NextResponse.json(
      { detail: 'Failed to delete management committee member' },
      { status: 400 }
    );
  }
}
