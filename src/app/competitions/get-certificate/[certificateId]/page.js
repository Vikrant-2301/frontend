"use client";

import { useParams } from "next/navigation";
import { certificateData } from "@/data/certificateData.js";
import {
  FiShare2, FiDownload, FiAlertTriangle, FiCopy,
  FiAward, FiBookOpen, FiUser, FiCalendar, FiHash, FiExternalLink, FiCheckCircle
} from "react-icons/fi";
import { ShieldCheck, ArrowLeft, CheckCircle, Trophy, Star, Download, Share2, Copy, Info } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import { toast } from "sonner";

/* ── 3D Tilt Wrapper ── */
function TiltWrapper({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left;
    const mouseYPos = event.clientY - rect.top;
    x.set(mouseXPos / width - 0.5);
    y.set(mouseYPos / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group transition-all duration-500"
    >
      {children}
    </motion.div>
  );
}

/* ── Fade helper ── */
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >{children}</motion.div>
  );
}

/* ── NOT FOUND ── */
const CertificateNotFound = () => (
  <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md w-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-12 text-center shadow-2xl"
    >
      <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-6">
        <FiAlertTriangle className="h-8 w-8 text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-white mb-3 tracking-tight">Certificate Not Found</h1>
      <p className="text-slate-400 text-sm leading-relaxed mb-8">
        The certificate ID is invalid or does not exist. Please check the URL or contact support if you believe this is an error.
      </p>
      <Link href="/competitions/get-certificate">
        <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-3.5 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/20">
          Verify Another Certificate
        </button>
      </Link>
    </motion.div>
  </div>
);

/* ── DETAIL ROW ── */
function DetailRow({ icon, label, value }) {
  return (
    <div className="group flex items-center gap-3 py-2.5 border-b border-slate-100/50 last:border-0">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 transition-colors group-hover:text-blue-600">
        {icon}
      </div>
      <div className="flex-grow min-w-0">
        <p className="text-[9px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-0.5">{label}</p>
        <p className="text-[13px] font-semibold text-slate-700 truncate group-hover:text-slate-900 transition-colors">{value}</p>
      </div>
    </div>
  );
}

