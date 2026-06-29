"use client";

import React, { useEffect, useState, useCallback, useRef, createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutTemplate, FolderOpen, Settings2, MessageSquare,
  Globe, ExternalLink, Copy, Check, Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { fetchUserByEmail, updateUser } from "@/hooks/api";

// ── Portfolio Context ─────────────────────────────────────────────────────────
export const PortfolioContext = createContext(null);
export const usePortfolio = () => useContext(PortfolioContext);

const SUB_NAV = [
  { label: "Overview",  href: "/dashboard/portfolio",          icon: LayoutTemplate },
  { label: "Projects",  href: "/dashboard/portfolio/projects", icon: FolderOpen     },
  { label: "Contact",   href: "/dashboard/portfolio/contact",  icon: Settings2      },
  { label: "Inbox",     href: "/dashboard/portfolio/messages", icon: MessageSquare  },
];

// ── Helper: always read fresh token at call time ──────────────────────────────
function getAuthHeaders() {
  if (typeof window === "undefined") return {};
  const token =
    localStorage.getItem("jwtToken") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("jwtToken") ||
    sessionStorage.getItem("token") ||
    "";
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ── Portfolio Provider + Layout ───────────────────────────────────────────────
export default function PortfolioLayout({ children }) {
  const { user } = useAuth();
  const pathname = usePathname();

  const [portfolio,    setPortfolio]    = useState(null);
  const [projects,     setProjects]     = useState([]);
  const [userProfile,  setUserProfile]  = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [copied,       setCopied]       = useState(false);

  // ── Fetch portfolio (creates one if missing) ──────────────────────────────
  const fetchPortfolio = useCallback(async () => {
    const headers = getAuthHeaders();
    if (!headers.Authorization) {
      console.warn("[Portfolio] No auth token — skipping fetch");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("/api/portfolio", { headers });
      const data = await res.json();
      if (data.portfolio) {
        setPortfolio(data.portfolio);
      } else {
        // Auto-create
        const cr  = await fetch("/api/portfolio", { method: "POST", headers });
        const cd  = await cr.json();
        setPortfolio(cd.portfolio || null);
      }
    } catch (err) {
      console.error("[Portfolio] fetchPortfolio error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Fetch projects ────────────────────────────────────────────────────────
  const fetchProjects = useCallback(async () => {
    const headers = getAuthHeaders();
    if (!headers.Authorization) return;
    try {
      const res  = await fetch("/api/portfolio/projects", { headers });
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error("[Portfolio] fetchProjects error:", err);
    }
  }, []);

  // ── Fetch user profile ────────────────────────────────────────────────────
  const fetchUserProfile = useCallback(async () => {
    if (!user?.email) return;
    try {
      const data = await fetchUserByEmail(user.email);
      setUserProfile(data);
    } catch (err) {
      console.error("[Portfolio] fetchUserProfile error:", err);
    }
  }, [user?.email]);

  useEffect(() => {
    if (user) {
      fetchPortfolio();
      fetchProjects();
      fetchUserProfile();
    }
  }, [user, fetchPortfolio, fetchProjects, fetchUserProfile]);

  // ── Update portfolio — always reads fresh token ───────────────────────────
  const portfolioRef = useRef(portfolio);
  useEffect(() => { portfolioRef.current = portfolio; }, [portfolio]);

  const updatePortfolio = useCallback(async (payload) => {
    const current = portfolioRef.current;
    if (!current) { toast.error("Portfolio not loaded"); return; }

    const headers = {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    };

    if (!headers.Authorization) {
      toast.error("Session expired — please refresh and log in again.");
      return;
    }

    try {
      const res  = await fetch(`/api/portfolio/${current._id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setPortfolio(data.portfolio);
      toast.success("Saved!");
      return data.portfolio;
    } catch (err) {
      console.error("[Portfolio] updatePortfolio error:", err);
      toast.error(err.message || "Save failed");
      throw err;
    }
  }, []);

  // ── Update user profile (work exp, education, skills) ────────────────────
  const updateUserProfile = useCallback(async (payload) => {
    try {
      const updated = await updateUser(payload);
      setUserProfile(updated);
      toast.success("Saved!");
      return updated;
    } catch (err) {
      console.error("[Portfolio] updateUserProfile error:", err);
      toast.error(err?.response?.data?.error || "Save failed");
      throw err;
    }
  }, []);

  // ── Copy URL helper ───────────────────────────────────────────────────────
  const copyUrl = () => {
    if (!portfolio?.slug) return;
    navigator.clipboard.writeText(`${window.location.origin}/u/${portfolio.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const portfolioUrl = portfolio?.slug ? `/u/${portfolio.slug}` : null;

  // authHeaders exposed so child pages (projects) can call their own endpoints
  const authHeaders = getAuthHeaders();

  const ctxValue = {
    portfolio, setPortfolio,
    projects,  setProjects,
    userProfile, setUserProfile,
    updatePortfolio,
    updateUserProfile,
    fetchProjects,
    authHeaders, // convenience for child pages — they should call getAuthHeaders() too
    getAuthHeaders,
  };

  return (
    <PortfolioContext.Provider value={ctxValue}>
      <div className="min-h-screen bg-[#f5f5f7]">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="bg-white/90 backdrop-blur-md border-b border-gray-200/60 px-8 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between h-14">

              {/* Left: title */}
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-lg bg-gray-900 flex items-center justify-center flex-shrink-0">
                  <LayoutTemplate className="w-3.5 h-3.5 text-white" />
                </div>
                <h1 className="text-[14px] font-bold text-gray-900 tracking-tight">My Portfolio</h1>
              </div>

              {/* Right: status pill + URL + view link */}
              <div className="flex items-center gap-2">
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                ) : (
                  <>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      portfolio?.status === "live"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        portfolio?.status === "live" ? "bg-emerald-500 animate-pulse" : "bg-gray-400"
                      }`} />
                      {portfolio?.status === "live" ? "Live" : "Draft"}
                    </span>

                    {portfolioUrl && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded-xl text-[11px] text-gray-600 font-mono">
                        /u/{portfolio.slug}
                        <button onClick={copyUrl} className="text-gray-400 hover:text-gray-700 transition-colors ml-0.5">
                          {copied
                            ? <Check className="w-3 h-3 text-emerald-500" />
                            : <Copy className="w-3 h-3" />}
                        </button>
                        <Link href={portfolioUrl} target="_blank" className="text-gray-400 hover:text-blue-500 transition-colors">
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Sub-nav tabs */}
            <nav className="flex items-center gap-0.5 -mb-px">
              {SUB_NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <div className={`relative flex items-center gap-1.5 px-4 py-3 text-[12.5px] font-semibold transition-colors duration-150 ${
                      isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
                    }`}>
                      <item.icon className="w-3.5 h-3.5" />
                      {item.label}
                      {isActive && (
                        <motion.div
                          layoutId="portfolio-tab-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-900 rounded-full"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* ── Content ────────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="max-w-7xl mx-auto px-8 py-7"
          >
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
                <p className="text-[12px] text-gray-400 font-medium">Loading portfolio…</p>
              </div>
            ) : children}
          </motion.div>
        </AnimatePresence>

      </div>
    </PortfolioContext.Provider>
  );
}
