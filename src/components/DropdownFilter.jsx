// components/DropdownFilter.jsx
import React from "react";
import { ChevronDown } from "lucide-react";

export default function DropdownFilter({ options = [], value, onChange, placeholder = "Select" }) {
  return (
    <div className="relative w-52">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full px-3 py-2 pr-7 bg-white rounded focus:outline-none" 
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {/* Arrow aligned with text */}
      <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
        <ChevronDown className="w-4 h-4 text-gray-700 ml-1" />
      </div>
    </div>
  );
}
