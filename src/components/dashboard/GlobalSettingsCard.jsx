import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Loader2, Settings, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { fetchSystemSettings, updateSystemSettings } from "@/hooks/api";

const GlobalSettingsCard = () => {
  const [settings, setSettings] = useState({
    registrationOpen: false,
    votingOpen: false,
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await fetchSystemSettings();
      setSettings(data);
    } catch (error) {
      console.error("Failed to load settings:", error);
      toast.error("Failed to load system settings");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (key) => {
    setUpdating(true);
    const newValue = !settings[key];
    const originalValue = settings[key];

    // Optimistic update
    setSettings((prev) => ({ ...prev, [key]: newValue }));

    try {
      await updateSystemSettings({ [key]: newValue });
      toast.success(
        `${key === "registrationOpen" ? "Registration" : "Voting"} is now ${
          newValue ? "OPEN" : "CLOSED"
        }`
      );
    } catch (error) {
      console.error("Failed to update settings:", error);
      toast.error("Failed to update settings");
      // Revert on error
      setSettings((prev) => ({ ...prev, [key]: originalValue }));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex items-center justify-center h-48">
        <Loader2 className="w-6 h-6 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-zinc-100 rounded-lg">
          <Settings className="w-5 h-5 text-zinc-700" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">
            Global Settings
          </h3>
          <p className="text-sm text-zinc-500">
            Control feature availability
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Registration Toggle */}
        <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 bg-zinc-50/50">
          <div className="space-y-0.5">
            <label className="text-sm font-medium text-zinc-900">
              Registration
            </label>
            <p className="text-xs text-zinc-500">
              {settings.registrationOpen
                ? "Accepting new entries"
                : "Showing 'Coming Soon'"}
            </p>
          </div>
          <Switch
            checked={settings.registrationOpen}
            onCheckedChange={() => handleToggle("registrationOpen")}
            disabled={updating}
          />
        </div>

        {/* Voting Toggle */}
        <div className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 bg-zinc-50/50">
          <div className="space-y-0.5">
            <label className="text-sm font-medium text-zinc-900">
              Voting
            </label>
            <p className="text-xs text-zinc-500">
              {settings.votingOpen
                ? "Public voting active"
                : "Showing 'Coming Soon'"}
            </p>
          </div>
          <Switch
            checked={settings.votingOpen}
            onCheckedChange={() => handleToggle("votingOpen")}
            disabled={updating}
          />
        </div>
        
        <div className="flex items-start gap-2 p-3 bg-blue-50 text-blue-700 rounded-lg text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>
                <b>Note:</b> When <b>open</b>, pages display "Register Now" (routing to the internal registration form). When <b>closed</b>, pages display "Submit Your Entry" pointing to the Google Form.
            </p>
        </div>
      </div>
    </div>
  );
};

export default GlobalSettingsCard;
