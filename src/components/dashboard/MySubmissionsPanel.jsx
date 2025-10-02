"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// This component also just displays the data it's given.
const MySubmissionsPanel = ({ registeredCompetitions = [] }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Competition Submissions</CardTitle>
        <CardDescription>
          Access submission portals for competitions you've joined.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {registeredCompetitions.length > 0 ? (
          <div className="space-y-4">
            {registeredCompetitions.map((comp) => (
              <div
                key={comp._id || comp.name} // Use name as a fallback key
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-slate-50 gap-4"
              >
                <div>
                  <h3 className="font-semibold">{comp.name}</h3>
                  <p className="text-sm text-gray-500">
                    Submission Deadline:{" "}
                    {new Date(comp.endDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <a
                  href={comp.submissionLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button className="w-full">
                    Go to Submission Form{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">
              You have not registered for any competitions yet.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MySubmissionsPanel;
