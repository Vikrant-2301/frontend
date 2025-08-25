"use client";

import { useParams } from "next/navigation";
import { certificateData } from "@/data/certificateData.js";
import {
  FiShare2, FiDownload, FiAlertTriangle, FiCopy, FiAward,
  FiBookOpen, FiUser, FiCalendar, FiHash,
} from "react-icons/fi";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';


const CertificateNotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-white p-10 rounded-2xl shadow-lg max-w-lg mx-auto">
    <FiAlertTriangle className="h-14 w-14 text-red-500 mb-4" />
    <h1 className="text-2xl font-bold text-gray-800">Certificate Not Found</h1>
    <p className="mt-2 text-gray-600">
      The certificate ID is invalid. Please check the URL or verify your details again.
    </p>
    <Link href="/competitions/get-certificate">
      <button className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-lg shadow hover:scale-105 transition-transform">
        Verify Again
      </button>
    </Link>
  </div>
);

export default function CertificateDisplayPage() {
  const params = useParams();
  const { certificateId } = params;
  const [svgUrl, setSvgUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const participant = certificateData.find(
    (p) => p.certificateId === certificateId
  );

  useEffect(() => {
    if (participant) {
      const query = new URLSearchParams({
        name: participant.name,
        certificateId: participant.certificateId,
        type: participant.type,
      });

      if (participant.position) {
        query.append("position", participant.position);
      }

      const apiUrl = `/api/generate-certificate?${query.toString()}`;
      setSvgUrl(apiUrl);
    }
    setLoading(false);
  }, [participant]);

 const handleDownloadPDF = () => {
    const certificateElement = document.getElementById("certificate-svg");
    if (certificateElement) {
        html2canvas(certificateElement, {
            scale: 2, 
            useCORS: true,
            allowTaint: true
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`Certificate-${participant.certificateId}.pdf`);
        });
    }
};

  const handleShare = async () => {
    const awardText = getAwardText();
    const shareData = {
      title: 'DiscoverArch Certificate',
      text: `I am excited to share that I secured - ${awardText} in The Social Hub design competition 2025 organised by Discoverarch .`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        handleCopyLink();
        alert("Share feature not supported, link copied to clipboard.");
      }
    } catch (err) {
      console.error("Error sharing:", err);
      handleCopyLink();
      alert("Share feature not supported, link copied to clipboard.");
    }
  };


  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
  };

  // Helper to determine the award text
  const getAwardText = () => {
    if (!participant) return "";
    switch(participant.type) {
      case 'winner': return `${participant.position} Position`;
      case 'honorableMention': return 'Honorable Mention';
      case 'top50': return 'TOP 50';
      default: return 'Participation';
    }
  };
  
  const formatCertificateId = (id) => {
    if (!id) return '';
    return id.replace('DAA', 'DA/A/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pt-20 pb-16 font-sans">
      {loading ? (
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-gray-700" />
          <p className="mt-4 text-lg font-medium text-gray-700">Loading certificate...</p>
        </div>
      ) : !participant || !svgUrl ? (
        <CertificateNotFound />
      ) : (
        <main className="container mx-auto px-4">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <div className="xl:col-span-2">
              <div id="certificate-container" className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                <img id="certificate-svg" src={svgUrl} alt={`Certificate for ${participant.name}`} className="w-full" />
              </div>
            </div>
            <div className="xl:col-span-1 flex flex-col">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Certificate Details</h2>
                <div className="space-y-5">
                  <DetailItem icon={<FiUser />} label="Recipient" value={participant.name} />
                  <DetailItem icon={<FiAward />} label="Award" value={getAwardText()} />
                  <DetailItem icon={<FiBookOpen />} label="Competition" value="The Social Hub" />
                  <DetailItem icon={<FiHash />} label="Certificate ID" value={formatCertificateId(participant.certificateId)} />
                  <DetailItem icon={<FiCalendar />} label="Issued On" value="August 25, 2025" />
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4">
                <ActionButton label="Download PDF" icon={<FiDownload />} onClick={handleDownloadPDF} variant="solid" />
                <ActionButton label="Share Certificate" icon={<FiShare2 />} onClick={handleShare} variant="outline" />
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="flex items-center">
      <div className="p-2 rounded-lg bg-gray-100 text-gray-600 mr-3">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function ActionButton({ label, icon, onClick, variant }) {
  const baseClass = "group w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium transition-all";
  const styles = {
    solid: "bg-gray-900 text-white shadow hover:shadow-lg",
    outline: "border border-gray-300 text-gray-800 bg-white hover:bg-gray-50",
  };
  return <button onClick={onClick} className={`${baseClass} ${styles[variant]}`}>{icon}{label}</button>;
}