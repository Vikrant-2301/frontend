"use client";

import { useEffect, useState, useMemo } from "react";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import { Frown, Search, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SoftAurora from "@/components/SoftAurora";

// ─── Animation helpers (same as About / AI pages) ────────────────────────────
function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeInView({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Debounce hook ────────────────────────────────────────────────────────────
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

// ─── Category Pill ────────────────────────────────────────────────────────────
const CategoryPill = ({ label, active, onClick, count }) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap border ${
      active
        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
        : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100 hover:border-slate-300"
    }`}
  >
    {label}
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${active ? "bg-white/20 text-white" : "bg-slate-200/70 text-slate-700"}`}>
      {count}
    </span>
  </button>
);

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const module = await import("@/components/products/ProductData");
        setProducts(module.products);
      } catch (err) {
        setError(err.message || "An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const uniqueCategories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const categoryMatch = activeCategory === "all" || p.category === activeCategory;
        const searchMatch =
          debouncedSearch === "" ||
          p.name.toLowerCase().includes(debouncedSearch.toLowerCase());
        return categoryMatch && searchMatch;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-asc": return a.price - b.price;
          case "price-desc": return b.price - a.price;
          case "rating-desc": return (b.avgRating || 0) - (a.avgRating || 0);
          default: return 0;
        }
      });
  }, [products, activeCategory, debouncedSearch, sortBy]);

  return (
    <div className="bg-white font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ══ HERO — dark navy with SoftAurora (matches AI page) ════════════════ */}
      <section className="relative overflow-hidden text-white" style={{ background: "#02091a" }}>
        {/* Aurora */}
        <div className="absolute inset-0 z-0 opacity-50">
          <SoftAurora
            color1="#1e3a8a"
            color2="#020614"
            speed={0.3}
            brightness={1.1}
            noiseAmplitude={0.8}
            bandHeight={0.5}
            bandSpread={1.2}
            noiseFrequency={1.8}
            enableMouseInteraction={false}
          />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px z-10"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.6),transparent)" }}
        />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 z-10"
          style={{ background: "linear-gradient(to bottom, transparent, #02091a)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-20 md:pt-40 md:pb-24">
          {/* Badge */}
          <FadeLine className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-[0.22em] uppercase border"
              style={{ background: "rgba(29,78,216,0.12)", borderColor: "rgba(29,78,216,0.28)", color: "#93c5fd" }}>
              Premium Design Assets
            </span>
          </FadeLine>

          {/* Headline */}
          <FadeLine delay={0.08}>
            <h1 className="text-[clamp(2.6rem,7vw,5.5rem)] font-bold tracking-tight text-white leading-[1.05] mb-5">
              Resources
              <br />
              <span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 300 }}>Collection</span>
            </h1>
          </FadeLine>

          <FadeLine delay={0.18} className="max-w-xl mb-10">
            <p className="text-slate-400 text-base md:text-lg leading-relaxed font-light">
              High-fidelity brushes, textures, bylaws and vector packs to supercharge your architectural workflow.
            </p>
          </FadeLine>

          {/* Search bar */}
          <FadeLine delay={0.28} className="max-w-lg">
            <div className="relative flex items-center border rounded-xl overflow-hidden transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.12)",
              }}
            >
              <div className="pl-4 text-white/30 flex-shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search assets — brushes, textures, bylaws..."
                className="flex-1 px-4 py-4 bg-transparent border-none outline-none text-white placeholder:text-white/25 text-sm"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm("")}
                  className="pr-4 text-white/30 hover:text-white/60 transition-colors flex-shrink-0">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </FadeLine>
        </div>
      </section>

      {/* ══ STATS BAR (same as AboutStats) ════════════════════════════════════ */}
      <section className="relative py-8 overflow-hidden" style={{ background: "#02091a" }}>
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.4),transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.04),transparent)" }} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-2 md:grid-cols-4 rounded-xl overflow-hidden border"
            style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
            {[
              { value: "42+", label: "Free Assets", sub: "Download instantly" },
              { value: "200+", label: "Textures", sub: "Photoshop patterns" },
              { value: "100+", label: "Brushes", sub: "Architectural detail" },
              { value: "36+", label: "State Bylaws", sub: "Official regulations" },
            ].map(({ value, label, sub }, i, arr) => (
              <div key={label}
                className="flex flex-col items-center text-center px-6 py-8"
                style={i < arr.length - 1 ? { borderRight: "1px solid rgba(255,255,255,0.05)" } : {}}>
                <div className="w-5 h-[2px] rounded-full mb-4"
                  style={{ background: "linear-gradient(90deg,#1d4ed8,#3b82f6)" }} />
                <div className="text-2xl md:text-3xl font-bold text-white tracking-tight">{value}</div>
                <p className="mt-1 text-[10px] font-semibold text-white/50 tracking-widest uppercase">{label}</p>
                <p className="mt-0.5 text-[9px] text-slate-700">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FILTER + GRID — white section ═════════════════════════════════════ */}
      <section className="relative bg-white py-16 md:py-20">
        {/* Soft blue tint */}
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">

          {/* Section header */}
          <FadeInView className="mb-10 pb-10 border-b border-slate-100">
            <div className="flex flex-col lg:flex-row lg:items-end gap-6 justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700 mb-3 block">Browse Collection</span>
                <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-bold tracking-tight text-slate-900 leading-tight">
                  All Resources
                </h2>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-slate-400 font-medium hidden sm:block">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg pl-4 pr-10 py-2.5 outline-none focus:border-blue-400 cursor-pointer"
                  >
                    <option value="default">Recommended</option>
                    <option value="rating-desc">Top Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Filter pills row */}
          <FadeInView delay={0.08} className="mb-8">
            <div className="flex items-center gap-2.5 flex-wrap">
              <CategoryPill
                label="All"
                active={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                count={products.length}
              />
              {uniqueCategories.map((cat) => (
                <CategoryPill
                  key={cat}
                  label={cat}
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  count={products.filter((p) => p.category === cat).length}
                />
              ))}
              {(activeCategory !== "all" || searchTerm) && !loading && (
                <button
                  onClick={() => { setActiveCategory("all"); setSearchTerm(""); setSortBy("default"); }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-all"
                >
                  <X className="w-3 h-3" /> Clear filters
                </button>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-4 font-medium">
              {loading ? "Loading..." : `Showing ${filteredProducts.length} result${filteredProducts.length !== 1 ? "s" : ""}`}
            </p>
          </FadeInView>

          {/* Grid */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center py-28 text-center">
              <div className="w-16 h-16 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mb-6">
                <Frown className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h3>
              <p className="text-slate-400">{error}</p>
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-28 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <Search className="w-7 h-7 text-slate-400" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">No assets found</h2>
              <p className="text-slate-400 mb-8">No results match your current filters.</p>
              <button
                onClick={() => { setActiveCategory("all"); setSearchTerm(""); setSortBy("default"); }}
                className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors text-sm"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: i < 8 ? i * 0.04 : 0, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
