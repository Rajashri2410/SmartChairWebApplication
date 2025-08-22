import React, { useState, useMemo } from "react";

export default function Table({
  data,
  columns = [],
  enableFilter = true,
  enableSort = true,
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [filters, setFilters] = useState({}); // { name: "abc", change: "+" }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredAndSortedData = useMemo(() => {
    let tempData = [...data];

    // Apply column-specific filters
    if (enableFilter) {
      tempData = tempData.filter((row) => {
        return columns.every((col) => {
          if (!col.filter || !filters[col.key]) return true; // no filter applied
          const val = String(row[col.key]).toLowerCase();
          const filterVal = String(filters[col.key]).toLowerCase();
          if (col.filter.type === "text") {
            return val.includes(filterVal);
          }
          if (col.filter.type === "select") {
            return val === filterVal;
          }
          return true;
        });
      });
    }

    // Apply sorting
    if (enableSort && sortConfig.key) {
      tempData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key])
          return sortConfig.direction === "asc" ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key])
          return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return tempData;
  }, [data, filters, sortConfig, columns, enableFilter, enableSort]);

  const requestSort = (key) => {
    if (!enableSort) return;
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  return (
    <div className="p-4 bg-white rounded shadow-md max-w-full overflow-x-auto">
      {/* Filter inputs */}
      {enableFilter && (
        <div className="flex flex-wrap gap-2 mb-2">
          {columns
            .filter((col) => !col.hide && col.filter)
            .map((col) => {
              if (col.filter.type === "text") {
                return (
                  <input
                    key={col.key}
                    type="text"
                    placeholder={`Filter ${col.label}`}
                    value={filters[col.key] || ""}
                    onChange={(e) => handleFilterChange(col.key, e.target.value)}
                    className="border px-2 py-1 rounded text-sm"
                  />
                );
              }
              if (col.filter.type === "select") {
                return (
                  <select
                    key={col.key}
                    value={filters[col.key] || ""}
                    onChange={(e) => handleFilterChange(col.key, e.target.value)}
                    className="border px-2 py-1 rounded text-sm"
                  >
                    <option value="">All {col.label}</option>
                    {col.filter.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                );
              }
              return null;
            })}
        </div>
      )}

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            {columns
              .filter((col) => !col.hide)
              .map((col) => (
                <th
                  key={col.key}
                  className={`cursor-pointer px-2 py-1 ${col.sortable && enableSort ? "underline" : ""}`}
                  onClick={() => col.sortable && requestSort(col.key)}
                >
                  {col.label}
                </th>
              ))}
          </tr>
        </thead>
        <tbody>
          {filteredAndSortedData.map((row, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              {columns
                .filter((col) => !col.hide)
                .map((col) => (
                  <td
                    key={col.key}
                    className={`px-2 py-1 ${
                      col.key === "change"
                        ? row[col.key].includes("+")
                          ? "text-green-600"
                          : "text-red-600"
                        : ""
                    }`}
                  >
                    {col.key === "rank" ? `#${row[col.key]}` : row[col.key]}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
