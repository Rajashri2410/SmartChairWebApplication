// Leaderboard.jsx
import React from "react";
import Table from "./Table";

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

const columns = [
  { header: "RANK", accessor: "rank" },
  { header: "NAME", accessor: "name" },
  { header: "SCORE", accessor: "score" },
  { header: "CHANGE", accessor: "change" },
];

export default function Leaderboard() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">LEADERBOARD</h2>
      <Table columns={columns} data={leaderboardData} maxHeight="24rem" />
    </div>
  );
}
