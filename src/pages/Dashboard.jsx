import React from "react";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import SearchBar from "../components/SearchBar";
//import Table from "../components/Table";
import DataTableNew from "../components/DataTableNew";
import GroupTrends from "../components/GroupTrends";
import StackedBarChart from "../components/StackedBarChart";

// Dummy data for Sitting Score Trends
const sittingData = [
  { day: "Mon", score: 47 },
  { day: "Tue", score: 52 },
  { day: "Wed", score: 35 },
  { day: "Thu", score: 75 },
  { day: "Fri", score: 60 },
  { day: "Sat", score: 50 },
];

// Example table data
const leaderboardData = [
  { rank: 1, name: "John Doe", score: 95, change: "+5" },
  { rank: 2, name: "Jane Smith", score: 88, change: "-2" },
  { rank: 3, name: "Alice Johnson", score: 82, change: "+3" },
  { rank: 4, name: "John Doe", score: 95, change: "+5" },
  { rank: 5, name: "Jane Smith", score: 88, change: "-2" },
  { rank: 6, name: "Alice Johnson", score: 82, change: "+3" },
  { rank: 7, name: "John Doe", score: 95, change: "+5" },
  { rank: 8, name: "Jane Smith", score: 88, change: "-2" },
  { rank: 9, name: "Alice Johnson", score: 82, change: "+3" },
  { rank: 10, name: "John Doe", score: 95, change: "+5" },
  { rank: 11, name: "Alice Johnson", score: 82, change: "+3" },
  { rank: 12, name: "John Doe", score: 95, change: "+5" },
];

const columns = [
  { key: "rank", label: "RANK", sortable: true },
  { key: "name", label: "NAME", sortable: true, filter: { type: "text" } },
  { key: "score", label: "SCORE", sortable: true },
  {
    key: "change",
    label: "CHANGE",
    sortable: true,
    filter: { type: "select", options: ["+", "-"] },
  },
];
const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const postureData = [
  { label: "Low Risk", data: [30, 32, 31, 33, 30, 0], color: "green" },
  { label: "Medium Risk", data: [10, 8, 10, 9, 10, 0], color: "orange" },
  { label: "High Risk", data: [5, 5, 5, 5, 5, 0], color: "red" },
];

const activeData = [
  { label: "Active sitting", data: [35, 33, 36, 34, 35, 0], color: "green" },
  { label: "Static sitting", data: [8, 10, 8, 10, 8, 0], color: "orange" },
  { label: "Prolonged sitting", data: [2, 3, 2, 3, 2, 0], color: "red" },
];

const formatDatasets = (dataArray) =>
  dataArray.map((item) => ({
    label: item.label,
    data: item.data,
    backgroundColor: item.color,
  }));

export default function Dashboard({ user }) {
  return (
    <div className="h-screen bg-[var(--bg-primary)] flex flex-col">
      <div className="flex ">
        <div className="flex-1 ">
          {/* Dashboard Content */}
          <div className="flex flex-col md:flex-row p-2 gap-8 ml-6">
            <div className="w-full md:w-1/2 space-y-3 md:pl-6 mt-1">
              {/* Top Row: Sitting Score + Chart */}
              <div className="grid grid-cols-2 gap-3">
                <StatCard
                  title="Average Sitting Score"
                  value="60/100"
                  subtitle="+9%, this week"
                  variant="score" // 👈 special UI
                  height="190px"
                />

                <ChartCard
                  title="Sitting Score Trends"
                  data={[
                    { day: "Mon", score: 47 },
                    { day: "Tue", score: 52 },
                    { day: "Wed", score: 61 },
                    { day: "Thu", score: 56 },
                    { day: "Fri", score: 70 },
                    { day: "Sat", score: 66 },
                    { day: "Sun", score: 74 },
                  ]}
                  height={110} // 👈 taller chart
                />
              </div>

              {/* Bottom Row: Posture Score + Active Sitting Time */}
              <div className="grid grid-cols-2 gap-3">
                <StatCard
                  //className="p-8 text-sm" // smaller padding & text
                  title="Posture Score"
                  value="48"
                  //subtitle="+12%, this week"
                  height="100px"
                  variant="progress"
                  maxValue={100}
                  label="Almost there"
                  color="var(--color-gold)"
                />
                <StatCard
                  //className="p-8 text-sm"
                  title="Active Sitting Time"
                  value="4h"
                  //subtitle="+8%, this week"
                  height="100px"
                  variant="progress"
                  maxValue="28m"
                  label="Good Effort"
                  color="var(--color-green)"
                  titleSize="text-sm"
                  valueSize="text-sm"
                  labelSize="text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <StackedBarChart
                  title="Posture score trends"
                  subtitle="Posture score is up by 12% comapred to previous week "
                  labels={labels}
                  datasets={formatDatasets(postureData)}
                  height={280}
                />
                <StackedBarChart
                  title="Active score trends"
                  subtitle="Active score is up by 12% comapred to previous week "
                  labels={labels}
                  datasets={formatDatasets(postureData)}
                  height={280}
                />
              </div>
              {/* New Single Card Below Charts */}
              <div className="bg-white max-w-full">
                <StatCard
                  title="Most adopted Posture"
                  value="4h 30m"
                  subtitle="+8%, this week"
                  height="170px"
                />
              </div>
            </div>



            {/* Right Content */}
            <div className="w-full md:w-1/2 space-y-3">
              <SearchBar
                filters={["Email ID", "Emp Name", "Location", "Chair ID"]}
                onSearch={(text, filter) =>
                  console.log("Search Text:", text, "Filter:", filter)
                }
              />

              {/* Use DataTable here */}
              {/* <Table
                title="Leaderboard"
                data={leaderboardData}
                columns={columns}
                searchable={true}
                showFilters={true}
                defaultSortKey="rank"
                defaultSortDirection="asc"
                emptyMessage="No leaderboard data available"
              />*/}
              {/* Leaderboard Table */}

              <DataTableNew
                columns={columns}
                data={leaderboardData}
                className=""
              />
              {/* ✅ Add Group Trends below Leaderboard */}
              <GroupTrends />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
