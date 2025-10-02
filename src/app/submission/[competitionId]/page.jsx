"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchCompetitionById } from "@/hooks/api"; // You'll create this API call
import { Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SubmissionPage() {
  const { competitionId } = useParams();
  const [competition, setCompetition] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCompetition = async () => {
      if (competitionId) {
        try {
          const compData = await fetchCompetitionById(competitionId);
          setCompetition(compData);
        } catch (error) {
          console.error("Failed to load competition data");
        } finally {
          setLoading(false);
        }
      }
    };
    loadCompetition();
  }, [competitionId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-10 w-10" />
      </div>
    );
  }

  if (!competition) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Competition not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-2xl text-center bg-white p-10 rounded-xl shadow-lg border">
        <h1 className="text-3xl font-bold mb-4">{competition.name}</h1>
        <p className="text-gray-600 mb-8">{competition.description}</p>
        <a
          href={competition.submissionLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button size="lg" className="text-lg">
            Open Submission Form <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
        </a>
      </div>
    </div>
  );
}
