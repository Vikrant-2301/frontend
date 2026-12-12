"use client";

import React from "react";
import { Search, X, Download, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Architectural studio table shell: crisp hairline borders, sentence-case typography,
 * responsive filter bar, and clean pagination across all viewports.
 */
export default function DataTableShell({
  title,
  subtitle,
  icon: Icon,
  primaryAction,
  onExport,
  exportLabel = "Export",
  filterTabs = [],
  activeTab,
  onTabChange,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search records…",
  extraFilters = null,
  page = 1,
  totalPages = 1,
  totalItems = 0,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  loading = false,
  emptyIcon: EmptyIcon,
  emptyTitle = "No records match this view",
  emptyDescription = "Adjust your search or clear active filters.",
  children,
}) {
  const startItem = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);

  return (
    <div className="space-y-4 w-full min-w-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E5E5E0]">
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <div className="w-9 h-9 rounded-lg bg-[#111315] text-white flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-[#111315] tracking-tight truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#5C626B] mt-0.5 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          {onExport && (
            <button
              onClick={onExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#F7F7F5] text-[#111315] border border-[#E5E5E0] text-xs font-medium rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#5C626B]" />
              <span>{exportLabel}</span>
            </button>
          )}
          {primaryAction}
        </div>
      </div>

      {/* Filter & Search Bar */}
      {(filterTabs.length > 0 || onSearchChange || extraFilters) && (
        <div className="bg-white rounded-lg border border-[#E5E5E0] p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {filterTabs.length > 0 && (
            <div className="flex items-center gap-1 flex-wrap">
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => onTabChange?.(tab.key)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[#111315] text-white"
                        : "text-[#5C626B] hover:text-[#111315] hover:bg-[#F7F7F5]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span
                        className={`text-[11px] px-1.5 py-0.2 rounded font-semibold tabular-nums ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-[#F7F7F5] text-[#5C626B]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 lg:ml-auto w-full lg:w-auto">
            {extraFilters}
            {onSearchChange && (
              <div className="relative flex-1 sm:flex-initial sm:w-64 min-w-0">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8B919A] pointer-events-none" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-8 h-8 text-xs sm:text-[13px] bg-[#F7F7F5] focus:bg-white border border-[#E5E5E0] rounded-md outline-none focus:border-[#1D4ED8] transition-colors"
                />
                {searchValue && (
                  <button
                    onClick={() => onSearchChange("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8B919A] hover:text-[#111315]"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Body */}
      {loading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-14 bg-white rounded-lg animate-pulse border border-[#E5E5E0]"
            />
          ))}
        </div>
      ) : totalItems === 0 ? (
        <div className="bg-white rounded-lg border border-[#E5E5E0] p-10 text-center">
          {EmptyIcon && (
            <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] text-[#5C626B] flex items-center justify-center mx-auto mb-3 border border-[#E5E5E0]">
              <EmptyIcon className="w-5 h-5" />
            </div>
          )}
          <p className="text-sm font-semibold text-[#111315]">{emptyTitle}</p>
          <p className="text-xs text-[#5C626B] mt-1 max-w-sm mx-auto">
            {emptyDescription}
          </p>
        </div>
      ) : (
        children
      )}

      {/* Pagination Footer */}
      {!loading && totalItems > 0 && (
        <div className="bg-white rounded-lg border border-[#E5E5E0] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs text-[#5C626B]">
            <span>
              Showing <b className="text-[#111315]">{startItem}</b>–
              <b className="text-[#111315]">{endItem}</b> of{" "}
              <b className="text-[#111315]">{totalItems}</b>
            </span>
            {onPageSizeChange && (
              <select
                value={pageSize}
                onChange={(e) => onPageSizeChange(Number(e.target.value))}
                className="h-7 px-2 text-xs font-medium bg-[#F7F7F5] border border-[#E5E5E0] rounded-md outline-none focus:border-[#1D4ED8]"
              >
                <option value={10}>10 per page</option>
                <option value={25}>25 per page</option>
                <option value={50}>50 per page</option>
              </select>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5 self-end sm:self-auto">
              <button
                onClick={() => onPageChange?.(Math.max(1, page - 1))}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E5E0] text-xs font-medium text-[#111315] hover:bg-[#F7F7F5] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <span className="px-2 text-xs font-semibold text-[#111315] tabular-nums">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => onPageChange?.(Math.min(totalPages, page + 1))}
                disabled={page >= totalPages}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E5E0] text-xs font-medium text-[#111315] hover:bg-[#F7F7F5] disabled:opacity-40 disabled:pointer-events-none"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
