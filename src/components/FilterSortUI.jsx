import React, { useState, useEffect, useRef } from "react";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";

export default function FilterSortUI({ columns, onFilterChange, onSortChange,label  }) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const filterRef = useRef();
  const sortRef = useRef();

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSortChange = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
    onSortChange({ key, direction });
    setSortOpen(false);
  };

  return (
    <div className="flex items-center gap-4 p-2  rounded ">
      {/* Filter Button */}
      <div className="relative" ref={filterRef}>
        <button
          className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm"
          onClick={() => setFilterOpen(!filterOpen)}
          aria-haspopup="true"
          aria-expanded={filterOpen}
        >
          <Filter /> Filter
        </button>
        {filterOpen && (
          <div className="absolute top-full mt-1 right-0 bg-white border rounded shadow p-2 w-56 z-10">
            {columns.filter(col => col.filter).map(col => (
              <div key={col.key} className="mb-2">
                <span className="text-gray-600 text-xs">{col.label}</span>
                {col.filter.type === "text" && (
                  <input
                    type="text"
                    placeholder={`Filter ${col.label}`}
                    className="border px-2 py-1 rounded w-full text-sm"
                    onChange={(e) => onFilterChange(col.key, e.target.value)}
                  />
                )}
                {col.filter.type === "select" && (
                  <select
                    className="border px-2 py-1 rounded w-full text-sm"
                    onChange={(e) => onFilterChange(col.key, e.target.value)}
                  >
                    <option value="">All {col.label}</option>
                    {col.filter.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sort Button */}
      <div className="relative" ref={sortRef}>
        <button
          className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm"
          onClick={() => setSortOpen(!sortOpen)}
          aria-haspopup="true"
          aria-expanded={sortOpen}
        >
          Sort by {sortConfig.key && `(${sortConfig.direction})`}
          <ChevronDown/>
        </button>
        {sortOpen && (
          <div className="absolute top-full mt-1 right-0 bg-white border rounded shadow p-2 w-48 z-10">
            {columns.filter(col => col.sortable).map(col => (
              <div
                key={col.key}
                className="text-gray-700 text-sm cursor-pointer hover:bg-gray-100 px-2 py-1 rounded flex justify-between items-center"
                onClick={() => handleSortChange(col.key)}
              >
                <span>{col.label}</span>
                {sortConfig.key === col.key && (
                  sortConfig.direction === "asc" ? <ChevronUp /> : <ChevronDown />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



