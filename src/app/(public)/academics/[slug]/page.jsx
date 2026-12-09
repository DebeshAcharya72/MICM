import AcademicDetail from "@/views/academics/AcademicDetail";

const TITLES = {
  mba: "MBA Programme — Master of Business Administration | MICM Bhubaneswar",
  hdcm: "HDCM Programme — Higher Diploma in Co-operative Management | MICM Bhubaneswar",
};

export function generateStaticParams() {
  return [{ slug: "mba" }, { slug: "hdcm" }];
}

export function generateMetadata({ params }) {
  const slug = String(params?.slug || "").toLowerCase();
  return {
    title: TITLES[slug] || "Academic Programmes | MICM Bhubaneswar",
    description:
      "Course details, syllabus PDF download, tuition fee, hostel fee, and admission procedures at Madhusudan Institute of Co-operative Management (MICM), Bhubaneswar.",
  };
}

export default function Page({ params }) {
  return <AcademicDetail slug={params?.slug} />;
}
