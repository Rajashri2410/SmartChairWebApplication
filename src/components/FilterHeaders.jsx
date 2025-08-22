// src/components/FiltersHeader.jsx
import { ChevronDown, Calendar, MapPin } from "lucide-react";
import { useState } from "react";

export default function FiltersHeader({
  location = "Mumbai PL-13",
  dateRange = "27 - 31 Jan 2025",
  tabs = ["Week", "Month", "Quarter"],
  defaultTab = "Week",
}) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div className=" items-center px-4 py-3 bg-[var(--bg-primary)] rounded-xl shadow-sm">
      {/* Left: Location */}
      <div className="flex items-center gap-1 text-gray-700 cursor-pointer text-sm mt-1">
        <MapPin size={16} className="text-gray-500" />
        <span className="mr-1">{location}</span>
        <ChevronDown size={16} className="text-gray-500" />
      </div>

      {/* Center: Tabs + Date */}
      <div className="flex flex-col items-center gap-1">
        {/* Tabs */}
        <div className="flex bg-white rounded-full shadow border border-gray-200 text-sm">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-1 rounded-full transition ${
                active === tab
                  ? "bg-[#EDEDED] font-semibold text-gray-800"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Date */}
        <div className="flex items-center gap-1 text-gray-600 text-xs mt-1">
          <span>{dateRange}</span>
          <Calendar size={14} className="text-gray-400" />
        </div>
      </div>

      {/* Right placeholder to balance layout */}
      <div className="w-6" />
    </div>
  );
}
