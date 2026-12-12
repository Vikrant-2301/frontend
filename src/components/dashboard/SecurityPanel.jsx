"use client";

import { useState, useMemo } from "react";
import { toast } from "sonner";
import {
  Loader2,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  KeyRound,
  Mail,
  UserCheck,
} from "lucide-react";
import { updatePassword } from "@/hooks/api";
import { useAuth } from "@/hooks/useAuth";

const SecurityPanel = () => {
  const { user } = useAuth();
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [show, setShow] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [loading, setLoading] = useState(false);

  const checks = useMemo(() => {
    const pw = passwordForm.newPassword;
    return {
      length: pw.length >= 6,
      upperOrNumber: /[A-Z0-9]/.test(pw),
      special: /[^A-Za-z0-9]/.test(pw),
      matches: pw.length > 0 && pw === passwordForm.confirmPassword,
    };
  }, [passwordForm.newPassword, passwordForm.confirmPassword]);

  const strengthScore = useMemo(() => {
    const pw = passwordForm.newPassword;
    if (!pw) return 0;
    let score = 0;
    if (pw.length >= 6) score += 1;
    if (pw.length >= 10) score += 1;
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw)) score += 1;
    return score;
  }, [passwordForm.newPassword]);

  const strengthMeta = [
    { label: "Enter a password", color: "bg-[#E5E5E0]", text: "text-[#5C626B]" },
    { label: "Weak", color: "bg-[#DC2626]", text: "text-[#DC2626]" },
    { label: "Fair", color: "bg-[#D97706]", text: "text-[#D97706]" },
    { label: "Good", color: "bg-[#1D4ED8]", text: "text-[#1D4ED8]" },
    { label: "Strong", color: "bg-[#0D9488]", text: "text-[#0D9488]" },
  ][strengthScore];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!checks.length) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (!checks.matches) {
      toast.error("New passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await updatePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success("Password updated");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  const renderPasswordInput = ({ id, label, value, onChange, shown, onToggle, placeholder }) => (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[#111315]">
        {label}
      </label>
      <div className="relative">
        <Lock className="w-4 h-4 text-[#8B919A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type={shown ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full h-10 pl-9 pr-10 text-sm bg-[#F7F7F5] focus:bg-white border border-[#E5E5E0] focus:border-[#1D4ED8] rounded-lg outline-none transition-colors text-[#111315]"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C626B] hover:text-[#111315] cursor-pointer"
          aria-label={shown ? "Hide password" : "Show password"}
        >
          {shown ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 w-full min-w-0">
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#E5E5E0]">
        <div className="w-9 h-9 rounded-lg bg-[#111315] text-white flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-[#111315] tracking-tight">
            Security & password
          </h2>
          <p className="text-xs text-[#5C626B]">
            Manage your account credentials and review security status
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Update Password Form */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-[#E5E5E0] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F1F1EC]">
            <KeyRound className="w-4 h-4 text-[#1D4ED8]" />
            <h3 className="text-sm font-semibold text-[#111315]">Change password</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {renderPasswordInput({
              id: "currentPassword",
              label: "Current password",
              value: passwordForm.currentPassword,
              onChange: (e) =>
                setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value })),
              shown: show.current,
              onToggle: () => setShow((s) => ({ ...s, current: !s.current })),
              placeholder: "Enter your current password",
            })}

            {renderPasswordInput({
              id: "newPassword",
              label: "New password",
              value: passwordForm.newPassword,
              onChange: (e) =>
                setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value })),
              shown: show.next,
              onToggle: () => setShow((s) => ({ ...s, next: !s.next })),
              placeholder: "Create a new password",
            })}

            {/* Strength Meter */}
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#5C626B]">Password strength</span>
                <span className={`font-semibold ${strengthMeta.text}`}>{strengthMeta.label}</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-colors ${
                      strengthScore >= idx ? strengthMeta.color : "bg-[#E5E5E0]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {renderPasswordInput({
              id: "confirmPassword",
              label: "Confirm new password",
              value: passwordForm.confirmPassword,
              onChange: (e) =>
                setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value })),
              shown: show.confirm,
              onToggle: () => setShow((s) => ({ ...s, confirm: !s.confirm })),
              placeholder: "Re-enter new password",
            })}

            {/* Live Requirements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] text-xs">
              {[
                { ok: checks.length, text: "At least 6 characters" },
                { ok: checks.upperOrNumber, text: "Uppercase letter or number" },
                { ok: checks.special, text: "Special character (recommended)" },
                { ok: checks.matches, text: "Passwords match" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  {item.ok ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] flex-shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-[#8B919A] flex-shrink-0" />
                  )}
                  <span className={item.ok ? "text-[#111315] font-medium" : "text-[#5C626B]"}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={loading || !checks.length || !checks.matches}
                className="inline-flex items-center justify-center gap-2 px-5 h-10 bg-[#111315] hover:bg-black disabled:opacity-40 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Update password
              </button>
            </div>
          </form>
        </div>

        {/* Right: Account Security Summary */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-[#E5E5E0] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#F1F1EC]">
            <UserCheck className="w-4 h-4 text-[#0D9488]" />
            <h3 className="text-sm font-semibold text-[#111315]">Account status</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#5C626B] flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#5C626B]">Signed in as</p>
                  <p className="text-xs font-semibold text-[#111315] truncate">
                    {user?.email || "—"}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-[#0D9488] border border-emerald-200 flex-shrink-0">
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0]">
                <p className="text-[11px] text-[#5C626B]">Role</p>
                <p className="text-xs font-semibold text-[#111315] capitalize mt-0.5">
                  {user?.role || "user"}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0]">
                <p className="text-[11px] text-[#5C626B]">Auth method</p>
                <p className="text-xs font-semibold text-[#111315] capitalize mt-0.5">
                  {user?.authProvider || "local"}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#F1F1EC] text-xs text-[#5C626B] space-y-1.5">
            <p className="font-semibold text-[#111315]">Security recommendations</p>
            <p>• Use a unique password not shared with other platforms.</p>
            <p>• Avoid personal dates or common words.</p>
            <p>• Sign out on shared or studio lab computers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityPanel;
