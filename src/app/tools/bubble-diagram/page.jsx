"use client";
import BubbleDiagramTool from "@/components/tools/BubbleDiagramTool";
import ToolWrapper from "@/components/tools/ToolWrapper";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export default function BubbleDiagramPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [hasAccess, setHasAccess] = useState(null);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth?redirect=/tools/bubble-diagram");
        setHasAccess(false);
      } else {
        setHasAccess(true);
      }
    }
  }, [user, loading, router]);

  if (loading || hasAccess === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!hasAccess) {
    return null;
  }

  return (
    <ToolWrapper title="Bubble Diagram">
       <div className="h-full w-full p-4">
          <BubbleDiagramTool />
       </div>
    </ToolWrapper>
  );
}
