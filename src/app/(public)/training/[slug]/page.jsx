import TrainingDetail from "@/views/training/TrainingDetail";

const TITLES = {
  cooperative: "Cooperative Training | MICM Bhubaneswar",
  dairy: "Dairy Training & Cooperative Management | MICM Bhubaneswar",
  fishery: "Fishery Training & Aquaculture Cooperatives | MICM Bhubaneswar",
  dgr: "DGR Programmes (Resettlement) | MICM Bhubaneswar",
  pmfby: "PMFBY Crop Insurance Training | MICM Bhubaneswar",
};

export function generateStaticParams() {
  return [
    { slug: "cooperative" },
    { slug: "dairy" },
    { slug: "fishery" },
    { slug: "dgr" },
    { slug: "pmfby" },
  ];
}

export function generateMetadata({ params }) {
  const slug = String(params?.slug || "").toLowerCase();
  return {
    title: TITLES[slug] || "Training Programmes | MICM Bhubaneswar",
    description:
      "Specialized short-term and executive training programmes conducted by Madhusudan Institute of Co-operative Management (MICM), Bhubaneswar.",
  };
}

export default function Page({ params }) {
  return <TrainingDetail slug={params?.slug} />;
}
