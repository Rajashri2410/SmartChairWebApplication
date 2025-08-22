import React, { useState, useMemo } from "react";
import FilterSortUI from "./FilterSortUI"; // the component we just made

export default function DataTable({ columns, data }) {
  const [filters, setFilters] = useState({});
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Handle sort changes
  const handleSortChange = ({ key, direction }) => {
    setSortConfig({ key, direction });
  };

  // Filtered and sorted data
  const filteredData = useMemo(() => {
    let filtered = [...data];

    // Apply filters
    Object.keys(filters).forEach(key => {
      const value = filters[key];
      if (value) {
        filtered = filtered.filter(row =>
          row[key]?.toString().toLowerCase().includes(value.toLowerCase())
        );
      }
    });

    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, filters, sortConfig]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-4">
        {/* Left side label */}
        <span className="text-sm font-normal text-gray-700 uppercase">
          LeaderBoard
        </span>

        {/* Filter + Sort UI */}
        <FilterSortUI
          columns={columns}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
        />
      </div>

      {/* Table */}
      <table className="min-w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-color-light-gray-1">
            {columns.map(col => (
              <th
                key={col.key}
                className="border px-4 py-2 text-left text-sm font-medium text-gray-700"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((row, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {columns.map(col => (
                  <td key={col.key} className="border px-4 py-2 text-sm text-gray-800">
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center py-4 text-gray-500">
                No data found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
