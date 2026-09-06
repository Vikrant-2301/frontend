"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, BookOpen, FileText, Globe, Video } from "lucide-react";

const resources = [
  {
    icon: FileText,
    type: "PDF Brief",
    title: "Official Competition Brief",
    desc: "Complete design brief with typologies, site narrative framework, judging criteria, and submission format.",
    action: "Download",
    href: "/assets/competitions/socialhub-2/the%20social%20hub%20brief%202.0.pdf",
    download: "the social hub brief 2.0.pdf",
    isDownload: true,
  },
  {
    icon: Globe,
    type: "Webinar",
    title: "Live Sustainable Design Webinar",
    desc: "Interactive session on green building principles, innovative materials, and low-carbon design strategies.",
    action: "Learn More",
    href: "#sustainability",
    isDownload: false,
  },
  {
    icon: BookOpen,
    type: "E-Book",
    title: "Season 1.0 Publication",
    desc: "The curated publication featuring all winning entries, honorable mentions, and jury commentary from Season 1.0.",
    action: "View Archive",
    href: "/featured/socialhub",
    isDownload: false,
  },
  {
    icon: Video,
    type: "Jury Panel",
    title: "Meet the Jury Members",
    desc: "Explore the international panel of educators, researchers, and principal architects evaluating Season 2.0.",
    action: "View Jury",
    href: "#jury",
    isDownload: false,
  },
];

export default function Resources() {
  const handleAction = (r) => {
    if (r.isDownload) {
      const a = document.createElement("a");
      a.href = r.href;
      a.download = r.download;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      if (r.href.startsWith("#")) {
        const el = document.querySelector(r.href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.open(r.href, "_blank", "noopener noreferrer");
      }
    }
  };

  return (
    <section id="resources" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-0"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            Resources
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            Everything you need to research, design, and submit your entry.
          </p>
        </motion.div>

        {/* Resource rows */}
        <div className="divide-y divide-stone-300/50">
          {resources.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group grid grid-cols-12 gap-4 sm:gap-8 py-7 sm:py-8 items-center hover:bg-stone-200/30 transition-colors cursor-default"
              >
                {/* Icon + type */}
                <div className="col-span-2 sm:col-span-1 flex items-center">
                  <Icon className="w-5 h-5 text-stone-400 group-hover:text-[#064e3b] transition-colors" />
                </div>

                {/* Type label */}
                <div className="hidden sm:block col-span-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-400">{r.type}</span>
                </div>

                {/* Title + desc */}
                <div className="col-span-8 sm:col-span-5 lg:col-span-6">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-slate-900 transition-colors mb-0.5">
                    {r.title}
                  </h3>
                  <p className="text-xs text-stone-400 font-light leading-snug hidden sm:block">{r.desc}</p>
                </div>

                {/* CTA */}
                <div className="col-span-2 sm:col-span-4 lg:col-span-3 flex items-center justify-end">
                  <button
                    onClick={() => handleAction(r)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064e3b] hover:text-[#043d2e] transition-colors group/btn"
                  >
                    <span>{r.action}</span>
                    {r.isDownload
                      ? <Download className="w-3.5 h-3.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      : <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    }
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
