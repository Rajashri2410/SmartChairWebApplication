// Leaderboard.jsx
import React from "react";

const leaderboardData = [
  { rank: "#1", name: "Rajeev Sharma", score: 78, change: "+9%" },
  { rank: "#2", name: "Ishaan Gupta", score: 75, change: "+11%" },
  { rank: "#3", name: "Meera Iyer", score: 72, change: "+6%" },
  { rank: "#4", name: "Ritu Kaur", score: 72, change: "-3%" },
  { rank: "#5", name: "Sneha Joshi", score: 71, change: "+19%" },
  { rank: "#6", name: "Anu Mehta", score: 69, change: "+3%" },
  { rank: "#7", name: "Samar Verma", score: 68, change: "-19%" },
  { rank: "#8", name: "Tapan Das", score: 66, change: "+11%" },
  { rank: "#9", name: "Vikram Deshmukh", score: 64, change: "+7%" },
  { rank: "#10", name: "Anjali Reddy", score: 68, change: "+5%" },
  { rank: "#11", name: "Extra User", score: 62, change: "-2%" },
  { rank: "#12", name: "Another User", score: 61, change: "+4%" },
];

export default function Leaderboard() {
  return (
    <div className="shadow-md rounded-xl p-4">
      {/* Title */}
      <h2 className="text-lg font-semibold mb-3">LEADERBOARD</h2>

      {/* Table wrapper with fixed height */}
      <div className="overflow-y-auto max-h-96 custom-scrollbar border rounded-lg">
        <table className="w-full text-sm">
          <thead className="border-b text-gray-600 bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="text-left py-2 px-2">RANK</th>
              <th className="text-left py-2 px-2">NAME</th>
              <th className="text-left py-2 px-2">SCORE</th>
              <th className="text-left py-2 px-2">CHANGE</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((item, idx) => (
              <tr
                key={idx}
                className={`border-b last:border-0 ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="py-2 px-2 font-medium text-gray-700">{item.rank}</td>
                <td className="py-2 px-2">{item.name}</td>
                <td className="py-2 px-2">{item.score}</td>
                <td
                  className={`py-2 px-2 font-semibold ${
                    item.change.startsWith("+") ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {item.change}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