/* ── ACTION BUTTON ── */
function ActionBtn({ label, icon, onClick, variant, disabled = false }) {
  const base = "group flex items-center justify-center gap-2.5 w-full px-4 py-2.5 rounded-lg text-[13px] font-bold transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";
  const styles = {
    solid: "bg-slate-900 text-white hover:bg-black shadow-sm",
    outline: "border border-slate-200 text-slate-600 bg-white hover:border-slate-300 hover:bg-slate-50",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]}`}>
      <span className="text-base">{icon}</span>
      {label}
    </button>
  );
}

/* ── COPIED TOAST ── */
function CopiedToast({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 10, x: "-50%" }}
          className="fixed bottom-10 left-1/2 z-50 flex items-center gap-3 bg-slate-900/95 backdrop-blur-md text-white text-sm font-bold px-6 py-3.5 rounded-2xl shadow-2xl border border-white/10"
        >
          <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          Link copied to clipboard!
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── MAIN ── */
export default function CertificateDisplayPage() {
  const params = useParams();
  const { certificateId } = params;
  const [svgUrl, setSvgUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const certificateRef = useRef(null);

  const [participant, setParticipant] = useState(null);

  useEffect(() => {
    const fetchParticipant = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/certifications/certificate/${certificateId}`);
        const data = await res.json();
        if (data && data.length > 0) {
          setParticipant(data[0]);
          return;
        }
      } catch (err) {
        console.warn("Backend fetch failed, falling back to local certificateData:", err);
      }

      // Fallback to static certificateData
      const local = certificateData.find(
        (c) => c.certificateId === certificateId || c.certificateSerialNumber === certificateId
      );
      if (local) {
        setParticipant({
          ...local,
          certificateSerialNumber: local.certificateId || local.certificateSerialNumber,
        });
      } else {
        setParticipant(false);
      }
    };
    fetchParticipant();
  }, [certificateId]);

  useEffect(() => {
    if (participant) {
      const serialNum = participant.certificateSerialNumber || participant.certificateId;
      const query = new URLSearchParams({
        name: participant.name,
        certificateId: serialNum,
        type: participant.type,
        event: participant.event || "The Social Hub",
      });
      if (participant.position) query.append("position", participant.position);
      if (participant.svgTemplate) query.append("svgTemplate", participant.svgTemplate);
      setSvgUrl(`/api/generate-certificate?${query.toString()}`);
      setLoading(false);
    } else if (participant === false) {
      // Meaning fetch finished but no participant found
      setLoading(false);
    }
  }, [participant]);

  const getAwardText = () => {
    if (!participant) return "";
    switch (participant.type) {
      case "winner": return participant.position ? `${participant.position} Position` : "Winner";
      case "honorableMention": return "Honourable Mention";
      case "top50": return "TOP 50";
      default: return "Participation";
    }
  };

  const getCompetitionName = () => {
    if (!participant) return "The Social Hub";
    return participant.event || "The Social Hub";
  };

  const getIssueDate = () => {
    if (!participant) return "August 25, 2025";
    if (participant.event === "Student Project Award 2025") return "April 10, 2026";
    if (
      participant.event === "Architopia 2.0" ||
      participant.event === "ARCHITOPIA 2.0" ||
      participant.event === "Architopia 2" ||
      participant.event === "ARCHITOPIA 2"
    ) return "August 16, 2026";
    return "August 25, 2025";
  };

  const getSerial = () => {
    if (!participant) return certificateId || "";
    return participant.certificateSerialNumber || participant.certificateId || certificateId || "";
  };

  const formatCertificateId = (id) => {
    if (!id) return "";
    return id.startsWith("DA/A/") ? id : id.replace("DAA", "DA/A/");
  };

  const handleDownloadPDF = async () => {
    if (downloading) return;
    setDownloading(true);
    const toastId = toast.loading("Generating your certificate PDF...", { id: "cert-download" });

    try {
      let imgData = null;

      try {
        const response = await fetch(svgUrl);
        if (!response.ok) throw new Error("Failed to fetch certificate SVG");
        const svgText = await response.text();

        // Parse SVG dimensions if available
        let width = 1123;
        let height = 794;
        try {
          const parser = new DOMParser();
          const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
          const svgEl = svgDoc.documentElement;
          const parsedW = parseFloat(svgEl.getAttribute("width"));
          const parsedH = parseFloat(svgEl.getAttribute("height"));
          if (parsedW && parsedH) {
            width = parsedW;
            height = parsedH;
          } else {
            const viewBox = svgEl.getAttribute("viewBox");
            if (viewBox) {
              const vb = viewBox.trim().split(/[\s,]+/).map(Number);
              if (vb.length === 4 && vb[2] && vb[3]) {
                width = vb[2];
                height = vb[3];
              }
            }
          }
        } catch (_) {}

        const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
        const blobUrl = URL.createObjectURL(svgBlob);

        const img = new Image();
        img.crossOrigin = "anonymous";

        await new Promise((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = (err) => reject(err);
          img.src = blobUrl;
        });

        if ("decode" in img) {
          try {
            await img.decode();
          } catch (_) {}
        }

        const scale = 2.5;
        const renderW = Math.round((img.naturalWidth || img.width || width) * scale);
        const renderH = Math.round((img.naturalHeight || img.height || height) * scale);

        const canvas = document.createElement("canvas");
        canvas.width = renderW;
        canvas.height = renderH;

        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        URL.revokeObjectURL(blobUrl);
        imgData = canvas.toDataURL("image/png", 1.0);
      } catch (svgErr) {
        console.warn("SVG to Canvas failed, using DOM fallback:", svgErr);
        if (certificateRef.current) {
          const domCanvas = await html2canvas(certificateRef.current, {
            scale: 2.5,
            useCORS: true,
            logging: false,
            backgroundColor: "#ffffff",
          });
          imgData = domCanvas.toDataURL("image/png", 1.0);
        } else {
          throw svgErr;
        }
      }

      if (!imgData) {
        throw new Error("Could not produce certificate image data.");
      }

      // Generate standard A4 Landscape PDF
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pdfWidth = pdf.internal.pageSize.getWidth(); // 297 mm
      const pdfHeight = pdf.internal.pageSize.getHeight(); // 210 mm

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");

      const certId = participant?.certificateSerialNumber || participant?.certificateId || "Certificate";
      pdf.save(`Certificate-${certId}.pdf`);

      toast.success("Certificate downloaded successfully!", { id: toastId });
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download certificate PDF. Please try again.", { id: toastId });
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    const shareData = {
      title: "DiscoverArch Certificate",
      text: `I secured ${getAwardText()} in ${getCompetitionName()} competition by DiscoverArch. Check out my certificate!`,
      url: window.location.href,
    };
    try {
      if (navigator.share) { await navigator.share(shareData); }
      else { handleCopyLink(); }
    } catch { handleCopyLink(); }
  };

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            </div>
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full animate-pulse" />
          </div>
          <p className="text-slate-400 font-medium tracking-wide">Securing connection...</p>
        </div>
      </div>
    );
  }

  if (!participant || !svgUrl) return <CertificateNotFound />;

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-blue-600/15 selection:text-blue-900">

      {/* ── MODERN HERO — Dark Mesh Gradient ── */}
      <section className="relative pt-24 pb-10 md:pt-32 md:pb-12 overflow-hidden bg-[#020617]">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[100px] rounded-full animate-pulse" />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <FadeLine delay={0.1}>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  {participant.name}
                </h1>
              </FadeLine>
            </div>

            <FadeLine delay={0.2} className="hidden md:block">
              <div className="text-right">
                <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Issue Date</p>
                <p className="text-slate-300 text-lg font-bold">{getIssueDate()}</p>
              </div>
            </FadeLine>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT — Refined Cards ── */}
      <section className="relative -mt-6 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* ── Certificate Preview (8 cols) ── */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 perspective-1000"
            >
              <TiltWrapper>
                <div className="relative group">
                  <div id="certificate-preview" ref={certificateRef} className="relative rounded-xl overflow-hidden bg-white shadow-xl border border-slate-100 p-1 md:p-2">
                    <img
                      src={svgUrl}
                      alt={`Certificate for ${participant.name}`}
                      className="w-full h-auto rounded-lg block select-none pointer-events-none"
                    />
                  </div>
                </div>
              </TiltWrapper>

              {/* ID Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-4 flex flex-wrap items-center justify-between gap-4 bg-white/80 backdrop-blur-sm rounded-xl px-5 py-3 border border-slate-100 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 font-mono">
                      Certificate No.: {formatCertificateId(getSerial())}
                    </p>
                  </div>
                </div>
                <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">DiscoverArch Verified Record</p>
              </motion.div>
            </motion.div>

            {/* ── Side Info (4 cols) ── */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              {/* Details Card */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-50">
                  <div className="p-1.5 rounded-lg bg-slate-900 text-white">
                    <FiAward className="w-3.5 h-3.5" />
                  </div>
                  <h2 className="text-xs font-black text-slate-900 uppercase tracking-tight">Record</h2>
                </div>

                <div className="space-y-0.5">
                  <DetailRow icon={<FiUser className="w-3.5 h-3.5" />} label="Recipient" value={participant.name} />
                  <DetailRow icon={<Trophy className="w-3.5 h-3.5" />} label="Status" value={getAwardText()} />
                  <DetailRow icon={<FiBookOpen className="w-3.5 h-3.5" />} label="Program" value={getCompetitionName()} />
                  <DetailRow icon={<FiHash className="w-3.5 h-3.5" />} label="Certificate No." value={formatCertificateId(getSerial())} />
                  <DetailRow icon={<FiCalendar className="w-3.5 h-3.5" />} label="Issued On" value={getIssueDate()} />
                </div>
              </div>

              {/* Action Hub */}
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                <div className="grid gap-2">
                  <ActionBtn
                    label={downloading ? "Generating PDF..." : "Download PDF"}
                    icon={downloading ? <Loader2 className="w-4 h-4 animate-spin text-blue-400" /> : <Download className="w-4 h-4" />}
                    onClick={handleDownloadPDF}
                    disabled={downloading}
                    variant="solid"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <ActionBtn label="Share" icon={<Share2 className="w-4 h-4" />} onClick={handleShare} variant="outline" />
                    <ActionBtn label="Copy Link" icon={<Copy className="w-4 h-4" />} onClick={handleCopyLink} variant="outline" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── INFORMATION SECTION ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-12 pt-12 border-t border-slate-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Verification Policy</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  This certificate is a unique digital record issued by DiscoverArch. The authenticity of this document can be verified by scanning the embedded QR code or by visiting the official verification portal with the unique Certificate No.
                </p>
              </div>
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Security Standards</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Our certificates use high-entropy unique identifiers and digital fingerprints to prevent tampering. Any unauthorized alteration to the visual or metadata components of this record renders it null and void.
                </p>
              </div>
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Support & Inquiry</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  For any discrepancies regarding the information presented in this record, please contact the DiscoverArch administration at contact.discoverarch@gmail.com with your Certificate No. as reference.
                </p>
              </div>
            </div>


          </motion.div>
        </div>
      </section>

      <CopiedToast show={copied} />

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1500px;
        }
      `}</style>
    </div>
  );
}
