"use client";

import { useEffect, useState, useMemo } from "react";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import {
  Frown,
  Search,
  X,
  SlidersHorizontal,
  ChevronDown,
  Filter,
  LayoutGrid,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- 1. Grid Pattern Component (Matches About Page) ---
const GridPattern = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 h-full w-full fill-white/5 stroke-white/5 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
  >
    <defs>
      <pattern
        id="resource-grid-pattern"
        width="80"
        height="80"
        patternUnits="userSpaceOnUse"
        x="100%"
        y="-1"
        patternTransform="translate(0 -1)"
      >
        <path d="M.5 80V.5H80" fill="none" />
      </pattern>
    </defs>
    <rect
      width="100%"
      height="100%"
      strokeWidth={0}
      fill="url(#resource-grid-pattern)"
    />
  </svg>
);

// --- 2. Custom Hooks ---
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

// --- 3. Sub-Components ---

const StyledSelect = ({
  id,
  label,
  value,
  onChange,
  options,
  defaultLabel,
}) => (
  <div className="space-y-2">
    <label
      htmlFor={id}
      className="text-xs font-bold text-slate-500 uppercase tracking-wider"
    >
      {label}
    </label>
    <div className="relative group">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-all hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 cursor-pointer"
      >
        <option value="all">{defaultLabel}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" />
    </div>
  </div>
);

const FilterSidebar = ({
  isOpen,
  onClose,
  filters,
  setFilters,
  categories,
  resultCount,
}) => {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-auto lg:h-auto lg:w-72 lg:shadow-none lg:bg-transparent ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full lg:h-auto bg-white lg:rounded-2xl lg:border lg:border-slate-200 lg:shadow-sm overflow-hidden">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-5 border-b border-slate-100 lg:hidden">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Filter className="w-5 h-5" /> Filters
            </h3>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:flex items-center gap-2 px-6 pt-6 pb-4 border-b border-slate-50">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
              Refine Results
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 lg:overflow-visible">
            <StyledSelect
              id="category"
              label="Category"
              value={filters.category}
              onChange={handleFilterChange}
              defaultLabel="All Categories"
              options={categories.map((cat) => ({ value: cat, label: cat }))}
            />

            <StyledSelect
              id="sortBy"
              label="Sort Order"
              value={filters.sortBy}
              onChange={handleFilterChange}
              defaultLabel="Recommended"
              options={[
                { value: "price-asc", label: "Price: Low to High" },
                { value: "price-desc", label: "Price: High to Low" },
                { value: "rating-desc", label: "Highest Rated" },
              ]}
            />

            <div className="hidden lg:block pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>Active Assets</span>
                <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-md">
                  {resultCount}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 lg:hidden">
            <button
              onClick={onClose}
              className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl"
            >
              View {resultCount} Results
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

// --- 4. Main Page Component ---

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "all",
    sortBy: "default",
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 600));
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

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const categoryMatch =
          filters.category === "all" || p.category === filters.category;
        const searchMatch =
          debouncedSearchTerm === "" ||
          p.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
        return categoryMatch && searchMatch;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case "price-asc":
            return a.price - b.price;
          case "price-desc":
            return b.price - a.price;
          case "rating-desc":
            return b.rating - a.rating;
          default:
            return 0;
        }
      });
  }, [products, filters, debouncedSearchTerm]);

  const uniqueCategories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  const renderGridContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="p-4 bg-red-50 rounded-full mb-4">
            <Frown className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Something went wrong
          </h3>
          <p className="text-slate-500">{error}</p>
        </div>
      );
    }

    if (filteredProducts.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-32 px-4 text-center bg-white rounded-3xl border border-dashed border-slate-200"
        >
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            No products found
          </h2>
          <p className="mt-2 text-slate-500 max-w-md">
            We couldn't find any assets matching your current filters.
          </p>
          <button
            onClick={() => {
              setFilters({ category: "all", sortBy: "default" });
              setSearchTerm("");
            }}
            className="mt-8 px-6 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors"
          >
            Clear All Filters
          </button>
        </motion.div>
      );
    }

    return (
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] font-sans">
      {/* --- HERO SECTION (Compact & Professional) --- */}
      <section className="relative bg-slate-900 pt-32 pb-20 overflow-hidden">
        <GridPattern />

        {/* Fade Gradient at bottom of hero */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#F8F9FC] to-transparent z-0"></div>

        <div className="container relative mx-auto px-6 z-10 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-bold uppercase tracking-widest mb-6">
              Premium Design Assets
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
              Resources Collection
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              High-fidelity brushes, textures, and vector packs to supercharge
              your workflow.
            </p>

            {/* Search Bar embedded in Hero */}
            <div className="relative max-w-lg mx-auto">
              <div className="relative flex items-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-1.5 transition-all focus-within:bg-white focus-within:border-white focus-within:ring-4 focus-within:ring-blue-500/20">
                <div className="pl-3 text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search assets..."
                  className="w-full px-3 py-2.5 bg-transparent border-none outline-none text-white placeholder:text-slate-500 focus:text-slate-900"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors mr-1"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <main className="container mx-auto px-4 py-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar */}
          <FilterSidebar
            isOpen={isFilterSidebarOpen}
            onClose={() => setIsFilterSidebarOpen(false)}
            filters={filters}
            setFilters={setFilters}
            categories={uniqueCategories}
            resultCount={filteredProducts.length}
          />

          {/* Grid Area */}
          <div className="flex-1 w-full">
            {/* Mobile Trigger */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setIsFilterSidebarOpen(true)}
                className="w-full flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-100 text-slate-900 font-semibold"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal size={18} /> Filters
                </span>
                <span className="bg-slate-100 px-2 py-1 rounded-md text-xs text-slate-600">
                  {filteredProducts.length}
                </span>
              </button>
            </div>

            {/* Desktop Grid Header */}
            <div className="hidden lg:flex items-center justify-between mb-6 px-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                <LayoutGrid className="w-5 h-5 text-blue-600" />
                All Resources
              </div>
              <div className="text-sm text-slate-500 font-medium">
                Showing {filteredProducts.length} results
              </div>
            </div>

            {renderGridContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
