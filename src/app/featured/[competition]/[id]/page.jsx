//src\app\featured\[competition]\[id]\page.jsx
"use client";
import { useParams, useRouter } from "next/navigation";
import featuredData from "@/components/featured/featuredData";
import FlipbookViewer from "@/components/featured/FlipbookViewer";

const competitionKeyMap = {
  "student-project-awards-2025": "studentProjectAwards",
  "socialhub": "socialhub",
  "archiveda": "archiveda",
};

export default function ProjectPage() {
  const { competition, id } = useParams();
  const router = useRouter();

  const dataKey = competitionKeyMap[competition] || competition;
  const project = featuredData[dataKey]?.find((item) => item.slug === id);

  if (!project) {
    return (
      <div className="text-white p-10 flex flex-col items-center justify-center min-h-screen bg-black">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>
        <p className="mb-8">Could not find {id} in {competition}</p>
        <button onClick={() => router.back()} className="px-6 py-2 bg-white text-black rounded-full font-semibold">Go Back</button>
      </div>
    );
  }

  return (
    <FlipbookViewer
      images={project.imgSrc}
      startPage={0}
      title={project.heading}
      studentName={project.studentName}
      college={project.college}
      details={project.details}
      onClose={() => router.back()} // go back to grid page
    />
  );
}
