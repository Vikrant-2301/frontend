"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { FrostedFolderLookbook } from "@/components/ui/frosted-folder-lookbook";

export function CompetitionLookbookSection({
  posts = [],
  competitionTitle,
  competitionYear = "2025",
  competitionSlug,
  tint = "#62c8d4",
  background = "transparent",
  onSelectPost,
}) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = React.useState(null);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  if (!posts.length) return null;

  const handleProjectClick = (post) => {
    if (!post) return;
    if (onSelectPost) {
      setActiveIndex(null);
      onSelectPost(post);
      return;
    }
    if (competitionSlug && post.slug) {
      router.push(`/featured/${competitionSlug}/${post.slug}`);
    }
  };

  const buildSheets = (post) => {
    const images = Array.isArray(post.imgSrc) ? post.imgSrc : [post.imgSrc];
    return images.slice(0, 4).map((img, sheetIdx) => ({
      image: img,
      alt: `${post.heading} - ${post.studentName} (Sheet ${sheetIdx + 1})`,
      code: `Sheet ${String(sheetIdx + 1).padStart(2, "0")}`,
      title: post.studentName,
      detail: post.college,
    }));
  };

  const activePost = activeIndex !== null ? posts[activeIndex] : null;

  return (
    <section className="relative z-10 w-full py-10 md:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400 mb-2">
            Interactive Project Archive
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Browse Winning Portfolios
          </h2>
        </div>

        {/* Grid of closed project folders sitting on the dark surface */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-2 gap-y-4">
          {posts.map((post, idx) => (
            <div key={post.slug || idx}>
              <FrostedFolderLookbook
                key={`closed-${post.slug || idx}-${activeIndex === idx ? "a" : "i"}`}
                title={post.heading || `File ${String(idx + 1).padStart(2, "0")}`}
                subtitle={post.studentName}
                line={post.college || `${competitionTitle} · ${competitionYear}`}
                footer={`${competitionTitle} · ${competitionYear}`}
                wordmark="Arch"
                sheets={[]}
                openLabel="Open file"
                closeLabel="Close file"
                tint={tint}
                background={background}
                defaultOpen={false}
                onOpenChange={(nextOpen) => {
                  if (nextOpen) setActiveIndex(idx);
                }}
                height="clamp(300px, 38svh, 390px)"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Centered full-screen overlay when a file is opened */}
      {activePost ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.heading || "Project File"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-2 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close project file"
            className="fixed right-4 top-4 sm:right-6 sm:top-6 z-[110] flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-full max-w-6xl flex items-center justify-center">
            <FrostedFolderLookbook
              key={`modal-${activePost.slug || activeIndex}`}
              title={activePost.heading || `File ${String(activeIndex + 1).padStart(2, "0")}`}
              subtitle={activePost.studentName}
              line={activePost.college || `${competitionTitle} · ${competitionYear}`}
              footer={`${competitionTitle} · ${competitionYear}`}
              wordmark="Arch"
              sheets={buildSheets(activePost)}
              openLabel="Open file"
              closeLabel="Close file"
              tint={tint}
              background="transparent"
              defaultOpen={true}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) setActiveIndex(null);
              }}
              height="min(86dvh, 720px)"
              onSheetClick={() => handleProjectClick(activePost)}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default CompetitionLookbookSection;
