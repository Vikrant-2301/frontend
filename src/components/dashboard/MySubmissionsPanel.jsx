"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";
import { isPast } from "date-fns";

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
            {registeredCompetitions.map((comp) => {
              const endDate = comp.endDate ? new Date(comp.endDate) : null;
              const isClosed = endDate ? isPast(endDate) : false;

              return (
                <div
                  key={comp._id || comp.name} // Use name as a fallback key
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-slate-50 gap-4"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">{comp.name}</h3>
                    <p className="text-sm text-gray-500">
                      Submission Deadline:{" "}
                      {endDate
                        ? endDate.toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : "N/A"}
                    </p>
                  </div>
                  {isClosed ? (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-200 px-3.5 py-2 rounded-xl">
                      <Clock className="w-3.5 h-3.5 text-gray-400" /> Submissions Closed
                    </div>
                  ) : comp.submissionLink ? (
                    <a
                      href={comp.submissionLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                        Go to Submission Form{" "}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-3.5 py-2 rounded-xl">
                      Form Coming Soon
                    </div>
                  )}
                </div>
              );
            })}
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
