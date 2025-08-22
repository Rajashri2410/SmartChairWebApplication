import React, { useState } from "react";
import { Filter, ArrowUpDown, ChevronDown } from "lucide-react";

export function LeaderboardHeader({
  title = "Leaderboard",
  onFilterChange,
  onSortChange,
  className = "",
  filterCategories = ["Department", "Gender", "Designation", "Age", "Location"],
  sortOptions = ["Ascending", "Descending", "Male", "Female", "A–Z Order"],
}) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  /*const filterCategories = [
    "Department",
    "Gender",
    "Designation",
    "Age",
    "Location",
  ];*/

  //const sortOptions = ["Ascending", "Descending", "Male", "Female", "A–Z Order"];

  const handleFilterSelect = (category) => {
    if (onFilterChange) onFilterChange(category);
    setFilterOpen(false);
  };

  const handleSortSelect = (option) => {
    if (onSortChange) onSortChange(option);
    setSortOpen(false);
  };

  return (
    <div className={`flex items-center justify-between  ${className}`}>
      {/* Left side - Title */}
      <h1 className="text-gray-900 uppercase tracking-wide ml-8">
        {title}
      </h1>

      {/* Right side - Dropdowns */}
      <div className="flex items-center gap-3 relative mr-18">
        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setFilterOpen((prev) => !prev)}
            className="p-2 rounded-md flex items-center gap-1"
          >
            <Filter className="w-5 h-5 text-gray-600" />
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          {filterOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-white border rounded-md shadow-lg z-10">
              {filterCategories.map((category) => (
                <div
                  key={category}
                  onClick={() => handleFilterSelect(category)}
                  className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                >
                  {category}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <button
            onClick={() => setSortOpen((prev) => !prev)}
            className="p-2  rounded-md flex items-center gap-1"
          >
            <ArrowUpDown className="w-5 h-5 text-gray-600" />
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
          {sortOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border rounded-md shadow-lg z-10">
              {sortOptions.map((option) => (
                <div
                  key={option}
                  onClick={() => handleSortSelect(option)}
                  className="px-4 py-2 text-sm  cursor-pointer"
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
