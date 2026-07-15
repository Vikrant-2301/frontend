"use client";

import React from "react";
import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";

const MyCertificatesCard = ({ certificates = [] }) => {
  if (certificates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-4 text-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
        <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-3">
          <Award className="w-6 h-6 text-blue-400" />
        </div>
        <p className="text-sm font-medium text-gray-900 mb-1">
          No Certificates Yet
        </p>
        <p className="text-xs text-gray-500 max-w-xs">
          Participate in competitions to earn certificates. They will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {certificates.map((cert) => {
        const title = cert.event || "The Social Hub";
        const subtitle = `${cert.type.charAt(0).toUpperCase() + cert.type.slice(1)} ${cert.position ? `(${cert.position})` : ""}`;
        
        return (
          <div
            key={cert._id}
            className="group relative flex flex-col p-4 bg-white border border-gray-100 rounded-2xl hover:border-blue-200 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">
                    {title}
                  </h4>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">
                    {subtitle}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                ID: {cert.certificateSerialNumber}
              </span>
              <a
                href={cert.fileUrl || `/competitions/get-certificate/${cert.certificateSerialNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                View <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyCertificatesCard;
