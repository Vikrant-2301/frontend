//src\app\featured\[competition]\[id]\page.jsx
"use client";
import { useParams, useRouter } from "next/navigation";
import featuredData from "@/components/featured/featuredData";
import FlipbookViewer from "@/components/featured/FlipbookViewer";

export default function ProjectPage() {
  const { competition, id } = useParams();
  const router = useRouter();

  const project = featuredData[competition]?.find((item) => item.slug === id);

  if (!project) {
    return <div className="text-white p-10">Project not found</div>;
  }

  return (
    <FlipbookViewer
      images={project.imgSrc}
      startPage={0}
      title={project.heading}
      onClose={() => router.back()} // go back to grid page
    />
  );
}
