import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const { id } = params;
  try {
    const member = await db.getFacultyMember(id);
    if (!member) {
      return NextResponse.json({ detail: "Faculty member not found" }, { status: 404 });
    }
    return NextResponse.json(member);
  } catch (err) {
    return NextResponse.json({ detail: "Failed to fetch faculty member" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;
  try {
    const body = await request.json();
    const updates = { ...body };
    if (body.staff_type !== undefined) updates.staff_type = body.staff_type;
    if (body.father_name !== undefined) updates.father_name = body.father_name;
    if (body.dob !== undefined) updates.dob = body.dob;
    if (body.appointment_type !== undefined) updates.appointment_type = body.appointment_type;
    if (body.mobile_no !== undefined) updates.mobile_no = body.mobile_no;
    if (body.bio_overview !== undefined) updates.bio_overview = body.bio_overview;
    if (body.badge_role !== undefined) updates.badge_role = body.badge_role;
    if (body.badge_affiliation !== undefined) updates.badge_affiliation = body.badge_affiliation;
    if (body.office_location !== undefined) updates.office_location = body.office_location;
    if (body.qualification_desc !== undefined) updates.qualification_desc = body.qualification_desc;
    if (body.expertise_desc !== undefined) updates.expertise_desc = body.expertise_desc;
    if (body.portfolio !== undefined) updates.portfolio = body.portfolio;
    if (body.qualifications !== undefined) updates.qualifications = body.qualifications;
    if (body.expertise !== undefined || body.specializations !== undefined) {
      updates.expertise = body.expertise ?? body.specializations;
    }
    if (body.publications !== undefined || body.research_publications !== undefined) {
      const pubs = body.publications ?? body.research_publications;
      updates.publications = pubs;
      updates.research_publications = pubs;
    }
    if (body.is_leadership !== undefined || body.isLeadership !== undefined) {
      updates.is_leadership = body.is_leadership ?? body.isLeadership;
    }
    if (body.achievements !== undefined) {
      updates.achievements = body.achievements;
    }
    const updated = await db.updateFaculty(id, updates);
    if (!updated) {
      return NextResponse.json({ detail: "Faculty member not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Faculty member updated successfully", faculty: updated });
  } catch (err) {
    return NextResponse.json({ detail: "Failed to update faculty member" }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;
  try {
    const deleted = await db.deleteFaculty(id);
    if (!deleted) {
      return NextResponse.json({ detail: "Faculty member not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "Faculty member removed" });
  } catch (err) {
    return NextResponse.json({ detail: "Failed to delete faculty member" }, { status: 500 });
  }
}
