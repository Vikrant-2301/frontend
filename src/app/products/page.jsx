"use client";

import { useEffect, useState, useMemo } from "react";
import ProductCard from "@/components/products/ProductCard";
import ProductCardSkeleton from "@/components/products/ProductCardSkeleton";
import { Frown, Search, X, SlidersHorizontal } from "lucide-react";

// A custom hook for debouncing input to prevent excessive re-renders
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
};

// --- Enhanced Filter Sidebar (Now with Mobile/Off-canvas support) ---
const FilterSidebar = ({
  isOpen,
  onClose,
  onFilterChange,
  categories,
  searchTerm,
  onSearchChange,
}) => (
  <>
    {/* Overlay for mobile */}
    <div
      // FIX: Increased z-index from z-30 to z-40 to ensure it's above other content but below the sidebar.
      className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity lg:hidden ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
      aria-hidden="true"
    ></div>

    {/* Sidebar */}
    <aside
      // FIX: Increased z-index from z-40 to z-50 to ensure it appears above the mobile navbar.
      className={`fixed top-0 left-0 z-50 h-full w-72 transform bg-white p-6 shadow-xl transition-transform duration-300 ease-in-out lg:relative lg:z-auto lg:h-auto lg:w-full lg:translate-x-0 lg:rounded-xl lg:shadow-md ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Filters</h3>
        <button
          onClick={onClose}
          className="lg:hidden text-gray-500 hover:text-gray-800"
        >
          <X size={24} />
        </button>
      </div>

      <div className="space-y-6">
        {/* Search Input */}
        <div>
          <label htmlFor="search" className="sr-only">
            Search
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={onSearchChange}
              placeholder="Search products..."
              className="w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-600 mb-2"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            onChange={onFilterChange}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By Filter */}
        <div>
          <label
            htmlFor="sortBy"
            className="block text-sm font-medium text-gray-600 mb-2"
          >
            Sort By
          </label>
          <select
            id="sortBy"
            name="sortBy"
            onChange={onFilterChange}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>
      </div>
    </aside>
  </>
);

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

  const debouncedSearchTerm = useDebounce(searchTerm, 300); // 300ms delay

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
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

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Filter by category
        const categoryMatch =
          filters.category === "all" || p.category === filters.category;
        // Filter by search term (case-insensitive)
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

  const renderContent = () => {
    if (loading) {
      return Array.from({ length: 6 }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ));
    }
    if (error) {
      return (
        <div className="lg:col-span-3 text-center text-red-600">{error}</div>
      );
    }
    if (filteredProducts.length === 0) {
      return (
        <div className="lg:col-span-3 flex flex-col items-center justify-center rounded-lg bg-gray-50 p-12 text-center text-gray-500">
          <Frown className="mb-4 h-12 w-12" />
          <h2 className="text-2xl font-bold">No Products Found</h2>
          <p className="mt-2">Try adjusting your search or filters.</p>
        </div>
      );
    }
    return filteredProducts.map((product) => (
      <ProductCard key={product.id} product={product} />
    ));
  };

  return (
    <div className="bg-slate-50">
      <main className="pt-28">
        {" "}
        {/* Consistent top padding */}
        <section className="text-center mb-16 container mx-auto px-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900">
            Discover Our Collection
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            Explore a world of creativity and innovation. Find high-quality
            digital assets and tools crafted by the best.
          </p>
        </section>
        {/* FIX: Added pb-24 for bottom padding to create space above the footer. */}
        <div className="container mx-auto px-4 pb-24">
          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setIsFilterSidebarOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-base font-semibold text-gray-800 shadow-md hover:shadow-lg transition"
            >
              <SlidersHorizontal size={20} />
              Filters
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8 items-start">
            {/* Sidebar */}
            <div className="lg:sticky lg:top-28">
              {" "}
              {/* Consistent sticky position */}
              <FilterSidebar
                isOpen={isFilterSidebarOpen}
                onClose={() => setIsFilterSidebarOpen(false)}
                onFilterChange={handleFilterChange}
                categories={uniqueCategories}
                searchTerm={searchTerm}
                onSearchChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 mt-6 lg:mt-0">
              {renderContent()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
