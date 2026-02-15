"use client";
import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import { motion } from "framer-motion";
import {
  CheckBadgeIcon,
  ArrowDownTrayIcon,
  ArrowRightIcon,
  DocumentTextIcon,
  UserGroupIcon,
  TrophyIcon,
  ClipboardDocumentIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";

const Loader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-gray-100 border-t-black rounded-full animate-spin"></div>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">Generating Ticket...</p>
    </div>
  </div>
);

const RegistrationSuccess = () => {
  return (
    <Suspense fallback={<Loader />}>
      <RegistrationSuccessContent />
    </Suspense>
  );
};

const RegistrationSuccessContent = () => {
  const [teamId, setTeamId] = useState("LOADING...");
  const [projectTitle, setProjectTitle] = useState("Architecture Competition");
  const [members, setMembers] = useState([]);
  const [isCopied, setIsCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const ticketRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
        const searchParams = new URLSearchParams(window.location.search);
        const paymentId = searchParams.get("paymentid");
        const titleParam = searchParams.get("projecttitle");
        const membersParam = searchParams.get("members");

        if (titleParam) {
            setProjectTitle(decodeURIComponent(titleParam).replace(/\+/g, " "));
        }
        
        // Parse members list
        try {
            if (membersParam) {
                const parsedMembers = JSON.parse(decodeURIComponent(membersParam));
                setMembers(parsedMembers);
            } else {
                // Fallback for old links or direct access
                const name = searchParams.get("name") || "Participant";
                const email = searchParams.get("email") || "";
                setMembers([{ name, email }]);
            }
        } catch (e) {
            setMembers([{ name: "Participant", email: "" }]);
        }

        const formatTeamId = (id) => {
            if (!id) return "ARCHI_UNKNOWN_ID";
            const cleanedId = id.replace(/^(pay_|free_reg_)/, "");
            return `ARCHI_${cleanedId.toUpperCase()}`;
        };

        setTeamId(formatTeamId(paymentId));
    }
  }, []);

  const formattedDate = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const formattedTime = new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' });

  const handleCopy = () => {
    if (!teamId) return;
    navigator.clipboard.writeText(teamId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = async () => {
    const elementToCapture = ticketRef.current;
    if (!elementToCapture) return;
    setIsDownloading(true);

    const wrapper = document.createElement('div');
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '0';
    wrapper.style.width = '500px'; 
    
    const clone = elementToCapture.cloneNode(true);
    clone.style.transform = 'none';
    clone.style.boxShadow = 'none';
    clone.style.margin = '0';
    clone.style.borderRadius = '0'; 
    
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    try {
      const dataUrl = await toPng(clone, { cacheBust: true, pixelRatio: 3, backgroundColor: '#ffffff' });
      const link = document.createElement("a");
      link.download = `RegistrationTicket_${teamId}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Download failed", err);
    } finally {
      document.body.removeChild(wrapper);
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pt-32 pb-20 relative font-sans selection:bg-black selection:text-white">
      <div className="absolute inset-0 pointer-events-none opacity-[0.4]" style={{ backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
        
        {/* Left Column */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 border border-green-200 text-green-800 text-xs font-semibold uppercase tracking-wide mb-6 w-fit">
            <CheckBadgeIcon className="w-4 h-4" /> Registration Confirmed
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">You're In. <br/><span className="text-gray-500 font-normal">Welcome to the competition.</span></h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">Your registration for <strong>{projectTitle}</strong> is complete. We've sent a detailed invoice to your email. Please download your official registration ticket.</p>

          <div className="flex flex-wrap gap-4 mb-12">
             <button onClick={handleDownload} disabled={isDownloading} className="flex items-center gap-2 px-6 py-3.5 bg-black text-white font-medium rounded-lg shadow-lg hover:bg-gray-800 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-sm">
              {isDownloading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : <ArrowDownTrayIcon className="w-4 h-4" />}
              <span>Download Ticket</span>
            </button>
            <Link href="/" className="flex items-center gap-2 px-6 py-3.5 bg-white border border-gray-200 font-medium rounded-lg hover:bg-gray-50 transition-all text-gray-700 text-sm">
              Go to Dashboard <ArrowRightIcon className="w-4 h-4"/>
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-8 border-t border-gray-200 pt-8">
            <div>
               <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                  <DocumentTextIcon className="w-5 h-5"/>
               </div>
               <h4 className="font-bold text-sm text-gray-900 mb-1">1. Download Brief</h4>
               <p className="text-xs text-gray-500 leading-relaxed">Access the full problem statement and resources from your dashboard.</p>
            </div>
            <div>
               <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
                  <UserGroupIcon className="w-5 h-5"/>
               </div>
               <h4 className="font-bold text-sm text-gray-900 mb-1">2. Join Community</h4>
               <p className="text-xs text-gray-500 leading-relaxed">Connect with mentors and find teammates on Discord.</p>
            </div>
             <div>
               <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center mb-3">
                  <TrophyIcon className="w-5 h-5"/>
               </div>
               <h4 className="font-bold text-sm text-gray-900 mb-1">3. Submit Project</h4>
               <p className="text-xs text-gray-500 leading-relaxed">Prepare your sheets. Label them with your unique Team ID.</p>
            </div>
          </div>

          
        </motion.div>

        {/* Right Column: Ticket */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-5 flex flex-col items-center lg:items-end w-full">
            <div className="relative group w-full max-w-md mx-auto">
                <div className="absolute top-4 left-4 w-full h-full bg-black/5 rounded-2xl -z-10"></div>
                <div ref={ticketRef} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-xl w-full">
                    
                    {/* Header */}
                    <div className="bg-gray-900 p-6 flex justify-between items-center relative overflow-hidden">
                        <div className="relative z-10 flex items-center gap-3">
                             <div className="bg-white p-1.5 rounded-lg w-10 h-10 flex items-center justify-center">
                                <img src="/assets/ui/discoverarch-cropped.svg" alt="DA" className="w-full h-full object-contain"/>
                             </div>
                             <div>
                                 <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Official</p>
                                 <p className="text-white font-bold text-sm tracking-wide">REGISTRATION TICKET</p>
                             </div>
                        </div>
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-white opacity-5 rounded-full blur-xl"></div>
                    </div>

                    {/* Body */}
                    <div className="p-6 md:p-8">
                        <div className="mb-6 border-b border-gray-100 pb-6">
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Competition</label>
                            <h2 className="text-xl font-bold text-gray-900 leading-tight">{projectTitle}</h2>
                            <div className="flex gap-4 mt-3">
                                <div><label className="block text-[9px] text-gray-400 uppercase">Date</label><p className="text-xs font-semibold text-gray-700">{formattedDate}</p></div>
                                <div><label className="block text-[9px] text-gray-400 uppercase">Time</label><p className="text-xs font-semibold text-gray-700">{formattedTime}</p></div>
                            </div>
                        </div>

                        {/* Participants List */}
                        <div className="mb-6">
                             <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Registered Participants</label>
                             <div className="bg-gray-50 rounded-lg p-3 space-y-2 max-h-40 overflow-y-auto">
                                {members.map((member, idx) => (
                                    <div key={idx} className="flex justify-between items-start text-xs border-b border-gray-200 last:border-0 pb-1 last:pb-0">
                                        <span className="font-semibold text-gray-900">{member.name}</span>
                                        <span className="text-gray-500">{member.email}</span>
                                    </div>
                                ))}
                             </div>
                        </div>

                        {/* Archi Code */}
                        <div onClick={handleCopy} className="bg-gray-50 rounded-lg border border-dashed border-gray-300 p-4 text-center cursor-pointer hover:bg-gray-100 transition-colors group/code">
                             <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Archi Code (Team ID)</label>
                             <div className="flex items-center justify-center gap-2">
                                <p className="font-mono text-lg md:text-xl font-bold text-gray-900 break-all leading-tight">{teamId}</p>
                             </div>
                             <div className="mt-2 text-xs text-gray-400 font-medium group-hover/code:text-gray-600 transition-colors flex items-center justify-center gap-1">
                                {isCopied ? <ClipboardDocumentCheckIcon className="w-3 h-3 text-green-600"/> : <ClipboardDocumentIcon className="w-3 h-3"/>}
                                {isCopied ? "Copied" : "Click to copy"}
                             </div>
                        </div>
                        <p className="mt-6 text-center text-xs text-gray-400 w-full max-w-md">This ticket serves as proof of your registration. Please keep your Archi Code confidential.</p>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 border-t border-gray-200 p-4 flex justify-between items-center opacity-70">
                         <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">DiscoverArch.org</p>
                         <div className="h-5 flex gap-[2px]">
                             {Array.from({ length: 35 }).map((_, i) => (
                                 <div key={i} className="bg-gray-800" style={{ width: Math.random() > 0.5 ? '1px' : '2px' }}></div>
                             ))}
                         </div>
                    </div>
                </div>
            </div>
            
        </motion.div>
      </div>
    </div>
  );
};

export default RegistrationSuccess;