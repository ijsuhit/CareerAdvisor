import React from "react";
import Sidebar from "./components/Sidebar";
import ChatInterface from "./components/ChatInterface";
import SkillGapChart from "./components/SkillGapChart";
import RoadmapTimeline from "./components/RoadmapTimeline";
import SalaryInsights from "./components/SalaryInsights";

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto flex flex-col items-center p-6">
        <ChatInterface />
        <SkillGapChart />
        <RoadmapTimeline />
        <SalaryInsights />
      </main>
    </div>
  );
}
export default App;