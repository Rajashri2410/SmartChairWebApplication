import React, { useState } from "react";
import { LeaderboardHeader } from "./LeaderboardHeader"; // ✅ your existing header
import { TrendCard } from "./TrendCard"; // ✅ new reusable card

const trendsData = [
    { name: "DESIGN", score: 48, change: -19 },
    { name: "MARKETING", score: 78, change: 9 },
    { name: "FINANCE", score: 50, change: 3 },
    { name: "SERVICE", score: 38, change: -9 },
];

export default function GroupTrends() {
    const [data, setData] = useState(trendsData);

    // 🔹 Handle filter change
    const handleFilterChange = (category) => {
        console.log("Filter selected:", category);
        // Add filtering logic here if needed
    };

    // 🔹 Handle sort change
    const handleSortChange = (option) => {
        console.log("Sort selected:", option);

        if (option === "Ascending") {
            setData([...data].sort((a, b) => a.score - b.score));
        } else if (option === "Descending") {
            setData([...data].sort((a, b) => b.score - a.score));
        }
        // Example: sort by name (A–Z Order)
        else if (option === "A–Z Order") {
            setData([...data].sort((a, b) => a.name.localeCompare(b.name)));
        }
    };

    return (
        <div className="px-3 py-2 ml-3 mr-3">
            {/* ✅ Reusable Header */}
            <LeaderboardHeader
                title="Group Trends"
                onFilterChange={handleFilterChange}
                onSortChange={handleSortChange}
                className=""
            />

            <div
                className="max-h-100 overflow-y-auto scrollable"
                onScroll={(e) => {
                    const { scrollTop, scrollHeight, clientHeight } = e.target;
                    if (scrollTop + clientHeight >= scrollHeight - 10) {
                        // 🔹 Load next 10 rows when scrolled to bottom
                        setVisibleCount((prev) => Math.min(prev + 10, sortedData.length));
                    }
                }}
            >

                {/* ✅ Reusable Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ">
                    {data.map((item, idx) => (
                        <TrendCard
                            key={idx}
                            title={item.name}
                            score={item.score}
                            change={item.change}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
