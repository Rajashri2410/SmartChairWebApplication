// src/components/DateFilter.jsx
import { useState } from "react";
import { Calendar } from "lucide-react"; // ✅ lucide-react icon

export default function DateFilter() {
  const [active, setActive] = useState("Week");
  const tabs = ["Week", "Month", "Quarter"];

  return (
    <div className="flex flex-col items-center space-y-2 ">
      {/* Toggle Buttons */}
      <div className="flex bg-white rounded-full p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              active === tab
                ? "color-light-gray-1 shadow text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Date Range with Calendar (now below tabs) */}
      <div className="flex items-center text-gray-700 space-x-2 cursor-pointer">
        <span className="text-sm font-medium">27 - 31 Jan 2025</span>
        <Calendar className="w-4 h-4 text-gray-500" />
      </div>
    </div>
  );
}
