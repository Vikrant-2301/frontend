"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const competitions = [
  { id: "archiveda", name: "ArchiVeda" },
  { id: "architopia", name: "Architopia" },
  { id: "vastukara", name: "Vastukara 2.0" },
];

export default function SubmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    competition: "",
    teamId: "",
    file: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelect = (e) => {
    setFormData({ ...formData, competition: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
    // Add submission logic here (API call, database storage, etc.)
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <Card className="w-full max-w-md p-6 shadow-lg bg-white rounded-lg">
        <CardContent>
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Competition Submission
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-md border  focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                required
              />
            </div>
            <div>
              <label
                htmlFor="competition"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Select Competition
              </label>
              <select
                id="competition"
                name="competition"
                value={formData.competition}
                onChange={handleSelect}
                className={`w-full px-4 py-2 rounded-md border  focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
              >
                <option value="" disabled>
                  Choose a competition
                </option>
                {competitions.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    {comp.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="teamId"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Team Unique Identification
              </label>
              <input
                type="text"
                id="teamId"
                name="teamId"
                value={formData.teamId}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-md border  focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                required
              />
            </div>
            <div>
              <label
                htmlFor="file"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Upload Submission
              </label>

              <Input
                id="file"
                name="file"
                type="file"
                onChange={handleFileChange}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
