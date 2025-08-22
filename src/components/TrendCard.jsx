import React from "react";
import { ChevronDown } from "lucide-react";

export function TrendCard({ title, score, change }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      {/* Title + Arrow Row */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <ChevronDown size={18} />
        </button>
      </div>

      {/* Score */}
      <p className="text-3xl font-semibold text-gray-800 text-center">
        {score}
        <span className="text-gray-400 text-lg">/100</span>
      </p>

      {/* Change */}
      <p
        className={`text-sm font-medium text-center ${
          change >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {change >= 0 ? `+${change}%` : `${change}%`}, this week
      </p>
    </div>
  );
}
