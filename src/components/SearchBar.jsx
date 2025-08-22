// components/SearchBar.jsx
import React, { useState } from "react";
import { Search } from "lucide-react";
import DropdownFilter from "./DropdownFilter";

export default function SearchBar({ filters = [], onSearch }) {
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(filters[0] || "Email ID");

  const handleSearch = () => {
    onSearch && onSearch(searchText, selectedFilter);
  };

  return (
    <div className="flex items-center w-full  md:flex-row max-w-lg bg-white rounded-full shadow-sm overflow-hidden ml-7 mr-4">
      {/* Input */}
      <input
        type="text"
        placeholder="Search by email ID..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="flex-1 px-4 py-2 focus:outline-none"
      />

      {/* Dropdown */}
      <DropdownFilter
        options={filters}
        value={selectedFilter}
        onChange={setSelectedFilter}
      />

      {/* Search Icon */}
      <button
        onClick={handleSearch}
        className="bg-red-500 p-2 rounded-full ml-2 mr-1.5 flex items-center justify-center hover:bg-red-600 transition"
      >
        <Search className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}
