"use client";

import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import {
  Loader2,
  Settings,
  AlertCircle,
  Trophy,
  Vote,
  ShieldAlert,
  Newspaper,
  Image as ImageIcon,
  LayoutTemplate,
  Sparkles,
  ScrollText,
  Mail,
  Gamepad2,
  Megaphone,
  Save,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { fetchSystemSettings, updateSystemSettings } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";

const COMPONENT_GROUPS = [
  {
    title: "Core platform gates",
    items: [
      {
        key: "registrationOpen",
        label: "Competition registration",
        onDesc: "Accepting new competition entries",
        offDesc: "Showing Google Form fallback",
        icon: Trophy,
      },
      {
        key: "votingOpen",
        label: "Public voting",
        onDesc: "Public voting is active",
        offDesc: "Voting closed",
        icon: Vote,
      },
      {
        key: "maintenanceMode",
        label: "Maintenance mode",
        onDesc: "Visitors see maintenance notice",
        offDesc: "Platform operating normally",
        icon: ShieldAlert,
        danger: true,
      },
    ],
  },
  {
    title: "Website modules",
    items: [
      {
        key: "blogSubmissionsOpen",
        label: "Blog submissions",
        onDesc: "Members and authors can submit articles",
        offDesc: "New submissions paused",
        icon: Newspaper,
      },
      {
        key: "wallpapersEnabled",
        label: "Wallpapers vault",
        onDesc: "Public gallery and downloads active",
        offDesc: "Wallpapers section disabled",
        icon: ImageIcon,
      },
      {
        key: "portfolioBuilderEnabled",
        label: "Portfolio builder",
        onDesc: "Users can publish /u/username portfolios",
        offDesc: "Portfolio editor paused",
        icon: LayoutTemplate,
      },
      {
        key: "aiAssistantEnabled",
        label: "AI assistant",
        onDesc: "DiscoverArch AI chat enabled",
        offDesc: "AI assistant disabled",
        icon: Sparkles,
      },
      {
        key: "certificatesEnabled",
        label: "Certificate portal",
        onDesc: "Verification and downloads active",
        offDesc: "Certificate portal paused",
        icon: ScrollText,
      },
      {
        key: "newsletterEnabled",
        label: "Newsletter signup",
        onDesc: "Accepting new email subscribers",
        offDesc: "Newsletter signup hidden",
        icon: Mail,
      },
      {
        key: "gamesEnabled",
        label: "Games & nostalgia",
        onDesc: "Interactive games hub active",
        offDesc: "Games section paused",
        icon: Gamepad2,
      },
    ],
  },
];

const DEFAULT_SETTINGS = {
  registrationOpen: false,
  votingOpen: false,
  maintenanceMode: false,
  blogSubmissionsOpen: true,
  wallpapersEnabled: true,
  portfolioBuilderEnabled: true,
  aiAssistantEnabled: true,
  certificatesEnabled: true,
  newsletterEnabled: true,
  gamesEnabled: true,
  announcementBanner: {
    enabled: false,
    text: "",
    link: "",
    type: "info",
  },
  updatedBy: "",
  updatedAt: null,
};

const GlobalSettingsCard = ({ onSettingsChange }) => {
  const { user } = useAuth();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [updatingKey, setUpdatingKey] = useState(null);
  const [savingBanner, setSavingBanner] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await fetchSystemSettings();
      const merged = {
        ...DEFAULT_SETTINGS,
        ...data,
        announcementBanner: {
          ...DEFAULT_SETTINGS.announcementBanner,
          ...(data?.announcementBanner || {}),
        },
      };
      setSettings(merged);
      onSettingsChange?.(merged);
    } catch (error) {
      console.warn("Settings fetch notice:", error?.message || error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (key, label) => {
    setUpdatingKey(key);
    const newValue = !settings[key];
    const originalValue = settings[key];

    const next = { ...settings, [key]: newValue };
    setSettings(next);

    try {
      const saved = await updateSystemSettings({
        [key]: newValue,
        updatedBy: user?.email || "admin",
      });
      const merged = {
        ...next,
        ...saved,
        announcementBanner: {
          ...next.announcementBanner,
          ...(saved?.announcementBanner || {}),
        },
      };
      setSettings(merged);
      onSettingsChange?.(merged);
      toast.success(`${label} ${newValue ? "enabled" : "disabled"}`);
    } catch {
      toast.error(`Could not update ${label}`);
      setSettings((prev) => ({ ...prev, [key]: originalValue }));
    } finally {
      setUpdatingKey(null);
    }
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    setSavingBanner(true);
    try {
      const saved = await updateSystemSettings({
        announcementBanner: settings.announcementBanner,
        updatedBy: user?.email || "admin",
      });
      const merged = {
        ...settings,
        ...saved,
        announcementBanner: {
          ...settings.announcementBanner,
          ...(saved?.announcementBanner || {}),
        },
      };
      setSettings(merged);
      onSettingsChange?.(merged);
      toast.success("Banner saved");
    } catch {
      toast.error("Could not save announcement banner");
    } finally {
      setSavingBanner(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg border border-[#E5E5E0] flex items-center justify-center h-44">
        <Loader2 className="w-5 h-5 animate-spin text-[#5C626B]" />
      </div>
    );
  }

  const activeCount = COMPONENT_GROUPS.flatMap((g) => g.items).filter(
    (item) => item.key !== "maintenanceMode" && settings[item.key]
  ).length;
  const totalCount = COMPONENT_GROUPS.flatMap((g) => g.items).filter(
    (item) => item.key !== "maintenanceMode"
  ).length;

  return (
    <div className="bg-white p-5 sm:p-6 rounded-lg border border-[#E5E5E0] space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5E5E0]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#111315] text-white rounded-lg flex items-center justify-center flex-shrink-0">
            <Settings className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[#111315]">
              Website module controls
            </h3>
            <p className="text-xs text-[#5C626B]">
              Enable, pause, and configure public website components in real time
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-[#0D9488] border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            {activeCount} of {totalCount} modules active
          </span>
          {settings.updatedAt && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs text-[#5C626B] bg-[#F7F7F5] border border-[#E5E5E0]">
              <Clock className="w-3 h-3" />
              {new Date(settings.updatedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}
        </div>
      </div>

      {/* Component Groups */}
      <div className="space-y-5">
        {COMPONENT_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="text-xs font-medium text-[#5C626B] mb-2.5">
              {group.title}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isOn = Boolean(settings[item.key]);
                const isBusy = updatingKey === item.key;

                return (
                  <div
                    key={item.key}
                    className={`flex items-center justify-between gap-3 p-3 rounded-lg border transition-colors ${
                      item.danger && isOn
                        ? "bg-red-50/60 border-red-200"
                        : isOn
                        ? "bg-white border-[#E5E5E0]"
                        : "bg-[#F7F7F5] border-[#E5E5E0]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 border ${
                          item.danger && isOn
                            ? "bg-red-100 text-[#DC2626] border-red-200"
                            : isOn
                            ? "bg-[#1D4ED8]/10 text-[#1D4ED8] border-[#1D4ED8]/20"
                            : "bg-white text-[#5C626B] border-[#E5E5E0]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#111315] truncate">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#5C626B] line-clamp-1">
                          {isOn ? item.onDesc : item.offDesc}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={isOn}
                      onCheckedChange={() => handleToggle(item.key, item.label)}
                      disabled={isBusy}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Site-Wide Announcement Banner */}
      <form
        onSubmit={handleSaveBanner}
        className="p-4 rounded-lg border border-[#E5E5E0] bg-[#F7F7F5] space-y-3"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-amber-100 text-[#D97706] flex items-center justify-center">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#111315]">
                Global announcement banner
              </p>
              <p className="text-xs text-[#5C626B]">
                Display a site-wide notice bar to all public visitors
              </p>
            </div>
          </div>
          <Switch
            checked={Boolean(settings.announcementBanner?.enabled)}
            onCheckedChange={(val) =>
              setSettings((prev) => ({
                ...prev,
                announcementBanner: {
                  ...prev.announcementBanner,
                  enabled: val,
                },
              }))
            }
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
          <input
            type="text"
            placeholder="Announcement message"
            value={settings.announcementBanner?.text || ""}
            onChange={(e) =>
              setSettings((prev) => ({
                ...prev,
                announcementBanner: {
                  ...prev.announcementBanner,
                  text: e.target.value,
                },
              }))
            }
            className="sm:col-span-6 h-8 px-3 text-xs bg-white border border-[#E5E5E0] rounded-md outline-none focus:border-[#1D4ED8]"
          />
          <input
            type="text"
            placeholder="Optional link (/competitions/socialhub-2)"
            value={settings.announcementBanner?.link || ""}
            onChange={(e) =>
              setSettings((prev) => ({
                ...prev,
                announcementBanner: {
                  ...prev.announcementBanner,
                  link: e.target.value,
                },
              }))
            }
            className="sm:col-span-3 h-8 px-3 text-xs bg-white border border-[#E5E5E0] rounded-md outline-none focus:border-[#1D4ED8]"
          />
          <select
            value={settings.announcementBanner?.type || "info"}
            onChange={(e) =>
              setSettings((prev) => ({
                ...prev,
                announcementBanner: {
                  ...prev.announcementBanner,
                  type: e.target.value,
                },
              }))
            }
            className="sm:col-span-1 h-8 px-2 text-xs font-medium bg-white border border-[#E5E5E0] rounded-md outline-none"
          >
            <option value="info">Info</option>
            <option value="success">Success</option>
            <option value="warning">Alert</option>
          </select>
          <button
            type="submit"
            disabled={savingBanner}
            className="sm:col-span-2 h-8 px-3 bg-[#111315] hover:bg-black text-white text-xs font-medium rounded-md flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
          >
            {savingBanner ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Save banner
          </button>
        </div>
      </form>

      <div className="flex items-start gap-2 text-xs text-[#5C626B]">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
        <p>
          Module changes apply immediately. When Competition registration is off, competition pages fall back to the Google Form entry link.
        </p>
      </div>
    </div>
  );
};

export default GlobalSettingsCard;
