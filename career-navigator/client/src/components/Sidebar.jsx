import React from "react";
export default function Sidebar() {
  return (
    <aside className="w-60 p-4 bg-white border-r">
      <h2 className="text-lg font-semibold mb-4">Career Navigator</h2>
      <ul>
        <li className="mb-2">Sample Query: "I’m an analyst, want to be a PM"</li>
        <li className="mb-2">Progress: [chart here]</li>
        <li>Resources | Profile | Roadmaps</li>
      </ul>
    </aside>
  );
}