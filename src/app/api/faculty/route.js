import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const faculty = await db.getFaculty();
    return NextResponse.json(faculty);
  } catch (err) {
    return NextResponse.json({ detail: "Failed to fetch faculty" }, { status: 500 });
  }
}

export async function POST(request) {
  const authHeader = request.headers.get('authorization');
  if (!db.verifyToken(authHeader)) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const member = await db.createFaculty({
      ...body,
      staff_type: body.staff_type ?? "teaching",
      father_name: body.father_name ?? "",
      dob: body.dob ?? "",
      appointment_type: body.appointment_type ?? "",
      mobile_no: body.mobile_no ?? "",
      bio_overview: body.bio_overview ?? body.bio ?? "",
      badge_role: body.badge_role ?? "Post-Graduate & Executive Mentorship",
      badge_affiliation: body.badge_affiliation ?? "National Council for Cooperative Training (NCCT)",
      office_location: body.office_location ?? "Academic Block, MICM Campus, Unit-VIII, Bhubaneswar - 751012",
      qualification_desc: body.qualification_desc ?? "",
      expertise_desc: body.expertise_desc ?? "",
      portfolio: Array.isArray(body.portfolio) ? body.portfolio : [],
      qualifications: body.qualifications ?? [],
      expertise: body.expertise ?? body.specializations ?? [],
      publications: body.publications ?? body.research_publications ?? [],
      research_publications: body.research_publications ?? body.publications ?? [],
      achievements: body.achievements ?? [],
      is_leadership: body.is_leadership ?? body.isLeadership,
    });
    return NextResponse.json({
      id: member.id,
      faculty: member,
      message: "Faculty member added successfully",
    });
  } catch (err) {
    return NextResponse.json({ detail: "Failed to add faculty member" }, { status: 400 });
  }
}
