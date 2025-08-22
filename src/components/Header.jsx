import { ChevronDown, MapPin, Calendar } from "lucide-react";
import { useState } from "react";

export default function Header({ user, location = "Mumbai PL-13" }) {
  const firstName = user?.name?.split(" ")[0] || "User";
  const [active, setActive] = useState("Week");
  const tabs = ["Week", "Month", "Quarter"];

  return (
    <div className="flex flex-col">
      {/* Welcome text */}
      <h1 className="text-3xl font-normal text-gray-800 m-0 ml-8">
        Welcome, <span className="font-normal text-[#000000]">{firstName}</span>
      </h1>

      <div className="flex items-start mt-3 w-full ml-8">
        {/* Left */}
        <div className="flex items-center text-gray-600 text-sm cursor-pointer">
          <MapPin className="w-4 h-4 mr-1 text-gray-500" />
          <span>{location}</span>
          <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
        </div>

        {/* Center */}
        <div className="flex-1 flex flex-col items-center justify-center ml-80">
          <div className="flex bg-white rounded-full p-1 h-9 shadow-sm">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${active === tab
                    ? "bg-[var(--bg-secondary)] text-gray-900 shadow"
                    : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center text-gray-700 space-x-1 mt-1 cursor-pointer text-sm font-medium space-x-4">
            <span>27 - 31 Jan 2025</span>
            <Calendar className="w-4 h-4 text-gray-500 gap-2" />
          </div>
        </div>

      </div>
    </div>
  );
}
