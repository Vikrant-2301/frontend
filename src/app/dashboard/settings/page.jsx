"use client";

import React from "react";
import SecurityPanel from "@/components/dashboard/SecurityPanel";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>
            Manage your account settings and preferences.
          </CardDescription>
        </CardHeader>
      </Card>
      <SecurityPanel />
      {/* You can add other settings panels here in the future */}
    </div>
  );
};

export default SettingsPage;
